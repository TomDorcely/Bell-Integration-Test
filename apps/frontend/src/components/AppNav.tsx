import { Link as RouterLink } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Badge from '@mui/material/Badge';
import IconButton from '@mui/material/IconButton';
import Toolbar from '@mui/material/Toolbar';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import FavoriteIcon from '@mui/icons-material/Favorite';

interface AppNavProps {
  storeName: string;
  wishlistCount: number;
}

export function AppNav({ storeName, wishlistCount }: AppNavProps) {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography
          variant="h6"
          component={RouterLink}
          to="/"
          sx={{ flexGrow: 1, color: 'inherit', textDecoration: 'none' }}
        >
          {storeName}
        </Typography>
        <Tooltip title="View wishlist">
          <IconButton
            component={RouterLink}
            to="/wishlist"
            color="inherit"
            aria-label={`wishlist, ${wishlistCount} item${wishlistCount === 1 ? '' : 's'}`}
          >
            <Badge badgeContent={wishlistCount} color="error">
              <FavoriteIcon />
            </Badge>
          </IconButton>
        </Tooltip>
      </Toolbar>
    </AppBar>
  );
}
