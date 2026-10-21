import {
  request,
  type DataResponse,
  type MutationResponse,
  type PaginatedResponse,
  paginationParams,
} from "../api";

/* ─────────────────────────────────────────────────────────────────
   3.9 Bokeya
   ───────────────────────────────────────────────────────────────── */
export type BokeyaType = "given" | "taken";

export type Bokeya = {
  id: string;
  type: BokeyaType;
  person_name: string;
  person_phone: string | null;
  amount: number;
  paid_amount: number;
  due_amount: number;
  due_date: string | null;
  note: string | null;
  created_at: string;
};

export type CreateBokeyaBody = {
  type: BokeyaType;
  person_name: string;
  amount: number;
  wallet_id: string;
  person_phone?: string | null;
  note?: string | null;
  due_date?: string | null;
};

export type UpdateBokeyaBody = {
  person_name?: string;
  person_phone?: string | null;
  amount?: number;
  note?: string | null;
  due_date?: string | null;
};

export async function listBokeyas(page = 1, limit = 20, type?: BokeyaType) {
  const { page: p, limit: l } = paginationParams(page, limit);
  return request<PaginatedResponse<Bokeya>>({
    method: "GET",
    path: "/bokeya",
    query: { ...(type ? { type } : {}), page: p, limit: l },
    parseAs: "paginated",
  });
}

export async function getBokeya(id: string) {
  return request<DataResponse<Bokeya>>({
    method: "GET",
    path: "/bokeya",
    query: { id },
    parseAs: "data",
  });
}

export async function createBokeya(body: CreateBokeyaBody) {
  return request<MutationResponse>({
    method: "POST",
    path: "/bokeya",
    body,
    parseAs: "mutation",
  });
}

export async function updateBokeya(id: string, body: UpdateBokeyaBody) {
  return request<MutationResponse>({
    method: "PATCH",
    path: "/bokeya",
    query: { id },
    body,
    parseAs: "mutation",
  });
}

export async function deleteBokeya(id: string) {
  return request<MutationResponse>({
    method: "DELETE",
    path: "/bokeya",
    query: { id },
    parseAs: "mutation",
  });
}

/* ─────────────────────────────────────────────────────────────────
   3.10 Bokeya Payments
   ───────────────────────────────────────────────────────────────── */
export type BokeyaPayment = {
  id: string;
  bokeya_id: string;
  amount: number;
  note: string | null;
  paid_at: string;
  wallets: { id: string; name: string };
};

export type CreateBokeyaPaymentBody = {
  wallet_id: string;
  amount: number;
  note?: string | null;
  paid_at?: string;
};

export type DeleteBokeyaPaymentBody = {
  payment_id: string;
};

export async function listBokeyaPayments(
  bokeya_id: string,
  page = 1,
  limit = 20
) {
  const { page: p, limit: l } = paginationParams(page, limit);
  return request<PaginatedResponse<BokeyaPayment>>({
    method: "GET",
    path: "/bokeya-payment",
    query: { bokeya_id, page: p, limit: l },
    parseAs: "paginated",
  });
}

export async function createBokeyaPayment(
  bokeya_id: string,
  body: CreateBokeyaPaymentBody
) {
  return request<MutationResponse>({
    method: "POST",
    path: "/bokeya-payment",
    query: { bokeya_id },
    body,
    parseAs: "mutation",
  });
}

export async function deleteBokeyaPayment(
  bokeya_id: string,
  body: DeleteBokeyaPaymentBody
) {
  return request<MutationResponse>({
    method: "DELETE",
    path: "/bokeya-payment",
    query: { bokeya_id },
    body,
    parseAs: "mutation",
  });
}

/* ─────────────────────────────────────────────────────────────────
   3.11 Reports
   ───────────────────────────────────────────────────────────────── */
export type ReportFilter = "weekly" | "monthly" | "last_7_days";

export type FinanceOverview = {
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

export type CategoryReportItem = {
  category_id: string;
  name: string;
  color: string;
  total: number;
  count: number;
  percentage: number;
};

export async function getFinanceOverview(filter: ReportFilter = "monthly") {
  return request<FinanceOverview>({
    method: "GET",
    path: "/reports/finance-overview",
    query: { filter },
    parseAs: "overview",
  });
}

export async function getIncomeByCategory(filter: ReportFilter = "monthly") {
  return request<{ data: CategoryReportItem[] }>({
    method: "GET",
    path: "/reports/income-by-category",
    query: { filter },
    parseAs: "data",
  });
}

export async function getExpenseByCategory(filter: ReportFilter = "monthly") {
  return request<{ data: CategoryReportItem[] }>({
    method: "GET",
    path: "/reports/expense-by-category",
    query: { filter },
    parseAs: "data",
  });
}