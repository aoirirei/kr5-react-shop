// загружает список товаров из JSON.
export async function getProducts(signal) {
  // vite подставляет базовый адрес, по которому доступны файлы из public
  const response = await fetch(`${import.meta.env.BASE_URL}products.json`, {signal});
  if (!response.ok) throw new Error(`Ошибка HTTP: ${response.status}`);
  const data = await response.json();
  if (!Array.isArray(data)) throw new Error('Некорректные данные каталога');
  // возвращаем проверенный массив товаров
  return data;
}
// ищет товар по ID в загруженном списке.
export async function getProductById(productId, signal) {
  const products = await getProducts(signal);
  // сравниваем id как число и возвращаем найденный товар
  return products.find((p) => p.id === Number(productId)) || null;
}
