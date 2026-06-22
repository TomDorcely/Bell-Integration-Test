import { Test, TestingModule } from '@nestjs/testing';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
import { describe, it, expect, beforeEach } from 'vitest';

describe('ProductsController', () => {
  let controller: ProductsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductsController],
      providers: [ProductsService],
    }).compile();

    controller = module.get<ProductsController>(ProductsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('returns all 10 products when no filters are provided', () => {
      expect(controller.findAll()).toHaveLength(10);
    });

    it('delegates type filtering to the service', () => {
      const results = controller.findAll('Electronics');
      expect(results.every((p) => p.type === 'Electronics')).toBe(true);
    });

    it('delegates search filtering to the service', () => {
      const results = controller.findAll(undefined, 'keyboard');
      expect(results).toHaveLength(1);
      expect(results[0].name).toBe('Mechanical Keyboard');
    });
  });

  describe('getTypes', () => {
    it('returns sorted unique product types', () => {
      const types = controller.getTypes();
      expect(types).toEqual(['Books', 'Clothing', 'Electronics']);
    });
  });
});
