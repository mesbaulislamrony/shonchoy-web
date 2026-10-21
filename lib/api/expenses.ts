import {
  request,
  type DataResponse,
  type MutationResponse,
  type PaginatedResponse,
  paginationParams,
} from "../api";

/* ─────────────────────────────────────────────────────────────────
   3.7 Expenses
   ───────────────────────────────────────────────────────────────── */
export type Expense = {
  id: string;
  amount: number;
  note: string | null;
  occurred_at: string;
  categories: { name: string };
};

export type CreateExpenseBody = {
  category_id: string;
  amount: number;
  fee?: number;
  note?: string | null;
  occurred_at?: string;
};

export type UpdateExpenseBody = {
  category_id?: string;
  amount?: number;
  fee?: number;
  note?: string | null;
  occurred_at?: string;
};

export async function listExpenses(page = 1, limit = 20, category_id?: string) {
  const { page: p, limit: l } = paginationParams(page, limit);
  return request<PaginatedResponse<Expense>>({
    method: "GET",
    path: "/expenses",
    query: { ...(category_id ? { category_id } : {}), page: p, limit: l },
    parseAs: "paginated",
  });
}

export async function getExpense(id: string) {
  return request<DataResponse<Expense>>({
    method: "GET",
    path: "/expenses",
    query: { id },
    parseAs: "data",
  });
}

export async function createExpense(body: CreateExpenseBody) {
  return request<MutationResponse>({
    method: "POST",
    path: "/expenses",
    body,
    parseAs: "mutation",
  });
}

export async function updateExpense(id: string, body: UpdateExpenseBody) {
  return request<MutationResponse>({
    method: "PATCH",
    path: "/expenses",
    query: { id },
    body,
    parseAs: "mutation",
  });
}

export async function deleteExpense(id: string) {
  return request<MutationResponse>({
    method: "DELETE",
    path: "/expenses",
    query: { id },
    parseAs: "mutation",
  });
}

/* ─────────────────────────────────────────────────────────────────
   3.8 Budgets
   ───────────────────────────────────────────────────────────────── */
export type Budget = {
  id: string;
  amount: number;
  alert_enabled: boolean;
  alert_threshold: number;
  auto_renew: boolean;
};

export type CreateBudgetBody = {
  amount: number;
  alert_enabled?: boolean;
  alert_threshold?: number;
  auto_renew?: boolean;
};

export async function getBudget() {
  return request<DataResponse<Budget>>({
    method: "GET",
    path: "/budgets",
    parseAs: "data",
  });
}

export async function createOrUpdateBudget(body: CreateBudgetBody) {
  return request<MutationResponse>({
    method: "POST",
    path: "/budgets",
    body,
    parseAs: "mutation",
  });
}