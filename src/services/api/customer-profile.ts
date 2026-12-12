const API_URL = process.env.EXPO_PUBLIC_API_URL?.replace(/\/+$/, '');

export type CustomerProfile = {
  _id: string;
  userId: string;
  avatar?: string;
  dateOfBirth?: string;
  gender?: 'MALE' | 'FEMALE' | 'OTHER' | 'PREFER_NOT_TO_SAY';
  status?: string;
  createdAt?: string;
  updatedAt?: string;
};

type ApiResponse<T> = {
  success: boolean;
  message?: string;
  data?: T;
};

function getApiUrl(path: string) {
  if (!API_URL) {
    throw new Error('Backend URL is not configured.');
  }

  return `${API_URL}/api${path}`;
}

async function request<T>(
  path: string,
  accessToken: string,
  options: RequestInit = {},
): Promise<T> {
  const response = await fetch(getApiUrl(path), {
    ...options,
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
      ...options.headers,
    },
  });

  const json = await response.json().catch(() => null);

  if (!response.ok || json?.success === false) {
    throw new Error(json?.message || `Request failed (${response.status}).`);
  }

  return json as T;
}

export async function getCustomerProfile(accessToken: string) {
  const result = await request<ApiResponse<CustomerProfile>>(
    '/mobile/customer/profile',
    accessToken,
  );

  if (!result.data) {
    throw new Error('Customer profile not found.');
  }

  return result.data;
}

export async function updateCustomerProfile(
  accessToken: string,
  input: {
    dateOfBirth?: string;
    gender?: CustomerProfile['gender'];
    avatar?: string;
  },
) {
  const result = await request<ApiResponse<CustomerProfile>>(
    '/mobile/customer/profile',
    accessToken,
    {
      method: 'PATCH',
      body: JSON.stringify(input),
    },
  );

  if (!result.data) {
    throw new Error('Unable to update customer profile.');
  }

  return result.data;
}

export async function uploadCustomerAvatar(
  accessToken: string,
  image: { uri: string; name: string; type: string },
): Promise<CustomerProfile> {
  const baseUrl = process.env.EXPO_PUBLIC_API_URL;

  if (!baseUrl) {
    throw new Error('API URL is not configured.');
  }

  const formData = new FormData();

  formData.append('avatar', {
    uri: image.uri,
    name: image.name,
    type: image.type,
  } as unknown as Blob);

  const response = await fetch(
    `${baseUrl}/api/mobile/customer/profile/avatar`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      body: formData,
    },
  );

  const data = await response.json();

  if (!response.ok || data.success === false) {
    throw new Error(data.message || 'Unable to upload profile photo.');
  }

  return data.data?.profile ?? data.data;
}
