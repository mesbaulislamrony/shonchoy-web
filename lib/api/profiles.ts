import { request, type DataResponse, type MutationResponse } from '../api';

/* ─────────────────────────────────────────────────────────────────
   3.3 Profiles
   ───────────────────────────────────────────────────────────────── */
export type Profile = {
  id: string;
  email: string;
  name: string;
  avatar_url: string | null;
  language: 'en' | 'bn';
  notifications_enabled: boolean;
};

export type UpdateProfileBody = {
  name?: string;
  avatar_url?: string;
  language?: 'en' | 'bn';
  notifications_enabled?: boolean;
};

export async function getProfile() {
  return request<DataResponse<Profile>>({
    method: 'GET',
    path: '/profiles',
    parseAs: 'data',
  });
}

export async function updateProfile(body: UpdateProfileBody) {
  return request<MutationResponse>({
    method: 'PATCH',
    path: '/profiles',
    body,
    parseAs: 'mutation',
  });
}
