// показывает товар и действия с корзиной и избранным.
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Chip,
  Button,
  Stack,
  IconButton,
  SvgIcon,
} from '@mui/material';
import CartQuantity from './CartQuantity.jsx';
import {Link} from 'react-router-dom';
import {categories, formatPrice} from '../utils/productUtils.js';
export default function ProductCard({product, onFavorite, favorite, ...cart}) {
  // выводим фото, данные товара и действия на карточке
  return (
    <Card
      variant="outlined"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        bgcolor: (theme) => (theme.palette.mode === 'light' ? '#fcecf5' : 'background.paper'),
      }}
    >
      {product.image && (
        <img
          className="product-visual"
          src={`${import.meta.env.BASE_URL}${product.image}`}
          alt={product.title}
          loading="lazy"
          decoding="async"
        />
      )}
      <CardContent sx={{flexGrow: 1}}>
        <Stack direction="row" gap={1} flexWrap="wrap">
          <Chip size="small" label={categories[product.category]} />
          <Chip
            size="small"
            color={product.isAvailable ? 'success' : 'default'}
            label={product.isAvailable ? 'В наличии' : 'Нет в наличии'}
          />
        </Stack>
        <Typography variant="h6" component="h3" sx={{mt: 1}}>
          {product.title}
        </Typography>
        <Typography color="text.secondary">{product.description}</Typography>
        <Typography sx={{mt: 1}}>Рейтинг: {product.rating} / 5</Typography>
        <Typography variant="h6">{formatPrice(product.price)}</Typography>
      </CardContent>
      <CardActions disableSpacing sx={{px: 2, pb: 2, gap: 1, flexWrap: 'wrap'}}>
        <Button component={Link} to={`/catalog/${product.id}`}>
          Подробнее
        </Button>
        <CartQuantity product={product} {...cart} />
        <IconButton
          aria-label="Избранное"
          aria-pressed={favorite}
          title={favorite ? 'Убрать из избранного' : 'В избранное'}
          onClick={() => onFavorite(product.id)}
          sx={{ml: 'auto', color: favorite ? 'primary.main' : 'text.secondary'}}
        >
          <SvgIcon fontSize="small" viewBox="0 0 24 24">
            <path
              d="M12 20.25 4.5 13a4.6 4.6 0 0 1 6.5-6.5l1 1 1-1a4.6 4.6 0 0 1 6.5 6.5z"
              fill={favorite ? 'currentColor' : 'none'}
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
          </SvgIcon>
        </IconButton>
      </CardActions>
    </Card>
  );
}
