import { Injectable } from '@nestjs/common';
import { Product } from './product.type';
import productsData from '../data/products.json';

export interface ProductsQuery {
  type?: string;
  search?: string;
}

@Injectable()
export class ProductsService {
  private readonly products: Product[] = productsData as unknown as Product[];

  findAll({ type, search }: ProductsQuery = {}): Product[] {
    let results = this.products;

    if (type) {
      const normalised = type.toLowerCase();
      results = results.filter((p) => p.type.toLowerCase() === normalised);
    }

    if (search) {
      const term = search.toLowerCase();
      results = results.filter((p) => p.name.toLowerCase().includes(term));
    }

    return results;
  }

  findById(id: number): Product | undefined {
    return this.products.find((p) => p.id === id);
  }

  getTypes(): string[] {
    return [...new Set(this.products.map((p) => p.type))].sort();
  }
}
