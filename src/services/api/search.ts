const API_URL = process.env.EXPO_PUBLIC_API_URL?.replace(/\/+$/, '');

export type SearchProduct = {
  _id?: string;
  id?: string;
  name: string;
  slug: string;
  shortDescription?: string;
  price?: number;
  currency?: string;
};

export type SearchSuggestion = {
  name: string;
  slug: string;
  price: number;
  currency: string;
};

async function request<T>(path: string): Promise<T> {
  if (!API_URL) {
    throw new Error('Backend URL is not configured.');
  }

  const response = await fetch(`${API_URL}/api${path}`);
  const json = await response.json();

  if (!response.ok || json?.success === false) {
    throw new Error(json?.message || 'Search request failed.');
  }

  return json as T;
}

export async function getSearchSuggestions(q: string) {
  const params = new URLSearchParams({ q, limit: '5' });

  const result = await request<{
    data?: { suggestions?: SearchSuggestion[] };
  }>(`/search/suggestions?${params}`);

  return result.data?.suggestions ?? [];
}

export async function searchProducts(q: string) {
  const params = new URLSearchParams({
    q,
    page: '1',
    limit: '20',
    sortBy: 'relevance',
  });

  const result = await request<{
    data?: {
      items?: SearchProduct[];
      pagination?: {
        total: number;
        pages: number;
      };
    };
  }>(`/search?${params}`);

  return result.data;
}
