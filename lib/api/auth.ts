import { request, type AuthResponse } from '../api';

/* ─────────────────────────────────────────────────────────────────
   3.1 Auth
   ───────────────────────────────────────────────────────────────── */
export type SignupBody = {
  name: string;
  email: string;
  password: string;
};

export type LoginBody = {
  email: string;
  password: string;
};

export async function signup(body: SignupBody) {
  return request<AuthResponse>({
    method: 'POST',
    path: '/auth/signup',
    body,
    noAuth: true,
    parseAs: 'auth',
  });
}

export async function login(body: LoginBody) {
  return request<AuthResponse>({
    method: 'POST',
    path: '/auth/login',
    body,
    noAuth: true,
    parseAs: 'auth',
  });
}
