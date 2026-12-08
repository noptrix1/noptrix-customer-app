export type Product = {
  id: string;
  slug: string;
  name?: string;
  title?: string;
  description?: string;
  price?: number | string;
  compareAtPrice?: number | string | null;
  currency?: string;
  primaryImage?: {
    url?: string;
    alt?: string;
  } | null;
  images?: { url?: string; alt?: string }[];
};

type ProductListResponse = {
  success: boolean;
  message?: string;
  data?: {
    items?: Product[];
    pagination?: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
      hasNextPage: boolean;
    };
  };
};

const API_URL = process.env.EXPO_PUBLIC_API_URL?.replace(/\/+$/, '');

function getApiUrl(path: string) {
  if (!API_URL) {
    throw new Error('Backend URL is not configured. Set EXPO_PUBLIC_API_URL.');
  }

  return `${API_URL}/api${path}`;
}

async function request<T>(path: string): Promise<T> {
  const response = await fetch(getApiUrl(path));
  const json = await response.json();

  if (!response.ok || json?.success === false) {
    throw new Error(json?.message || `Request failed (${response.status})`);
  }

  return json as T;
}

export async function getPublicProducts(
  channel: 'NOPTRIX' | 'MINUTES',
): Promise<Product[]> {
  const params = new URLSearchParams({
    channel,
    page: '1',
    limit: '12',
  });

  const result = await request<ProductListResponse>(
    `/products/public?${params.toString()}`,
  );

  return result.data?.items ?? [];
}

export async function getPublicProductBySlug(slug: string): Promise<Product> {
  const result = await request<{
    success: boolean;
    message?: string;
    data?: Product;
  }>(`/products/public/slug/${encodeURIComponent(slug)}`);

  if (!result.data) {
    throw new Error('Product not found.');
  }

  return result.data;
}
