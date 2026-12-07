// выводит список карточек или сообщение о пустом списке.
import ProductCard from './ProductCard.jsx';
import {Alert} from '@mui/material';
export default function ProductList({products, favorites, ...actions}) {
  // показываем сообщение, когда список пуст
  if (!products.length) return <Alert severity="info">Товары не найдены.</Alert>;
  // создаём карточку для каждого товара
  return (
    <div className="products-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          favorite={favorites.includes(product.id)}
          {...actions}
        />
      ))}
    </div>
  );
}
