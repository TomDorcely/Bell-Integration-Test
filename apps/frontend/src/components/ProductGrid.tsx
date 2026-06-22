import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';
import { ProductCard } from './ProductCard';
import type { Product } from '../types/product';

interface ProductGridProps {
  products: Product[];
  wishedIds: Set<number>;
  loading: boolean;
  error: string | null;
  onAdd: (productId: number) => void;
  onRemove: (productId: number) => void;
}

export function ProductGrid({
  products,
  wishedIds,
  loading,
  error,
  onAdd,
  onRemove,
}: ProductGridProps) {
  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress aria-label="Loading products" />
      </Box>
    );
  }

  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  if (products.length === 0) {
    return (
      <Typography color="text.secondary" sx={{ py: 4 }}>
        No products match your filters.
      </Typography>
    );
  }

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
        gap: 3,
      }}
    >
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isWishlisted={wishedIds.has(product.id)}
          onAdd={onAdd}
          onRemove={onRemove}
        />
      ))}
    </Box>
  );
}
