import { tesloApi } from "@/api/tesloApi";
import type { Product } from "@/interfaces/product.interface";

export const getProductActions = async (search: string): Promise<Product> => {;
    const term = search.trim().replaceAll("-"," ");
    
    const { data } = await tesloApi.get<Product>(`/products/${term}`);
    
    return {
        ...data,
        images: data.images.map( img => {
            if (img.includes('http')) return img;
            return `${import.meta.env.VITE_API_URL}/files/product/${img}`;
        } )
    };
}