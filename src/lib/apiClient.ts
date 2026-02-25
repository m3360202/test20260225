type ApiRequestOptions = {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  accessToken?: string | null;
};

import { getApiBaseUrl } from '@/lib/publicConfig';

const API_BASE = getApiBaseUrl();

export async function apiRequest<T>(path: string, options: ApiRequestOptions = {}) {
  if (!API_BASE) {
    throw new Error('Missing NEXT_PUBLIC_API_BASE_URL.');
  }

  const { method = 'GET', body, accessToken } = options;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json'
  };

  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || 'Request failed.');
  }

  return response.json() as Promise<T>;
}

// 之前这里有一个 `apiRequestWithAuth` 封装，用于自动从 Supabase 的 session 中带 access_token。
// 当前面试 Demo 项目已经不再依赖 Supabase 鉴权，因此删除该辅助方法，避免类型错误。