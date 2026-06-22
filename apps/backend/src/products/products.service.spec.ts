import { Test, TestingModule } from '@nestjs/testing';
import { ProductsService } from './products.service';
import { describe, it, expect, beforeEach } from 'vitest';

describe('ProductsService', () => {
  let service: ProductsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProductsService],
    }).compile();

    service = module.get<ProductsService>(ProductsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('returns all 10 products when no filters are applied', () => {
      expect(service.findAll()).toHaveLength(10);
    });

    it('filters products by type (case-insensitive)', () => {
      const results = service.findAll({ type: 'electronics' });
      expect(results.length).toBeGreaterThan(0);
      expect(results.every((p) => p.type === 'Electronics')).toBe(true);
    });

    it('filters products by a search term in the name', () => {
      const results = service.findAll({ search: 'keyboard' });
      expect(results).toHaveLength(1);
      expect(results[0].name).toBe('Mechanical Keyboard');
    });

    it('combines type and search filters', () => {
      const results = service.findAll({ type: 'Electronics', search: 'hub' });
      expect(results.every((p) => p.type === 'Electronics')).toBe(true);
      expect(
        results.every((p) => p.name.toLowerCase().includes('hub')),
      ).toBe(true);
    });

    it('returns an empty array when no products match', () => {
      expect(service.findAll({ type: 'NonExistentType' })).toHaveLength(0);
    });
  });

  describe('findById', () => {
    it('returns the matching product', () => {
      const product = service.findById(1);
      expect(product).toBeDefined();
      expect(product?.id).toBe(1);
      expect(product?.name).toBe('Wireless Headphones');
    });

    it('returns undefined for an unknown id', () => {
      expect(service.findById(9999)).toBeUndefined();
    });
  });

  describe('getTypes', () => {
    it('returns sorted unique product types', () => {
      const types = service.getTypes();
      expect(types).toEqual(['Books', 'Clothing', 'Electronics']);
    });
  });
});
