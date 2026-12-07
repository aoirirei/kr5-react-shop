// оставляет в списке только товары из избранного.
import {Typography} from '@mui/material';
import ProductList from '../components/ProductList.jsx';
import LoadState from '../components/LoadState.jsx';
import useProducts from '../hooks/useProducts.js';
export default function FavoritesPage(props) {
  const state = useProducts();
  // показываем товары, чьи id есть в избранном
  return (
    <>
      <Typography variant="h4" component="h1" sx={{mb: 2}}>
        Избранное
      </Typography>
      {state.isLoading || state.error ? (
        <LoadState {...state} />
      ) : (
        <ProductList
          products={state.data.filter((p) => props.favorites.includes(p.id))}
          {...props}
        />
      )}
    </>
  );
}
