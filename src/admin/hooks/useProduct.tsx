import type { Product } from "@/interfaces/product.interface";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getProductByIdAction } from "../actions/get-product-by-id";
import { createUpdateProductAction } from "../actions/create-update-product.action";


export const useProduct = (id: string) => {
    const queryClient = useQueryClient();
    
    const query = useQuery({
        queryKey: [ 'products', { id } ],
        queryFn: () => getProductByIdAction(id),
        retry: false,
        staleTime: 1000 * 60 * 5,
        enabled: !!id
    });

    const mutation = useMutation({
        mutationFn: createUpdateProductAction,
        onSuccess: (product: Product) => {
            //Invalidar caché
            queryClient.invalidateQueries( {queryKey: ['products']} );
            queryClient.invalidateQueries( {queryKey: ['product', { id: product.id }]} );

            //Actualizar query data
            queryClient.setQueryData( ['products', 'product', { id: product.id }], product );
        }
    });

    return {
        ...query,
        mutation
    }
}
