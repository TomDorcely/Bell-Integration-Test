import { Test, TestingModule } from '@nestjs/testing';
import { WishlistController } from './wishlist.controller';
import { WishlistService } from './wishlist.service';
import { ProductsService } from '../products/products.service';
import { describe, it, expect, beforeEach } from 'vitest';

describe('WishlistController', () => {
  let controller: WishlistController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [WishlistController],
      providers: [WishlistService, ProductsService],
    }).compile();

    controller = module.get<WishlistController>(WishlistController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('returns an empty array when the wishlist is empty', () => {
      expect(controller.findAll()).toEqual([]);
    });
  });

  describe('add', () => {
    it('adds a product and returns the wishlist item', () => {
      const item = controller.add({ productId: 1 });
      expect(item.product.id).toBe(1);
    });

    it('reflects additions in subsequent findAll calls', () => {
      controller.add({ productId: 1 });
      controller.add({ productId: 2 });
      expect(controller.findAll()).toHaveLength(2);
    });
  });

  describe('remove', () => {
    it('removes a product from the wishlist', () => {
      controller.add({ productId: 1 });
      controller.remove(1);
      expect(controller.findAll()).toHaveLength(0);
    });
  });
});
