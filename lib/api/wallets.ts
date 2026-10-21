import {
  request,
  type DataResponse,
  type MutationResponse,
  type PaginatedResponse,
  paginationParams,
} from "../api";

/* ─────────────────────────────────────────────────────────────────
   3.4 Wallets
   ───────────────────────────────────────────────────────────────── */
export type Wallet = {
  id: string;
  name: string;
  account_number: string;
  balance: number;
  is_default: boolean;
  color?: string;
};

export type CreateWalletBody = {
  name: string;
  account_number: string;
  balance?: number;
  color?: string;
  is_default?: boolean;
};

export type UpdateWalletBody = {
  name?: string;
  account_number?: string;
  color?: string;
  is_default?: boolean;
};

export async function listWallets(page = 1, limit = 20) {
  const { page: p, limit: l } = paginationParams(page, limit);
  return request<PaginatedResponse<Wallet>>({
    method: "GET",
    path: "/wallets",
    query: { page: p, limit: l },
    parseAs: "paginated",
  });
}

export async function getWallet(id: string) {
  return request<DataResponse<Wallet>>({
    method: "GET",
    path: "/wallets",
    query: { id },
    parseAs: "data",
  });
}

export async function createWallet(body: CreateWalletBody) {
  return request<MutationResponse>({
    method: "POST",
    path: "/wallets",
    body,
    parseAs: "mutation",
  });
}

export async function updateWallet(id: string, body: UpdateWalletBody) {
  return request<MutationResponse>({
    method: "PATCH",
    path: "/wallets",
    query: { id },
    body,
    parseAs: "mutation",
  });
}

export async function deleteWallet(id: string) {
  return request<MutationResponse>({
    method: "DELETE",
    path: "/wallets",
    query: { id },
    parseAs: "mutation",
  });
}