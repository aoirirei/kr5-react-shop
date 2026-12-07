// показывает навигацию, счётчик корзины и переключатель темы.
import {useState} from 'react';
import {
  AppBar,
  Toolbar,
  Button,
  Badge,
  Typography,
  Box,
  IconButton,
  SvgIcon,
} from '@mui/material';
import {NavLink} from 'react-router-dom';

export default function Header({count, mode, onTheme}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const themeLabel = mode === 'light' ? 'Тёмная тема' : 'Светлая тема';

  // на узких экранах раскрываем навигацию по кнопке меню.
  return (
    <AppBar position="static">
      <Toolbar
        sx={{
          display: {xs: 'grid', md: 'flex'},
          gridTemplateColumns: 'minmax(0, 1fr) auto',
          gap: 1,
          py: 1,
          '& .MuiButton-root': {fontSize: '1rem'},
        }}
      >
        <Typography variant="h6" sx={{mr: {md: 2}}}>
          Home Shop
        </Typography>
        <IconButton
          color="inherit"
          aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={menuOpen}
          aria-controls="shop-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          sx={{display: {xs: 'inline-flex', md: 'none'}, width: 44, height: 44}}
        >
          <SvgIcon>
            <path
              d={menuOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 6h16M4 12h16M4 18h16'}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </SvgIcon>
        </IconButton>
        <Box
          component="nav"
          id="shop-navigation"
          aria-label="Основная навигация"
          sx={{
            display: {xs: menuOpen ? 'flex' : 'none', md: 'flex'},
            flexDirection: {xs: 'column', md: 'row'},
            alignItems: {xs: 'stretch', md: 'center'},
            gridColumn: '1 / -1',
            gap: 0.5,
            flexGrow: 1,
            '& .MuiButton-root': {minHeight: 44, justifyContent: 'flex-start'},
          }}
        >
          {[
            ['/', 'Главная'],
            ['/catalog', 'Каталог'],
            ['/favorites', 'Избранное'],
            ['/order', 'Заявка'],
          ].map(([to, label]) => (
            <Button
              key={to}
              color="inherit"
              component={NavLink}
              to={to}
              end={to === '/'}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </Button>
          ))}
          <Button
            color="inherit"
            component={NavLink}
            to="/cart"
            onClick={() => setMenuOpen(false)}
          >
            <Badge badgeContent={count} color="secondary" sx={{pr: 2}}>
              Корзина
            </Badge>
          </Button>
          <Button
            color="inherit"
            onClick={onTheme}
            sx={{ml: {md: 'auto'}, whiteSpace: 'nowrap'}}
          >
            {themeLabel}
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
