import { useQuery } from '@tanstack/react-query'
import { getProductsActions } from '../actions/get-products.action'
import { useParams, useSearchParams } from 'react-router'

export const useProducts = () => {
  const [ searchParams ] = useSearchParams();
  const { gender } = useParams();
  
  const LIMIT = Number(searchParams.get('limit')) || 9;
  const PAGE = Number(searchParams.get('page')) || 1;
  const OFFSET = (PAGE - 1) * LIMIT;
  const SIZES = searchParams.get('size') || '';
  const QUERY = searchParams.get('query') || undefined;
  const PRICE = searchParams.get('price') || 'any';

  let minPrice: number | undefined = undefined;
  let maxPrice: number | undefined = undefined;

  switch (PRICE) {
    case '0-50':
      minPrice = 0;
      maxPrice = 50;
      break;
    case '50-100':
      minPrice = 50;
      maxPrice = 100;
      break;
    case '100-200':
      minPrice = 100;
      maxPrice = 200;
      break;
    case '200+':
      minPrice = 200;
      maxPrice = undefined;
      break;
    default:
      minPrice = undefined;
      maxPrice = undefined;
      break;
  }
  
  return useQuery({
    queryKey: [ 'products', { OFFSET, LIMIT, gender, SIZES, minPrice, maxPrice, QUERY } ],
    queryFn: () => getProductsActions({
      limit: LIMIT,
      offset: isNaN(OFFSET) ? 0 : OFFSET,
      gender: gender,
      sizes: SIZES, 
      minPrice: minPrice,
      maxPrice: maxPrice,
      query: QUERY
    }),
    staleTime: 1000 * 60 * 5
  })
}
