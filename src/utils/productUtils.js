export const categories = {
  food: 'Корм',
  accessories: 'Аксессуары',
  care: 'Уход',
  toys: 'Игрушки',
};
export const formatPrice = (value) =>
  new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0,
  }).format(value);
// фильтрует товары по названию и категории, затем сортирует.
export function getPreparedProducts(products, query, category, sort) {
  // оставляем товар, только если подходят и название, и категория
  const result = products.filter(
    (p) =>
      p.title.toLowerCase().includes(query.trim().toLowerCase()) &&
      (category === 'all' || p.category === category),
  );
  // сортируем новый массив, который вернул filter
  if (sort === 'price-asc') result.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') result.sort((a, b) => b.price - a.price);
  if (sort === 'title') result.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  // возвращаем список после фильтрации и сортировки
  return result;
}
// считает сумму корзины и скидку по промокоду.
export function cartTotal(items, promo = '') {
  const subtotal = items.reduce((sum, p) => sum + p.price * p.quantity, 0);
  const discount = promo.trim().toUpperCase() === 'HOME10' ? Math.round(subtotal * 0.1) : 0;
  // возвращаем сумму до скидки, скидку и итог
  return {subtotal, discount, total: subtotal - discount};
}
// добавляет товар или увеличивает его количество в корзине.
export function addItem(items, product) {
  // оставляем корзину прежней, если товар недоступен
  if (!product.isAvailable) return items;
  // увеличиваем количество существующего товара или добавляем новый
  return items.some((p) => p.id === product.id)
    ? items.map((p) => (p.id === product.id ? {...p, quantity: p.quantity + 1} : p))
    : [...items, {...product, quantity: 1}];
}
