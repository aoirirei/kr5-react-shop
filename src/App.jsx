// хранит общее состояние магазина и связывает страницы с маршрутами.
import {useState} from 'react';
import {Routes, Route} from 'react-router-dom';
import {ThemeProvider, CssBaseline, Container, Snackbar, Alert} from '@mui/material';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import HomePage from './pages/HomePage.jsx';
import CatalogPage from './pages/CatalogPage.jsx';
import ProductPage from './pages/ProductPage.jsx';
import OrderPage from './pages/OrderPage.jsx';
import CartPage from './pages/CartPage.jsx';
import FavoritesPage from './pages/FavoritesPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import useStoredState from './hooks/useStoredState.js';
import {addItem} from './utils/productUtils.js';
import {makeTheme} from './theme/muiTheme.js';
import './App.css';
export default function App() {
  // корзина, избранное, тема и промокод сохраняются в браузере
  const [items, setItems] = useStoredState('forcats-cart', []),
    [favorites, setFavorites] = useStoredState('forcats-favorites', []),
    [mode, setMode] = useStoredState('forcats-theme', 'light'),
    [promo, setPromo] = useStoredState('forcats-promo', '');
  const [notice, setNotice] = useState('');
  // добавляем товар и показываем уведомление при первом добавлении
  function onAdd(p) {
    // пропускаем добавление, если товара нет в наличии
    if (!p.isAvailable) return;
    setItems((old) => addItem(old, p));
    if (!items.some((item) => item.id === p.id)) setNotice('Товар добавлен в корзину');
  }
  // если товар уже в избранном, убираем его из списка
  function onFavorite(id) {
    setFavorites((old) => (old.includes(id) ? old.filter((x) => x !== id) : [...old, id]));
  }
  // при уменьшении до нуля убираем товар из корзины
  function onDecrease(id) {
    setItems((old) =>
      old
        .map((item) => (item.id === id ? {...item, quantity: item.quantity - 1} : item))
        .filter((item) => item.quantity > 0),
    );
  }
  const props = {favorites, onFavorite, onAdd, onDecrease, items};
  // подключаем тему, навигацию и маршруты магазина
  return (
    <ThemeProvider theme={makeTheme(mode)}>
      <CssBaseline />
      <Header
        count={items.reduce((sum, p) => sum + p.quantity, 0)}
        mode={mode}
        onTheme={() => setMode((old) => (old === 'light' ? 'dark' : 'light'))}
      />
      <Container component="main" maxWidth="lg" sx={{py: 4, flexGrow: 1}}>
        <Routes>
          <Route path="/" element={<HomePage {...props} />} />
          <Route path="/catalog" element={<CatalogPage {...props} />} />
          <Route path="/catalog/:productId" element={<ProductPage {...props} />} />
          <Route path="/favorites" element={<FavoritesPage {...props} />} />
          <Route path="/order" element={<OrderPage />} />
          <Route
            path="/cart"
            element={
              <CartPage items={items} setItems={setItems} promo={promo} setPromo={setPromo} />
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Container>
      <Footer />
      <Snackbar open={Boolean(notice)} autoHideDuration={2200} onClose={() => setNotice('')}>
        <Alert severity="success" onClose={() => setNotice('')}>
          {notice}
        </Alert>
      </Snackbar>
    </ThemeProvider>
  );
}
