import { Navigate, useNavigate, useParams } from 'react-router';
import { useProduct } from '@/admin/hooks/useProduct';
import { CustomLoading } from '@/components/custom/CustomLoading';
import { ProductForm } from './ui/ProductForm';
import type { User } from '@/interfaces/user.interface';
import type { Product } from '@/interfaces/product.interface';
import { toast } from 'sonner';

export const AdminProductPage = () => {
    const { id }   = useParams();
    const navigate = useNavigate();
    
    const newProduct: Product = {
            id: "new",
            title: "",
            price: 0,
            description: "",
            slug: "",
            stock: 0,
            sizes: [],
            gender: "kid",
            tags: [],
            images: [],
            user: {} as User
        }

    const { data, isLoading, isError, mutation } = useProduct( id ?? '' ); 

    /* let product: Product;

    if (id == 'new')
        product = newProduct;
    else {
        product = data ?? newProduct;
    } */

    if (isLoading) {
        return <CustomLoading />
    }

    if (isError) {
        return <Navigate to='/admin/products' />
    }

    const handleSubmit = async (productLike: Partial<Product>) => {
        await mutation.mutateAsync(productLike, {
            onSuccess: ( (data) => {
                toast.success('Producto actualizado correctamente', {
                    position: 'top-right'
                });
                navigate(`/admin/product/${data.id}`);
            }),
            onError: (error) => {
                toast.error('Error al actualizar el producto', {
                    position: 'top-right'
                })
            }
        });
    }
    

    


    const productTitle = id === 'new' ? 'Nuevo producto' : 'Editar producto';
    const productSubtitle =
        id === 'new'
        ? 'Aquí puedes crear un nuevo producto.'
        : 'Aquí puedes editar el producto.';

        return <ProductForm 
                    title={productTitle} 
                    subTitle={productSubtitle} 
                    product={data ?? newProduct} 
                    onSubmit={handleSubmit}
                    isPending={mutation.isPending}
                />
};