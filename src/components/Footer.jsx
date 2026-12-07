// показывает общий подвал магазина.
import {Box, Container, Typography} from '@mui/material';

export default function Footer() {
  // выводим название магазина и подпись к работе
  return (
    <Box
      component="footer"
      sx={{bgcolor: 'background.paper', borderTop: 1, borderColor: 'divider'}}
    >
      <Container maxWidth="lg" sx={{py: 3}}>
        <Typography fontWeight={600}>Home Shop</Typography>
        <Typography variant="body2" color="text.secondary">
          Учебный интернет-магазин · КР №5
        </Typography>
      </Container>
    </Box>
  );
}
