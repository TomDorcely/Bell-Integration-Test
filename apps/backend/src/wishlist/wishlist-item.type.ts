import { Product } from '../products/product.type';

export interface WishlistItem {
  id: number;
  product: Product;
  addedAt: string;
}
