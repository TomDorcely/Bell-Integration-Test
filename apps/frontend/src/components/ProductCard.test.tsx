import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ProductCard } from './ProductCard';
import type { Product } from '../types/product';

const mockProduct: Product = {
  id: 42,
  name: 'Mechanical Keyboard',
  type: 'Electronics',
  price: 129.99,
};

describe('ProductCard', () => {
  let onAdd: ReturnType<typeof vi.fn>;
  let onRemove: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    onAdd = vi.fn();
    onRemove = vi.fn();
  });

  it('renders product name, type chip, and formatted price', () => {
    render(
      <ProductCard
        product={mockProduct}
        isWishlisted={false}
        onAdd={onAdd}
        onRemove={onRemove}
      />,
    );

    expect(screen.getByText('Mechanical Keyboard')).toBeInTheDocument();
    expect(screen.getByText('Electronics')).toBeInTheDocument();
    expect(screen.getByText('£129.99')).toBeInTheDocument();
  });

  it('shows "Add to Wishlist" button when product is not wishlisted', () => {
    render(
      <ProductCard
        product={mockProduct}
        isWishlisted={false}
        onAdd={onAdd}
        onRemove={onRemove}
      />,
    );

    expect(
      screen.getByRole('button', {
        name: /add mechanical keyboard to wishlist/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('button', {
        name: /remove mechanical keyboard from wishlist/i,
      }),
    ).not.toBeInTheDocument();
  });

  it('shows "In Wishlist" button when product is already wishlisted', () => {
    render(
      <ProductCard
        product={mockProduct}
        isWishlisted={true}
        onAdd={onAdd}
        onRemove={onRemove}
      />,
    );

    expect(
      screen.getByRole('button', {
        name: /remove mechanical keyboard from wishlist/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('button', {
        name: /add mechanical keyboard to wishlist/i,
      }),
    ).not.toBeInTheDocument();
  });

  it('calls onAdd with the product id when "Add to Wishlist" is clicked', () => {
    render(
      <ProductCard
        product={mockProduct}
        isWishlisted={false}
        onAdd={onAdd}
        onRemove={onRemove}
      />,
    );

    fireEvent.click(
      screen.getByRole('button', {
        name: /add mechanical keyboard to wishlist/i,
      }),
    );

    expect(onAdd).toHaveBeenCalledWith(42);
    expect(onAdd).toHaveBeenCalledTimes(1);
    expect(onRemove).not.toHaveBeenCalled();
  });

  it('calls onRemove with the product id when "In Wishlist" is clicked', () => {
    render(
      <ProductCard
        product={mockProduct}
        isWishlisted={true}
        onAdd={onAdd}
        onRemove={onRemove}
      />,
    );

    fireEvent.click(
      screen.getByRole('button', {
        name: /remove mechanical keyboard from wishlist/i,
      }),
    );

    expect(onRemove).toHaveBeenCalledWith(42);
    expect(onRemove).toHaveBeenCalledTimes(1);
    expect(onAdd).not.toHaveBeenCalled();
  });
});
