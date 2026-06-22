import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Box from '@mui/material/Box';
import { AppNav } from './components/AppNav';
import { CatalogPage } from './pages/CatalogPage';
import { WishlistPage } from './pages/WishlistPage';
import { useWishlist } from './hooks/useWishlist';

const API_BASE_URL = 'http://localhost:3000/api';

function App() {
  const [storeName, setStoreName] = useState('');
  const wishlist = useWishlist();

  useEffect(() => {
    fetch(`${API_BASE_URL}/store-name`)
      .then((res) => res.json())
      .then((data: { name: string }) => setStoreName(data.name))
      .catch((err) => console.error('Failed to fetch store name:', err));
  }, []);

  return (
    <BrowserRouter>
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <AppNav storeName={storeName} wishlistCount={wishlist.items.length} />
        <Routes>
          <Route
            path="/"
            element={
              <CatalogPage
                wishedIds={wishlist.wishedIds}
                wishlistError={wishlist.error}
                onAdd={wishlist.add}
                onRemove={wishlist.remove}
                onClearError={wishlist.clearError}
              />
            }
          />
          <Route
            path="/wishlist"
            element={
              <WishlistPage
                items={wishlist.items}
                onRemove={wishlist.remove}
              />
            }
          />
        </Routes>
      </Box>
    </BrowserRouter>
  );
}

export default App;
