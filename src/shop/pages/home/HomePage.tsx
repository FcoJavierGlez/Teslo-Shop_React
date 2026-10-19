import { CustomPagination } from "@/components/custom/CustomPagination";
import { CustomJumbotron } from "@/shop/components/CustomJumbotron";
import { ProductsGrid } from "@/shop/components/ProductsGrid";
import { useProducts } from "@/shop/hooks/useProducts";


export const HomePage = () => {

    const { data } = useProducts();

    scrollTo(0,0);
    
    return (
        <>
            <CustomJumbotron title="Teslo | Shop" />

            <ProductsGrid products={data?.products || []} />

            <CustomPagination totalPages={data?.pages || 0} />
        </>
    )
}
