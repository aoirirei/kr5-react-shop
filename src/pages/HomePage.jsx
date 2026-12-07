// показывает главную и подборку товаров по рейтингу.
import {Typography, Button, Paper, Stack} from '@mui/material';
import {Link} from 'react-router-dom';
import ProductList from '../components/ProductList.jsx';
import LoadState from '../components/LoadState.jsx';
import useProducts from '../hooks/useProducts.js';

export default function HomePage(props) {
  const state = useProducts();
  // берём три товара в наличии с самым высоким рейтингом
  const popular = (state.data ?? [])
    .filter((product) => product.isAvailable)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);

  // показываем главную и подборку популярных товаров
  return (
    <Stack gap={4}>
      <Paper sx={{p: {xs: 3, md: 6}}}>
        <Stack gap={2} alignItems="flex-start">
          <Typography variant="overline">Home Shop</Typography>
          <Typography variant="h3" component="h1">
            Всё для дома и кухни
          </Typography>
          <Typography color="text.secondary">
            Выбирайте бытовую технику и электронику, добавляйте товары в корзину и оформляйте
            заявку.
          </Typography>
          <Button variant="contained" component={Link} to="/catalog">
            Перейти в каталог
          </Button>
        </Stack>
      </Paper>
      <section aria-labelledby="popular-heading">
        <Typography id="popular-heading" variant="h4" component="h2" sx={{mb: 2}}>
          Популярные товары
        </Typography>
        {state.isLoading || state.error ? (
          <LoadState {...state} />
        ) : (
          <ProductList products={popular} {...props} />
        )}
      </section>
    </Stack>
  );
}
