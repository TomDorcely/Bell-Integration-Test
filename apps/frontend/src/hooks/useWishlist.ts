import { useCallback, useEffect, useMemo, useState } from 'react';
import { wishlistApi } from '../api/wishlist';
import { ApiError } from '../api/client';
import type { WishlistItem } from '../types/wishlist';

export interface UseWishlistResult {
  items: WishlistItem[];
  wishedIds: Set<number>;
  loading: boolean;
  error: string | null;
  add: (productId: number) => Promise<void>;
  remove: (productId: number) => Promise<void>;
  clearError: () => void;
}

export function useWishlist(): UseWishlistResult {
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const wishedIds = useMemo(
    () => new Set(items.map((item) => item.product.id)),
    [items],
  );

  useEffect(() => {
    wishlistApi
      .list()
      .then(setItems)
      .catch(() => setError('Failed to load wishlist.'))
      .finally(() => setLoading(false));
  }, []);

  const add = useCallback(async (productId: number) => {
    try {
      const item = await wishlistApi.add(productId);
      setItems((prev) => [...prev, item]);
    } catch (err) {
      const message =
        err instanceof ApiError && err.status === 409
          ? 'This item is already in your wishlist.'
          : 'Failed to add item to wishlist.';
      setError(message);
    }
  }, []);

  const remove = useCallback(async (productId: number) => {
    try {
      await wishlistApi.remove(productId);
      setItems((prev) => prev.filter((i) => i.product.id !== productId));
    } catch {
      setError('Failed to remove item from wishlist.');
    }
  }, []);

  return {
    items,
    wishedIds,
    loading,
    error,
    add,
    remove,
    clearError: () => setError(null),
  };
}
