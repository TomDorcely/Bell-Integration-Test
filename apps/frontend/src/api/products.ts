import { apiRequest } from './client';
import type { Product } from '../types/product';

export interface ProductsParams {
  type?: string;
  search?: string;
}

export const productsApi = {
  list(params: ProductsParams = {}): Promise<Product[]> {
    const qs = new URLSearchParams();
    if (params.type) qs.set('type', params.type);
    if (params.search) qs.set('search', params.search);
    const query = qs.toString();
    return apiRequest<Product[]>(`/products${query ? `?${query}` : ''}`);
  },

  getTypes(): Promise<string[]> {
    return apiRequest<string[]>('/products/types');
  },
};
