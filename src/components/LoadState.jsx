// показывает загрузку или ошибку с кнопкой повтора.
import {Alert, Button, Skeleton, Stack} from '@mui/material';
export default function LoadState({isLoading, error, retry}) {
  if (isLoading)
    // показываем заглушки во время загрузки
    return (
      <Stack aria-label="Загрузка товаров" gap={1}>
        <Skeleton variant="rounded" height={110} />
        <Skeleton variant="rounded" height={110} />
      </Stack>
    );
  if (error)
    // показываем ошибку с возможностью повторить запрос
    return (
      <Alert
        severity="error"
        action={
          <Button color="inherit" onClick={retry}>
            Повторить
          </Button>
        }
      >
        {error}
      </Alert>
    );
  // скрываем блок, когда загрузка завершилась без ошибки
  return null;
}
