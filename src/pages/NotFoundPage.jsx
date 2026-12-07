// показывает страницу 404 для неизвестных адресов.
import {Typography, Button} from '@mui/material';
import {Link} from 'react-router-dom';
export default function NotFoundPage() {
  // показываем сообщение 404 и ссылку на главную
  return (
    <>
      <Typography variant="h3" component="h1">
        404
      </Typography>
      <Typography>Страница не найдена.</Typography>
      <Button component={Link} to="/">
        На главную
      </Button>
    </>
  );
}
