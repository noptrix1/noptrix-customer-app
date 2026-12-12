const API_URL = process.env.EXPO_PUBLIC_API_URL?.replace(/\/+$/, '');

export type AuthUser = {
  id: string;
  email: string;
  name: string;
  phone?: string;
  accountType: 'USER';
  isVerified: boolean;
};

export type AuthSession = {
  user: AuthUser;
  accessToken: string;
  refreshToken: string;
  sessionId: string;
};

type ApiResponse<T> = {
  success: boolean;
  message?: string;
  data?: T;
};

function getApiUrl(path: string) {
  if (!API_URL) {
    throw new Error('Backend URL is not configured. Set EXPO_PUBLIC_API_URL.');
  }

  return `${API_URL}/api${path}`;
}

async function request<T>(
  path: string,
  options: RequestInit = {},
): Promise<ApiResponse<T>> {
  const response = await fetch(getApiUrl(path), {
    ...options,
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  const json = await response.json().catch(() => null);

  if (!response.ok || json?.success === false) {
    throw new Error(
      json?.message || `Request failed (${response.status}).`,
    );
  }

  return json as ApiResponse<T>;
}

export async function loginWithEmail(email: string, password: string) {
  const result = await request<AuthSession>('/mobile/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email: email.trim().toLowerCase(), password }),
  });

  if (!result.data?.user || !result.data.accessToken || !result.data.refreshToken) {
    throw new Error('Invalid login response from server.');
  }

  return result.data;
}

export async function registerAccount(input: {
  name: string;
  email: string;
  password: string;
  phone?: string;
}) {
  const result = await request<{
    registrationId: string;
    email: string;
    verificationRequired: boolean;
  }>('/mobile/auth/register', {
    method: 'POST',
    body: JSON.stringify({
      name: input.name.trim(),
      email: input.email.trim().toLowerCase(),
      password: input.password,
      ...(input.phone ? { phone: input.phone } : {}),
    }),
  });

  if (!result.data?.registrationId) {
    throw new Error('Invalid registration response from server.');
  }

  return result.data;
}

export async function verifyRegistrationEmail(input: {
  registrationId: string;
  email: string;
  code: string;
}) {
  return request('/mobile/auth/verify-email', {
    method: 'POST',
    body: JSON.stringify({
      registrationId: input.registrationId,
      email: input.email.trim().toLowerCase(),
      code: input.code.trim(),
    }),
  });
}

export async function refreshAuthSession(refreshToken: string) {
  const result = await request<{
    accessToken: string;
    refreshToken: string;
    sessionId: string;
    tokenType: string;
  }>('/mobile/auth/refresh', {
    method: 'POST',
    body: JSON.stringify({ refreshToken }),
  });

  if (!result.data?.accessToken || !result.data.refreshToken) {
    throw new Error('Invalid refresh response from server.');
  }

  return result.data;
}

export async function logoutFromServer(
  accessToken: string,
  sessionId: string,
) {
  return request('/mobile/auth/logout', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({ sessionId }),
  });
}
