import { tesloApi } from "@/api/tesloApi";
import type { Product } from "@/interfaces/product.interface";
import { sleep } from "@/libs/sleep";

const URL_BASE = import.meta.env.VITE_API_URL;

export interface FileUploadResponse {
    secureUrl: string;
    fileName: string;
}

export const createUpdateProductAction = async (productLike: Partial<Product> & { files?: File[] }): Promise<Product> => {
    await sleep(1500);

    const { id, user, images = [], files = [], ...rest } = productLike;

    const isCreating = id == 'new';

    rest.stock = Number( rest.stock ) || 0;
    rest.price = Number( rest.price ) || 0;

    if ( files.length > 0 ) {
        const newImageNames = await uploadFiles(files);
        images.push(...newImageNames.map( image => image.split('/').pop() || '' ) );
    }

    const { data } = await tesloApi<Product>({
        url: isCreating ? '/products' : `/products/${id}`,
        method: isCreating ? 'POST' : 'PATCH',
        data: {
            ...rest,
            images: images
        }
    });

    return {
        ...data,
        images: data.images.map( image => {
            if (image.includes('http')) return image;
            return `${URL_BASE}/files/product/${image}`;
        } )
    }
}

export const uploadFiles = async ( files: File[] ) => {
    const uploadPromises = files.map(async (file) => {
        const formData = new FormData();
        formData.append('file', file);

        const { data } = await tesloApi<FileUploadResponse>({
            url: '/files/product',
            method: 'POST',
            data: formData
        })

        return data.fileName;
    });

    const uploadedFileNames = await Promise.all(uploadPromises);

    return uploadedFileNames;
}