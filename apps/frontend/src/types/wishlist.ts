import type { Product } from './product';

export interface WishlistItem {
  id: number;
  product: Product;
  addedAt: string;
}
