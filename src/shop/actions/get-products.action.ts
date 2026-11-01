import { tesloApi } from "@/api/tesloApi";
import type { ProductsResponse } from "@/interfaces/products.response";

interface Options {
    limit?: number | string;
    offset?: number | string;
    gender?: string;
    sizes?: string;
    minPrice?: number;
    maxPrice?: number;
    query?: string | undefined;
}

export const getProductsActions = async (options: Options): Promise<ProductsResponse> => {
    const { limit, offset, gender, sizes, minPrice, maxPrice, query } = options;
    
    const { data } = await tesloApi.get<ProductsResponse>('/products', {
        params: { 
            limit, 
            offset, 
            gender, 
            sizes, 
            minPrice, 
            maxPrice,
            q: query
        }
    });
    
    return {
        ...data,
        products: data.products.map( p => ({
            ...p,
            images: p.images.map( img => {
                if (img.includes('http')) return img;
                return `${import.meta.env.VITE_API_URL}/files/product/${img}`;
            } )
        }))
    };
}