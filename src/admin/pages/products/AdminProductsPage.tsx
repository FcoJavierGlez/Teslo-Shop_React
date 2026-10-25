import { AdminTitle } from "@/admin/components/AdminTitle";
import { CustomPagination } from "@/components/custom/CustomPagination";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PencilIcon, PlusIcon } from "lucide-react";
import { Link, useSearchParams } from "react-router";
// import logo from "@/assets/placeholder.svg";
import { useProducts } from "@/shop/hooks/useProducts";
import { useProduct } from "@/shop/hooks/useProduct";
import { currencyFormatter } from "@/libs/currency-formater";

const logo = "https://placehold.co/250x250";

export const AdminProductsPage = () => {

    const { data, isLoading } = useProducts();
    const [ searchParams ] = useSearchParams();
    const query = searchParams.get("query") ?? "";

    const { data: product, isLoading: isLoadingProduct } = useProduct();

    // const {} = useProduct();

    return (
        <div className="flex-1">
            <div className="flex justify-between items-center">
                <AdminTitle 
                    title="Productos" 
                    subtitle="Aquí puedes ver y administrar tus productos" 
                />

                <div className="flex justify-end mb-10 gap-4">
                    <Link to={'/admin/products/new'}>
                        <Button className="bg-green-600">
                            <PlusIcon /> Nuevo producto
                        </Button>
                    </Link>
                </div>
            </div>

            <Table className="bg-white p-10 shadow-xs border-gray-200 my-4">
                <TableHeader>
                <TableRow>
                    <TableHead>Imagen</TableHead>
                    <TableHead>Nombre</TableHead>
                    <TableHead>Precio</TableHead>
                    <TableHead>Categoría</TableHead>
                    <TableHead>Inventario</TableHead>
                    <TableHead>Tallas</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                    {
                        !isLoadingProduct && product && (
                            <TableRow key={product.id}>
                                    <TableCell className="font-medium">
                                        <img 
                                            src={ product.images?.at(0) || logo}
                                            alt="Product"
                                            className="w-20 h-20 object-cover rounded-md"
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <Link to={`/admin/product/${product.id}`} className="hover:text-purple-500 underline">
                                            { product.title }
                                        </Link>
                                    </TableCell>
                                    <TableCell>{ currencyFormatter(product.price) }</TableCell>
                                    <TableCell>{ product.tags }</TableCell>
                                    <TableCell 
                                        className={
                                            `${product.stock < 15 ? 'text-red-500' : 'text-black'}`
                                        }
                                    >
                                        { product.stock } stock
                                    </TableCell>
                                    <TableCell>{ product.sizes.join(", ") }</TableCell>
                                    <TableCell className="text-right">
                                        <Link to={`/admin/product/${product.id}`} className="underline underline-offset-2 text-blue-700">
                                            <PencilIcon className="w-4 h-4 text-blue-600"/>
                                        </Link>
                                    </TableCell>
                                </TableRow>
                        )
                    }
                    {
                        !isLoading && !product && data?.products.map( product => (
                                <TableRow key={product.id}>
                                    <TableCell className="font-medium">
                                        <img 
                                            src={ product.images?.at(0) || logo}
                                            alt="Product"
                                            className="w-20 h-20 object-cover rounded-md"
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <Link to={`/admin/product/${product.id}`} className="hover:text-purple-500 underline">
                                            { product.title }
                                        </Link>
                                    </TableCell>
                                    <TableCell>{ currencyFormatter(product.price) }</TableCell>
                                    <TableCell>{ product.tags }</TableCell>
                                    <TableCell 
                                        className={
                                            `${product.stock < 15 ? 'text-red-500' : 'text-black'}`
                                        }
                                    >
                                        { product.stock } stock
                                    </TableCell>
                                    <TableCell>{ product.sizes.join(", ") }</TableCell>
                                    <TableCell className="text-right">
                                        <Link to={`/admin/product/${product.id}`} className="underline underline-offset-2 text-blue-700">
                                            <PencilIcon className="w-4 h-4 text-blue-600"/>
                                        </Link>
                                    </TableCell>
                                </TableRow>
                            )
                        )
                    }
                </TableBody>
            </Table>

            <CustomPagination totalPages={data?.pages || 0} />
        </div>
    )
}
