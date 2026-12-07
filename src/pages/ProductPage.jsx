// открывает товар по ID из адреса и показывает его детали.
import {useParams, Link} from 'react-router-dom';
import {Alert, Box, Button, Chip, Stack, Typography} from '@mui/material';
import ProductReviews from '../components/ProductReviews.jsx';
import useProducts from '../hooks/useProducts.js';
import CartQuantity from '../components/CartQuantity.jsx';
import LoadState from '../components/LoadState.jsx';
import {categories, formatPrice} from '../utils/productUtils.js';

export default function ProductPage({onFavorite, favorites, ...cart}) {
  // читаем id товара из адреса и передаём его в хук загрузки
  const {productId} = useParams();
  const state = useProducts(productId);
  const product = state.data;

  // показываем состояние загрузки или ошибку запроса
  if (state.isLoading || state.error) return <LoadState {...state} />;
  if (!product) {
    // показываем сообщение, если товара с таким id нет
    return (
      <>
        <Alert severity="warning">Товар не найден</Alert>
        <Button component={Link} to="/catalog">
          Вернуться в каталог
        </Button>
      </>
    );
  }

  // показываем фото, описание, цену и отзывы о товаре
  return (
    <Stack gap={2} alignItems="flex-start">
      <Button component={Link} to="/catalog">
        Назад в каталог
      </Button>
      <Box
        sx={{
          display: 'grid',
          width: '100%',
          gridTemplateColumns: {
            xs: 'minmax(0, 1fr)',
            md: product.image ? 'minmax(0, 420px) minmax(0, 1fr)' : 'minmax(0, 1fr)',
          },
          alignItems: 'start',
          gap: {xs: 3, md: 5},
        }}
      >
        {product.image && (
          <img
            className="product-visual product-visual-detail"
            src={`${import.meta.env.BASE_URL}${product.image}`}
            alt={product.title}
            decoding="async"
          />
        )}
        <Stack gap={2} alignItems="flex-start" sx={{maxWidth: 560, pt: {md: 1}}}>
          <Typography variant="body2" color="text.secondary">
            {categories[product.category]}
          </Typography>
          <Typography
            variant="h4"
            component="h1"
            sx={{fontSize: {xs: '1.75rem', md: '2.125rem'}}}
          >
            {product.title}
          </Typography>
          <Typography>{product.description}</Typography>
          <Stack direction="row" gap={1.5} flexWrap="wrap" alignItems="center">
            <Typography variant="body2" color="text.secondary">
              Рейтинг: {product.rating} / 5
            </Typography>
            <Chip
              size="small"
              color={product.isAvailable ? 'success' : 'default'}
              label={product.isAvailable ? 'В наличии' : 'Нет в наличии'}
            />
          </Stack>
          <Typography variant="h4" component="p" fontWeight={600} sx={{mt: 1}}>
            {formatPrice(product.price)}
          </Typography>
          <Stack direction="row" flexWrap="wrap" gap={1}>
            <CartQuantity product={product} {...cart} />
            <Button
              component={Link}
              to={`/order?subject=${encodeURIComponent(product.title)}`}
            >
              Оставить заявку
            </Button>
            <Button onClick={() => onFavorite(product.id)}>
              {favorites.includes(product.id) ? 'Убрать из избранного' : 'В избранное'}
            </Button>
          </Stack>
        </Stack>
      </Box>
      <ProductReviews key={product.id} productId={product.id} />
    </Stack>
  );
}
