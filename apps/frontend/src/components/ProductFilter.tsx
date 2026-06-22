import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import InputAdornment from '@mui/material/InputAdornment';
import TextField from '@mui/material/TextField';
import SearchIcon from '@mui/icons-material/Search';

interface ProductFiltersProps {
  types: string[];
  selectedType: string;
  searchTerm: string;
  onTypeChange: (type: string) => void;
  onSearchChange: (term: string) => void;
}

export function ProductFilters({
  types,
  selectedType,
  searchTerm,
  onTypeChange,
  onSearchChange,
}: ProductFiltersProps) {
  return (
    <Box sx={{ mb: 3 }}>
      <TextField
        fullWidth
        size="small"
        placeholder="Search products…"
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon fontSize="small" />
            </InputAdornment>
          ),
        }}
        sx={{ mb: 2 }}
      />
      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
        <Chip
          label="All"
          clickable
          onClick={() => onTypeChange('')}
          color={selectedType === '' ? 'primary' : 'default'}
          variant={selectedType === '' ? 'filled' : 'outlined'}
        />
        {types.map((type) => (
          <Chip
            key={type}
            label={type}
            clickable
            onClick={() => onTypeChange(type)}
            color={selectedType === type ? 'primary' : 'default'}
            variant={selectedType === type ? 'filled' : 'outlined'}
          />
        ))}
      </Box>
    </Box>
  );
}
