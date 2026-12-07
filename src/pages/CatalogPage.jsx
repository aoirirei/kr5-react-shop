// показывает каталог с поиском, фильтрами и пагинацией.
import {useState} from 'react';
import {Typography, Pagination, Stack} from '@mui/material';
import CatalogControls from '../components/CatalogControls.jsx';
import ProductList from '../components/ProductList.jsx';
import LoadState from '../components/LoadState.jsx';
import useProducts from '../hooks/useProducts.js';
import {getPreparedProducts} from '../utils/productUtils.js';
export default function CatalogPage(props) {
  // храним отдельно текст поиска, категорию, сортировку и номер страницы
  const [query, setQuery] = useState(''),
    [category, setCategory] = useState('all'),
    [sort, setSort] = useState('default'),
    [page, setPage] = useState(1);
  const state = useProducts();
  // пересчитываем список при изменении фильтров
  const products = getPreparedProducts(state.data || [], query, category, sort);
  // при изменении поиска, категории или сортировки открывает первую страницу.
  const change = (setter) => (value) => {
    setter(value);
    setPage(1);
  };
  // ограничиваем номер страницы по числу товаров, по шесть на страницу
  const current = Math.min(page, Math.max(1, Math.ceil(products.length / 6)));
  // показываем фильтры, товары текущей страницы и переключатель страниц
  return (
    <>
      <Typography variant="h4" component="h1">
        Каталог товаров
      </Typography>
      <CatalogControls
        query={query}
        setQuery={change(setQuery)}
        category={category}
        setCategory={change(setCategory)}
        sort={sort}
        setSort={change(setSort)}
      />
      {state.isLoading || state.error ? (
        <LoadState {...state} />
      ) : (
        <>
          <Typography sx={{mb: 2}}>Найдено товаров: {products.length}</Typography>
          <ProductList products={products.slice((current - 1) * 6, current * 6)} {...props} />
          {products.length > 6 && (
            <Stack alignItems="center" sx={{mt: 3}}>
              <Pagination
                count={Math.ceil(products.length / 6)}
                page={current}
                onChange={(_, v) => setPage(v)}
              />
            </Stack>
          )}
        </>
      )}
    </>
  );
}
