import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ProductsService } from '../products/products.service';
import { WishlistItem } from './wishlist-item.type';

@Injectable()
export class WishlistService {
  private readonly items = new Map<number, WishlistItem>();
  private nextId = 1;

  constructor(private readonly productsService: ProductsService) {}

  findAll(): WishlistItem[] {
    return [...this.items.values()];
  }

  add(productId: number): WishlistItem {
    if (this.items.has(productId)) {
      throw new ConflictException(
        `Product ${productId} is already in the wishlist`,
      );
    }

    const product = this.productsService.findById(productId);
    if (!product) {
      throw new NotFoundException(`Product with id ${productId} not found`);
    }

    const item: WishlistItem = {
      id: this.nextId++,
      product,
      addedAt: new Date().toISOString(),
    };

    this.items.set(productId, item);
    return item;
  }

  remove(productId: number): void {
    if (!this.items.has(productId)) {
      throw new NotFoundException(
        `Product ${productId} is not in the wishlist`,
      );
    }
    this.items.delete(productId);
  }
}
