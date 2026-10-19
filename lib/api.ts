import { createBrowserSupabaseClient } from "./supabase";

/* ─────────────────────────────────────────────────────────────────
   Configuration — per rules/api-guideline.md §4
   Base URL: {SUPABASE_URL}/functions/v1
   ───────────────────────────────────────────────────────────────── */
const FUNCTIONS_BASE =
  typeof process !== "undefined" && process.env.NEXT_PUBLIC_SUPABASE_URL
    ? `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1`
    : "";

/* ─────────────────────────────────────────────────────────────────
   Response envelope types (api-guideline §1)
   ───────────────────────────────────────────────────────────────── */
export type PaginationMeta = {
  page: number;
  limit: number;
  total: number;
  total_pages: number;
  has_more: boolean;
};

// data_only — single resources, report arrays (no "success" key)
export type DataResponse<T> = { data: T | null };

// paginated — all list endpoints (no "success" key)
export type PaginatedResponse<T> = { data: T[]; meta: PaginationMeta };

// mutation_success — create / update / delete
export type MutationResponse = { success: true; message: string };

// auth_success — signup / login (adds token)
export type AuthResponse = {
  success: true;
  message: string;
  access_token: string;
};

// error — validation / auth / not-found
export type ErrorResponse = { success: false; message: string };

// finance_overview — only /reports/finance-overview (keeps success + data)
export type FinanceOverviewResponse = {
  success: true;
  data: {
    total_balance: number;
    income: { total: number; average: number };
    expense: { total: number; average: number; percentage: number };
    saving: { total: number; percentage: number };
    budget: { total: number; percentage: number | null };
    bokeya: {
      given: { total: number; paid: number; due: number };
      taken: { total: number; paid: number; due: number };
      net: number;
    };
  };
};

export type ApiError = Error & {
  status: number;
  body?: unknown;
};
export function isErrorResponse(body: unknown): body is ErrorResponse {
  return (
    !!body &&
    typeof body === "object" &&
    "success" in body &&
    (body as { success?: unknown }).success === false
  );
}

export function createApiError(
  status: number,
  message: string,
  body?: unknown
): ApiError {
  const err = new Error(message) as ApiError;
  err.status = status;
  err.body = body;
  return err;
}

/** Resolve the bearer token from the current Supabase session. */
async function resolveToken(): Promise<string | null> {
  const supabase = createBrowserSupabaseClient();
  const { data } = await supabase.auth.getSession();
  return data.session?.access_token ?? null;
}

/* ─────────────────────────────────────────────────────────────────
   Base request
   ───────────────────────────────────────────────────────────────── */
export type RequestOpts = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  path: string;
  body?: unknown;
  query?: Record<string, string | number | boolean | null | undefined>;
  noAuth?: boolean;
  parseAs?: "data" | "paginated" | "mutation" | "auth" | "overview";
};

export async function request<T = unknown>({
  method = "GET",
  path,
  body,
  query,
  noAuth = false,
  parseAs,
}: RequestOpts): Promise<T> {
  const url = new URL(`${FUNCTIONS_BASE}${path}`);
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value === null || value === undefined) continue;
      url.searchParams.append(key, String(value));
    }
  }

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  };

  if (!noAuth) {
    const token = await resolveToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(url.toString(), {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  let bodyText: unknown = null;
  const contentType = res.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    try {
      bodyText = await res.json();
    } catch {
      bodyText = null;
    }
  }

  // ── Non-2xx → error envelope ──────────────────────────────────
  if (!res.ok) {
    const msg =
      bodyText && isErrorResponse(bodyText)
        ? bodyText.message
        : `Request failed with status ${res.status}`;
    throw createApiError(res.status, msg, bodyText);
  }

  // ── 2xx → parse by envelope ───────────────────────────────────
  if (parseAs === "auth") return bodyText as T;
  if (parseAs === "overview") return bodyText as T;
  if (parseAs === "mutation") return bodyText as T;
  if (parseAs === "paginated") return bodyText as T;
  if (parseAs === "data") return bodyText as T;

  // Auto-detect envelope when parseAs is omitted.
  if (bodyText && typeof bodyText === "object") {
    const b = bodyText as Record<string, unknown>;
    if ("success" in b && "data" in b) return bodyText as T;
    if ("success" in b && "message" in b) return bodyText as T;
    if ("data" in b && "meta" in b) return bodyText as T;
    if ("data" in b) return bodyText as T;
  }
  return bodyText as T;
}

/* ─────────────────────────────────────────────────────────────────
   Pagination defaults (api-guideline §1: default limit 2, max 50)
   ───────────────────────────────────────────────────────────────── */
export function paginationParams(page = 1, limit = 20) {
  return { page: Math.max(1, page), limit: Math.min(50, Math.max(1, limit)) };
}