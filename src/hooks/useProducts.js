import {useState, useEffect} from 'react';
import {getProducts, getProductById} from '../api/productsApi.js';
// загружает товары и хранит состояние запроса.
export default function useProducts(id) {
  const [state, setState] = useState({data: null, isLoading: true, error: ''});
  // при повторе запроса меняем ключ, чтобы эффект запустился ещё раз
  const [reloadKey, setReloadKey] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setState({data: null, isLoading: true, error: ''});
    const request =
      id === undefined
        ? getProducts(controller.signal)
        : getProductById(id, controller.signal);
    request
      .then((data) => {
        if (!controller.signal.aborted) setState({data, isLoading: false, error: ''});
      })
      .catch((error) => {
        if (!controller.signal.aborted && error.name !== 'AbortError')
          setState({data: null, isLoading: false, error: error.message});
      });
    // отменяем старый запрос при смене товара или уходе со страницы
    return () => controller.abort();
  }, [id, reloadKey]);
  // отдаём состояние запроса и функцию повтора
  return {...state, retry: () => setReloadKey((k) => k + 1)};
}
