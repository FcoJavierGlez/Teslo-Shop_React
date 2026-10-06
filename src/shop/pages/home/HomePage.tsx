import { CustomPagination } from "@/components/custom/CustomPagination";
import { products } from "@/mocks/products.data";
import { CustomJumbotron } from "@/shop/components/CustomJumbotron";
import { ProductsGrid } from "@/shop/components/ProductsGrid";


export const HomePage = () => {
    
    return (
        <>
            <CustomJumbotron title="Teslo | Shop" />

            <ProductsGrid products={products} />

            <CustomPagination totalPages={3} />
        </>
    )
}
