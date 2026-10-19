import { AdminTitle } from "@/admin/components/AdminTitle";
import { CustomPagination } from "@/components/custom/CustomPagination";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PlusIcon } from "lucide-react";
import { Link } from "react-router";
import logo from "@/assets/placeholder.svg";

const invoices = [
  {
    invoice: "INV001",
    paymentStatus: "Paid",
    totalAmount: "$250.00",
    paymentMethod: "Credit Card",
  },
  {
    invoice: "INV002",
    paymentStatus: "Pending",
    totalAmount: "$150.00",
    paymentMethod: "PayPal",
  },
  {
    invoice: "INV003",
    paymentStatus: "Unpaid",
    totalAmount: "$350.00",
    paymentMethod: "Bank Transfer",
  },
  {
    invoice: "INV004",
    paymentStatus: "Paid",
    totalAmount: "$450.00",
    paymentMethod: "Credit Card",
  },
  {
    invoice: "INV005",
    paymentStatus: "Paid",
    totalAmount: "$550.00",
    paymentMethod: "PayPal",
  },
  {
    invoice: "INV006",
    paymentStatus: "Pending",
    totalAmount: "$200.00",
    paymentMethod: "Bank Transfer",
  },
  {
    invoice: "INV007",
    paymentStatus: "Unpaid",
    totalAmount: "$300.00",
    paymentMethod: "Credit Card",
  },
]

export const AdminProductsPage = () => {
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
                    <TableHead>ID</TableHead>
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
                    <TableRow key={1}>
                        <TableCell>1</TableCell>
                        <TableCell className="font-medium">
                            <img 
                                src={logo}
                                alt="Product"
                                className="w-20 h-20 object-cover rounded-md"
                            />
                        </TableCell>
                        <TableCell>Producto 1</TableCell>
                        <TableCell>250€</TableCell>
                        <TableCell>Categoría 1</TableCell>
                        <TableCell>100</TableCell>
                        <TableCell>XS,S,L</TableCell>
                        <TableCell className="text-right">
                            <Link to={`/admin/product/t-shirt-teslo`} className="underline underline-offset-2 text-blue-700">
                                Editar
                            </Link>
                        </TableCell>
                    </TableRow>
                </TableBody>
            </Table>

            <CustomPagination totalPages={3} />
        </div>
    )
}
