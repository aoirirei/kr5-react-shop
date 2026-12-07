import {Box, Button, IconButton, Typography} from '@mui/material';

// показывает счётчик, когда товар уже есть в корзине.
export default function CartQuantity({product, items, onAdd, onDecrease}) {
  // берём количество из общей корзины, а для отсутствующего товара считаем его нулём
  const quantity = items.find((item) => item.id === product.id)?.quantity ?? 0;

  if (!quantity) {
    // показываем кнопку добавления, пока товара нет в корзине
    return (
      <Button
        variant="contained"
        disabled={!product.isAvailable}
        onClick={() => onAdd(product)}
      >
        В корзину
      </Button>
    );
  }

  // показываем количество и кнопки изменения
  return (
    <Box
      role="group"
      aria-label={`Количество в корзине: ${product.title}`}
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        borderRadius: 2,
        bgcolor: 'action.selected',
        p: '2px',
      }}
    >
      <IconButton
        size="small"
        color="primary"
        aria-label="Уменьшить количество"
        onClick={() => onDecrease(product.id)}
        sx={{width: 32, height: 32, fontSize: 18}}
      >
        −
      </IconButton>
      <Typography
        component="span"
        aria-live="polite"
        sx={{
          minWidth: 26,
          textAlign: 'center',
          fontWeight: 600,
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {quantity}
      </Typography>
      <IconButton
        size="small"
        color="primary"
        aria-label="Увеличить количество"
        disabled={!product.isAvailable}
        onClick={() => onAdd(product)}
        sx={{width: 32, height: 32, fontSize: 18}}
      >
        +
      </IconButton>
    </Box>
  );
}
