// выводит отзывы и форму добавления комментария.
import {useState} from 'react';
import {
  Box,
  Button,
  Divider,
  FormControl,
  FormLabel,
  Paper,
  Rating,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import {productReviews} from '../data/productReviews.js';
import useStoredState from '../hooks/useStoredState.js';

export default function ProductReviews({productId}) {
  // для каждого товара используем отдельный ключ в localStorage
  const [submitted, setSubmitted] = useStoredState(`forcats-reviews-${productId}`, []);
  const [rating, setRating] = useState(0);
  const [ratingError, setRatingError] = useState(false);
  // показываем исходные отзывы и отзывы из браузера в одном списке
  const reviews = [...(productReviews[productId] ?? []), ...submitted];

  // проверяет поля и сохраняет отзыв в браузере.
  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const author = data.get('author').trim();
    const text = data.get('review').trim();

    if (!rating) {
      setRatingError(true);
      // просим выбрать оценку перед отправкой
      return;
    }

    // прерываем отправку, если имя или комментарий пусты
    if (!author || !text) return;
    setSubmitted((previous) => [...previous, {id: previous.length + 1, author, rating, text}]);
    setRating(0);
    setRatingError(false);
    form.reset();
  }

  // показываем список отзывов и форму добавления
  return (
    <Box
      component="section"
      aria-labelledby="product-reviews"
      sx={{
        display: 'grid',
        width: '100%',
        mt: 3,
        pt: 3,
        borderTop: 1,
        borderColor: 'divider',
        gridTemplateColumns: {xs: 'minmax(0, 1fr)', md: 'minmax(0, 1fr) minmax(0, 360px)'},
        gap: {xs: 3, md: 5},
        alignItems: 'start',
      }}
    >
      <Box sx={{minWidth: 0}}>
        <Typography id="product-reviews" variant="h5" component="h2">
          Отзывы ({reviews.length})
        </Typography>
        {reviews.length ? (
          <Stack
            component="ul"
            divider={<Divider component="li" aria-hidden="true" />}
            sx={{m: 0, p: 0, listStyle: 'none'}}
          >
            {reviews.map((review) => (
              <Box
                key={review.id ?? review.author}
                component="li"
                sx={{py: 2, overflowWrap: 'anywhere'}}
              >
                <Stack
                  direction="row"
                  flexWrap="wrap"
                  alignItems="center"
                  justifyContent="space-between"
                  gap={1}
                  sx={{mb: 0.5}}
                >
                  <Typography component="h3" fontWeight={600}>
                    {review.author}
                  </Typography>
                  <Rating
                    size="small"
                    value={review.rating}
                    readOnly
                    getLabelText={(value) => `Оценка ${value} из 5`}
                  />
                </Stack>
                <Typography color="text.secondary">{review.text}</Typography>
              </Box>
            ))}
          </Stack>
        ) : (
          <Typography color="text.secondary" sx={{mt: 1}}>
            Отзывов пока нет.
          </Typography>
        )}
      </Box>
      <Paper
        component="form"
        variant="outlined"
        onSubmit={handleSubmit}
        sx={{p: {xs: 2, sm: 3}}}
      >
        <Stack gap={2}>
          <Typography variant="h6" component="h3">
            Оставить отзыв
          </Typography>
          <FormControl component="fieldset" error={ratingError}>
            <FormLabel component="legend">
              {ratingError ? 'Выберите оценку' : 'Ваша оценка'}
            </FormLabel>
            <Rating
              name="review-rating"
              value={rating}
              getLabelText={(value) => `${value} из 5`}
              onChange={(_, value) => {
                setRating(value ?? 0);
                setRatingError(false);
              }}
            />
          </FormControl>
          <TextField
            name="author"
            label="Имя"
            size="small"
            required
            slotProps={{htmlInput: {maxLength: 60, pattern: '.*\\S.*'}}}
          />
          <TextField
            name="review"
            label="Комментарий"
            size="small"
            multiline
            minRows={3}
            required
            slotProps={{htmlInput: {maxLength: 800}}}
            onChange={(event) => {
              const input = event.target;
              input.setCustomValidity(
                input.value && !input.value.trim() ? 'Введите комментарий.' : '',
              );
            }}
          />
          <Button type="submit" variant="contained">
            Отправить отзыв
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
}
