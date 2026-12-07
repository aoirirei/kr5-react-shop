// выводит поля поиска, категории и сортировки.
import {
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Stack,
  Button,
} from '@mui/material';
import {categories} from '../utils/productUtils.js';
export default function CatalogControls({
  query,
  setQuery,
  category,
  setCategory,
  sort,
  setSort,
}) {
  // выводим поля поиска, категории и сортировки
  return (
    <Stack direction={{xs: 'column', md: 'row'}} gap={2} sx={{my: 2}}>
      <TextField
        fullWidth
        label="Поиск по названию"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <FormControl fullWidth>
        <InputLabel id="category-label">Категория</InputLabel>
        <Select
          labelId="category-label"
          label="Категория"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <MenuItem value="all">Все категории</MenuItem>
          {Object.entries(categories).map(([id, title]) => (
            <MenuItem key={id} value={id}>
              {title}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <FormControl fullWidth>
        <InputLabel id="sort-label">Сортировка</InputLabel>
        <Select
          labelId="sort-label"
          label="Сортировка"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          {[
            ['default', 'По умолчанию'],
            ['price-asc', 'Сначала дешевле'],
            ['price-desc', 'Сначала дороже'],
            ['title', 'По названию'],
          ].map(([id, title]) => (
            <MenuItem key={id} value={id}>
              {title}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <Button
        onClick={() => {
          setQuery('');
          setCategory('all');
          setSort('default');
        }}
      >
        Сбросить
      </Button>
    </Stack>
  );
}
