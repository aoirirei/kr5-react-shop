// показывает главную и подборку товаров по рейтингу.
import {Box, Typography, Button, Paper, Stack} from '@mui/material';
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
      <Paper
        sx={{
          display: 'grid',
          gridTemplateColumns: {xs: '1fr', md: '1fr 1fr'},
          alignItems: 'center',
          gap: 3,
          p: {xs: 3, md: 5},
        }}
      >
        <Stack gap={2} alignItems="flex-start">
          <Typography variant="overline">ForCats</Typography>
          <Typography variant="h3" component="h1">
            Всё для вашей кошки
          </Typography>
          <Typography color="text.secondary">
            Корм, игрушки и уютные лежанки для вашего питомца.
          </Typography>
          <Button variant="contained" component={Link} to="/catalog">
            Перейти в каталог
          </Button>
        </Stack>
        <Box
          component="img"
          src={`${import.meta.env.BASE_URL}product-images/hero-cat.jpeg`}
          alt="Кошка"
          sx={{
            display: 'block',
            width: '100%',
            aspectRatio: '16 / 10',
            objectFit: 'cover',
            borderRadius: 2,
          }}
        />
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
