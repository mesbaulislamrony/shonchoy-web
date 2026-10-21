import {
  request,
  type DataResponse,
  type FinanceOverviewResponse,
} from "../api";

/* ─────────────────────────────────────────────────────────────────
   3.11 Reports
   ───────────────────────────────────────────────────────────────── */

export type ExpenseCategory = {
  category_id: string;
  name: string;
  color: string;
  total: number;
  count: number;
  percentage: number;
};

/** GET /reports/finance-overview — the only report that keeps `success` + `data`. */
export async function financeOverview() {
  return request<FinanceOverviewResponse>({
    method: "GET",
    path: "/reports/finance-overview",
    parseAs: "overview",
  });
}

/** GET /reports/expense-by-category — data_only (no `success` key; 2xx + `data`). */
export async function expenseByCategory() {
  return request<DataResponse<ExpenseCategory[]>>({
    method: "GET",
    path: "/reports/expense-by-category",
    parseAs: "data",
  });
}
