import { apiRequest } from './client';
import type { WishlistItem } from '../types/wishlist';

export const wishlistApi = {
  list(): Promise<WishlistItem[]> {
    return apiRequest<WishlistItem[]>('/wishlist');
  },

  add(productId: number): Promise<WishlistItem> {
    return apiRequest<WishlistItem>('/wishlist', {
      method: 'POST',
      body: JSON.stringify({ productId }),
    });
  },

  remove(productId: number): Promise<void> {
    return apiRequest<void>(`/wishlist/${productId}`, { method: 'DELETE' });
  },
};
