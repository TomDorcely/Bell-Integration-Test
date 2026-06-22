import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import App from './App';

const mockProducts = [
  { id: 1, name: 'Wireless Headphones', type: 'Electronics', price: 79.99 },
  { id: 2, name: 'JavaScript: The Good Parts', type: 'Books', price: 29.99 },
];

function makeFetchMock() {
  return vi.fn().mockImplementation((url: string) => {
    let body: unknown = {};

    if (url.includes('/store-name')) {
      body = { name: 'The Tech Library' };
    } else if (url.includes('/products/types')) {
      body = ['Books', 'Electronics'];
    } else if (url.includes('/products')) {
      body = mockProducts;
    } else if (url.includes('/wishlist')) {
      body = [];
    }

    return Promise.resolve({
      ok: true,
      status: 200,
      json: () => Promise.resolve(body),
    });
  }) as unknown as typeof fetch;
}

describe('App', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    globalThis.fetch = makeFetchMock();
  });

  it('fetches and displays the store name in the app bar', async () => {
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('The Tech Library')).toBeInTheDocument();
    });

    expect(globalThis.fetch).toHaveBeenCalledWith(
      'http://localhost:3000/api/store-name',
    );
  });

  it('displays products from the catalog', async () => {
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('Wireless Headphones')).toBeInTheDocument();
      expect(
        screen.getByText('JavaScript: The Good Parts'),
      ).toBeInTheDocument();
    });
  });

  it('renders the wishlist navigation icon', async () => {
    render(<App />);

    await waitFor(() => {
      expect(
        screen.getByRole('link', { name: /wishlist/i }),
      ).toBeInTheDocument();
    });
  });
});
