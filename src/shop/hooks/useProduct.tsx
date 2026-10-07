import { useQuery } from '@tanstack/react-query'
import { useParams } from 'react-router'
import { getProductActions } from '../actions/get-product.action';

export const useProduct = () => {
  const { idSlug } = useParams();
  
  return useQuery({
    queryKey: [ 'products', { idSlug } ],
    queryFn: () => getProductActions(idSlug || ''),
    staleTime: 1000 * 60 * 5
  })
}
