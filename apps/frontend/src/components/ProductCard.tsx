import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import type { Product } from '../types/product';

const GBP = new Intl.NumberFormat('en-GB', {
  style: 'currency',
  currency: 'GBP',
});

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onAdd: (productId: number) => void;
  onRemove: (productId: number) => void;
}

export function ProductCard({
  product,
  isWishlisted,
  onAdd,
  onRemove,
}: ProductCardProps) {
  const { id, name, type, price, image } = product;

  return (
    <Card sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {image && (
        <CardMedia
          component="img"
          height="180"
          image={image}
          alt={name}
          sx={{ objectFit: 'cover' }}
        />
      )}
      <CardContent sx={{ flexGrow: 1 }}>
        <Box sx={{ mb: 1 }}>
          <Chip label={type} size="small" variant="outlined" />
        </Box>
        <Typography variant="h6" component="h2" gutterBottom>
          {name}
        </Typography>
        <Typography variant="body1" color="text.secondary" fontWeight="medium">
          {GBP.format(price)}
        </Typography>
      </CardContent>
      <CardActions sx={{ px: 2, pb: 2 }}>
        {isWishlisted ? (
          <Button
            size="small"
            color="error"
            variant="contained"
            startIcon={<FavoriteIcon />}
            onClick={() => onRemove(id)}
            aria-label={`Remove ${name} from wishlist`}
          >
            In Wishlist
          </Button>
        ) : (
          <Button
            size="small"
            variant="outlined"
            startIcon={<FavoriteBorderIcon />}
            onClick={() => onAdd(id)}
            aria-label={`Add ${name} to wishlist`}
          >
            Add to Wishlist
          </Button>
        )}
      </CardActions>
    </Card>
  );
}
