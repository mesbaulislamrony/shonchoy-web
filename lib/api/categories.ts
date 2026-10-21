import {
  request,
  type DataResponse,
  type MutationResponse,
  type PaginatedResponse,
  paginationParams,
} from "../api";

/* ─────────────────────────────────────────────────────────────────
   3.5 Categories
   ───────────────────────────────────────────────────────────────── */
export type Category = {
  id: string;
  name: string;
  type: "income" | "expense";
  color: string;
  monthly_limit?: number;
};

export type CreateCategoryBody = {
  name: string;
  type: "income" | "expense";
  color?: string;
  monthly_limit?: number;
};

export type UpdateCategoryBody = {
  name?: string;
  type?: "income" | "expense";
  color?: string;
  monthly_limit?: number;
};

export async function listCategories(page = 1, limit = 20, type?: "income" | "expense") {
  const { page: p, limit: l } = paginationParams(page, limit);
  return request<PaginatedResponse<Category>>({
    method: "GET",
    path: "/categories",
    query: { ...(type ? { type } : {}), page: p, limit: l },
    parseAs: "paginated",
  });
}

export async function getCategory(id: string) {
  return request<DataResponse<Category>>({
    method: "GET",
    path: "/categories",
    query: { id },
    parseAs: "data",
  });
}

export async function createCategory(body: CreateCategoryBody) {
  return request<MutationResponse>({
    method: "POST",
    path: "/categories",
    body,
    parseAs: "mutation",
  });
}

export async function updateCategory(id: string, body: UpdateCategoryBody) {
  return request<MutationResponse>({
    method: "PATCH",
    path: "/categories",
    query: { id },
    body,
    parseAs: "mutation",
  });
}

export async function deleteCategory(id: string) {
  return request<MutationResponse>({
    method: "DELETE",
    path: "/categories",
    query: { id },
    parseAs: "mutation",
  });
}