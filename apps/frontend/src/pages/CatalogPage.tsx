import { useState } from 'react';
import Alert from '@mui/material/Alert';
import Container from '@mui/material/Container';
import Snackbar from '@mui/material/Snackbar';
import Typography from '@mui/material/Typography';
import { ProductFilters } from '../components/ProductFilters';
import { ProductGrid } from '../components/ProductGrid';
import { useProducts } from '../hooks/useProducts';
import type { UseWishlistResult } from '../hooks/useWishlist';

interface CatalogPageProps {
  wishedIds: UseWishlistResult['wishedIds'];
  wishlistError: UseWishlistResult['error'];
  onAdd: UseWishlistResult['add'];
  onRemove: UseWishlistResult['remove'];
  onClearError: UseWishlistResult['clearError'];
}

export function CatalogPage({
  wishedIds,
  wishlistError,
  onAdd,
  onRemove,
  onClearError,
}: CatalogPageProps) {
  const [selectedType, setSelectedType] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const { products, types, loading, error, fetch: fetchProducts } = useProducts();

  function handleTypeChange(type: string) {
    setSelectedType(type);
    fetchProducts({ type: type || undefined, search: searchTerm || undefined });
  }

  function handleSearchChange(term: string) {
    setSearchTerm(term);
    fetchProducts({ type: selectedType || undefined, search: term || undefined });
  }

  return (
    <Container component="main" sx={{ flex: 1, py: 4 }}>
      <Typography variant="h5" component="h2" gutterBottom>
        Product Catalog
      </Typography>

      <ProductFilters
        types={types}
        selectedType={selectedType}
        searchTerm={searchTerm}
        onTypeChange={handleTypeChange}
        onSearchChange={handleSearchChange}
      />

      <ProductGrid
        products={products}
        wishedIds={wishedIds}
        loading={loading}
        error={error}
        onAdd={onAdd}
        onRemove={onRemove}
      />

      <Snackbar
        open={!!wishlistError}
        autoHideDuration={4000}
        onClose={onClearError}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="error" onClose={onClearError} sx={{ width: '100%' }}>
          {wishlistError}
        </Alert>
      </Snackbar>
    </Container>
  );
}
