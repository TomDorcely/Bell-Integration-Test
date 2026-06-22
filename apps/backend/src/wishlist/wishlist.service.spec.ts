import { Test, TestingModule } from '@nestjs/testing';
import { ConflictException, NotFoundException } from '@nestjs/common';
import { WishlistService } from './wishlist.service';
import { ProductsService } from '../products/products.service';
import { describe, it, expect, beforeEach } from 'vitest';

describe('WishlistService', () => {
  let service: WishlistService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [WishlistService, ProductsService],
    }).compile();

    service = module.get<WishlistService>(WishlistService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('returns an empty list initially', () => {
      expect(service.findAll()).toEqual([]);
    });

    it('returns all added items', () => {
      service.add(1);
      service.add(2);
      expect(service.findAll()).toHaveLength(2);
    });
  });

  describe('add', () => {
    it('adds a product and returns the wishlist item', () => {
      const item = service.add(1);
      expect(item.product.id).toBe(1);
      expect(item.id).toBeGreaterThan(0);
      expect(item.addedAt).toMatch(/^\d{4}-\d{2}-\d{2}T/);
    });

    it('throws ConflictException when product is already in the wishlist', () => {
      service.add(1);
      expect(() => service.add(1)).toThrow(ConflictException);
    });

    it('throws NotFoundException for an unknown product id', () => {
      expect(() => service.add(9999)).toThrow(NotFoundException);
    });
  });

  describe('remove', () => {
    it('removes an existing product from the wishlist', () => {
      service.add(1);
      service.remove(1);
      expect(service.findAll()).toHaveLength(0);
    });

    it('throws NotFoundException when product is not in the wishlist', () => {
      expect(() => service.remove(1)).toThrow(NotFoundException);
    });
  });
});
