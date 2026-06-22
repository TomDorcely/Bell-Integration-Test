import { Link as RouterLink } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import DeleteIcon from '@mui/icons-material/Delete';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemText from '@mui/material/ListItemText';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import type { WishlistItem } from '../types/wishlist';

const GBP = new Intl.NumberFormat('en-GB', {
  style: 'currency',
  currency: 'GBP',
});

interface WishlistPageProps {
  items: WishlistItem[];
  onRemove: (productId: number) => Promise<void>;
}

export function WishlistPage({ items, onRemove }: WishlistPageProps) {
  return (
    <Container component="main" sx={{ flex: 1, py: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
        <Button
          component={RouterLink}
          to="/"
          startIcon={<ArrowBackIcon />}
          variant="text"
        >
          Back to catalog
        </Button>
        <Typography variant="h5" component="h2">
          My Wishlist
          {items.length > 0 && (
            <Typography
              component="span"
              variant="h5"
              color="text.secondary"
              sx={{ ml: 1 }}
            >
              ({items.length})
            </Typography>
          )}
        </Typography>
      </Box>

      {items.length === 0 ? (
        <Typography color="text.secondary">
          Your wishlist is empty. Browse the{' '}
          <RouterLink to="/">catalog</RouterLink> to add items.
        </Typography>
      ) : (
        <List disablePadding>
          {items.map((item) => (
            <ListItem
              key={item.id}
              divider
              secondaryAction={
                <Tooltip title="Remove from wishlist">
                  <IconButton
                    edge="end"
                    color="error"
                    aria-label={`Remove ${item.product.name} from wishlist`}
                    onClick={() => onRemove(item.product.id)}
                  >
                    <DeleteIcon />
                  </IconButton>
                </Tooltip>
              }
            >
              {item.product.image && (
                <ListItemAvatar>
                  <Avatar
                    src={item.product.image}
                    alt={item.product.name}
                    variant="rounded"
                    sx={{ width: 56, height: 56, mr: 1 }}
                  />
                </ListItemAvatar>
              )}
              <ListItemText
                primary={item.product.name}
                secondary={`${item.product.type} · ${GBP.format(item.product.price)}`}
              />
            </ListItem>
          ))}
        </List>
      )}
    </Container>
  );
}
