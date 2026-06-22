import { useCallback, useEffect, useState } from 'react';
import { productsApi, type ProductsParams } from '../api/products';
import type { Product } from '../types/product';

interface State {
  products: Product[];
  types: string[];
  loading: boolean;
  error: string | null;
}

export interface UseProductsResult extends State {
  fetch: (params?: ProductsParams) => void;
}

export function useProducts(): UseProductsResult {
  const [state, setState] = useState<State>({
    products: [],
    types: [],
    loading: true,
    error: null,
  });

  const fetchTypes = useCallback(() => {
    productsApi
      .getTypes()
      .then((types) => setState((prev) => ({ ...prev, types })))
      .catch(() => {});
  }, []);

  const fetchProducts = useCallback((params: ProductsParams = {}) => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    productsApi
      .list(params)
      .then((products) =>
        setState((prev) => ({ ...prev, products, loading: false })),
      )
      .catch(() =>
        setState((prev) => ({
          ...prev,
          loading: false,
          error: 'Failed to load products. Please try again.',
        })),
      );
  }, []);

  useEffect(() => {
    fetchTypes();
    fetchProducts();
  }, [fetchTypes, fetchProducts]);

  return { ...state, fetch: fetchProducts };
}
