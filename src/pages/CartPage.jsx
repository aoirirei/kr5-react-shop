// показывает товары в корзине, промокод и итоговую стоимость.
import {useState} from 'react';
import {Box, Typography, Button, Stack, Paper, TextField, Alert} from '@mui/material';
import {Link} from 'react-router-dom';
import useProducts from '../hooks/useProducts.js';
import {cartTotal, formatPrice} from '../utils/productUtils.js';
export default function CartPage({items, setItems, promo, setPromo}) {
  // введённый текст промокода хранится отдельно от применённого к корзине
  const [input, setInput] = useState(promo),
    [message, setMessage] = useState('');
  // для старых позиций без фото берём путь из каталога
  const {data: products} = useProducts();
  const {subtotal, discount, total} = cartTotal(items, promo);
  // кнопки меняют количество, а для удаления есть отдельное действие
  const change = (id, delta) =>
    setItems((old) =>
      old.map((p) => (p.id === id ? {...p, quantity: Math.max(1, p.quantity + delta)} : p)),
    );
  // показываем корзину и итог с учётом промокода
  return (
    <Stack gap={2}>
      <Typography variant="h4" component="h1">
        Корзина
      </Typography>
      {!items.length ? (
        <>
          <Alert severity="info">Корзина пуста.</Alert>
          <Button component={Link} to="/catalog">
            В каталог
          </Button>
        </>
      ) : (
        <>
          {items.map((p) => {
            const image = p.image ?? products?.find((product) => product.id === p.id)?.image;
            return (
              <Paper key={p.id} sx={{p: 2}}>
                <Stack
                  direction={{xs: 'column', sm: 'row'}}
                  alignItems={{sm: 'center'}}
                  gap={2}
                >
                  <Stack
                    direction="row"
                    alignItems="center"
                    gap={2}
                    sx={{flex: 1, minWidth: 0}}
                  >
                    {image && (
                      <Box
                        component="img"
                        src={`${import.meta.env.BASE_URL}${image}`}
                        alt=""
                        width={72}
                        height={72}
                        loading="lazy"
                        sx={{
                          flexShrink: 0,
                          objectFit: 'cover',
                          bgcolor: 'var(--product-image-background)',
                          borderRadius: 1,
                        }}
                      />
                    )}
                    <Box sx={{minWidth: 0}}>
                      <Typography>{p.title}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {formatPrice(p.price)} за шт.
                      </Typography>
                    </Box>
                  </Stack>
                  <Stack direction="row" alignItems="center" flexWrap="wrap" gap={1}>
                    <Stack direction="row" alignItems="center">
                      <Button
                        aria-label="Уменьшить количество"
                        disabled={p.quantity === 1}
                        onClick={() => change(p.id, -1)}
                        sx={{minWidth: 36}}
                      >
                        −
                      </Button>
                      <Typography>{p.quantity}</Typography>
                      <Button
                        aria-label="Увеличить количество"
                        onClick={() => change(p.id, 1)}
                        sx={{minWidth: 36}}
                      >
                        +
                      </Button>
                    </Stack>
                    <Typography>{formatPrice(p.price * p.quantity)}</Typography>
                    <Button
                      color="error"
                      onClick={() => setItems((old) => old.filter((x) => x.id !== p.id))}
                    >
                      Удалить
                    </Button>
                  </Stack>
                </Stack>
              </Paper>
            );
          })}
          <Stack direction="row" flexWrap="wrap" gap={1}>
            <TextField
              sx={{width: {xs: '100%', sm: 'auto'}}}
              label="Промокод"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <Button
              onClick={() => {
                const valid = input.trim().toUpperCase() === 'HOME10';
                setPromo(valid ? 'HOME10' : '');
                setMessage(valid ? 'Промокод применён' : 'Промокод не найден');
              }}
            >
              Применить
            </Button>
            <Button
              onClick={() => {
                setPromo('');
                setInput('');
                setMessage('');
              }}
            >
              Сбросить
            </Button>
          </Stack>
          {message && <Alert severity={promo ? 'success' : 'warning'}>{message}</Alert>}
          <Typography>Сумма: {formatPrice(subtotal)}</Typography>
          <Typography>Скидка: {formatPrice(discount)}</Typography>
          <Typography variant="h5">Итого: {formatPrice(total)}</Typography>
          <Stack direction="row" flexWrap="wrap" gap={1}>
            <Button
              variant="contained"
              component={Link}
              to={`/order?subject=${encodeURIComponent(items.map((p) => `${p.title} × ${p.quantity}`).join(', '))}`}
            >
              Оформить заявку
            </Button>
            <Button
              color="error"
              onClick={() => {
                setItems([]);
                setPromo('');
              }}
            >
              Очистить корзину
            </Button>
          </Stack>
        </>
      )}
    </Stack>
  );
}
