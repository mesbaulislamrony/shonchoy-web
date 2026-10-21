import {
  request,
  type MutationResponse,
  type PaginatedResponse,
  paginationParams,
} from "../api";

/* ─────────────────────────────────────────────────────────────────
   3.6 Transactions
   ───────────────────────────────────────────────────────────────── */
export type Transaction = {
  id: string;
  type: "deposit" | "withdraw" | "income" | "expense" | "send" | "receive";
  amount: number;
  note: string | null;
  occurred_at: string;
  wallets: { id: string; name: string };
};

export type TransactionType =
  | "deposit"
  | "withdraw"
  | "income"
  | "expense"
  | "send"
  | "receive";

type BaseTransactionBody = {
  amount: number;
  note?: string | null;
  occurred_at: string;
};

export type DepositBody = BaseTransactionBody & {
  wallet_id: string;
  category_id: string;
};

export type WithdrawBody = BaseTransactionBody & {
  wallet_id: string;
};

export type TransferBody = {
  sender_wallet_id: string;
  receiver_wallet_id: string;
  amount: number;
  note?: string | null;
  occurred_at: string;
};

export async function deposit(body: DepositBody) {
  return request<MutationResponse>({
    method: "POST",
    path: "/transactions/deposit",
    body,
    parseAs: "mutation",
  });
}

export async function withdraw(body: WithdrawBody) {
  return request<MutationResponse>({
    method: "POST",
    path: "/transactions/withdraw",
    body,
    parseAs: "mutation",
  });
}

export async function transfer(body: TransferBody) {
  return request<MutationResponse>({
    method: "POST",
    path: "/transactions/transfer",
    body,
    parseAs: "mutation",
  });
}

export async function listTransactions({
  page = 1,
  limit = 20,
  wallet_id,
  type,
}: {
  page?: number;
  limit?: number;
  wallet_id?: string;
  type?: TransactionType;
} = {}) {
  const { page: p, limit: l } = paginationParams(page, limit);
  return request<PaginatedResponse<Transaction>>({
    method: "GET",
    path: "/transactions",
    query: {
      ...(wallet_id ? { wallet_id } : {}),
      ...(type ? { type } : {}),
      page: p,
      limit: l,
    },
    parseAs: "paginated",
  });
}