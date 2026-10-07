import { getFinalPrice, type ProductColor, type ProductSize } from "@/libs/product.utils"
import { ColorSelector } from "@/shop/components/productPageComponents/ColorSelector"
import { ProductGallery } from "@/shop/components/productPageComponents/ProductGallery"
import { ProductPrice } from "@/shop/components/productPageComponents/ProductPrice"
import { SizeSelector } from "@/shop/components/productPageComponents/SizeSelector"
import { Heart } from "lucide-react"
import { useState } from "react"

import abrigoNegro from '@/assets/products/abrigo-negro.png';
import abrigoCrudo from '@/assets/products/abrigo-crudo.png';
import abrigoGris from '@/assets/products/abrigo-gris.png';
import { useProduct } from "@/shop/hooks/useProduct"
import { products } from '../../../mocks/products.data';




export type Product = {
  id: string
  name: string
  category: string
  reference: string
  price: number
  discountPercent?: number
  lowStockThreshold: number
  sizes: ProductSize[]
  colors: ProductColor[]
  description: string
  details: string[]
}

export const product: Product = {
  id: 'abrigo-oversize-lana',
  name: 'Abrigo oversize de lana',
  category: 'Abrigos',
  reference: 'REF. 4021/118',
  price: 189.95,
  discountPercent: 30,
  lowStockThreshold: 5,
  sizes: [
    { label: 'XS', stock: 0 },
    { label: 'S', stock: 3 },
    { label: 'M', stock: 12 },
    { label: 'L', stock: 2 },
    { label: 'XL', stock: 8 },
  ],
  colors: [
    { name: 'Negro', hex: '#0a0a0a', image: `${abrigoNegro}` },
    { name: 'Crudo', hex: '#ece7dc', image: `${abrigoCrudo}` },
    { name: 'Gris marengo', hex: '#4b4b4d', image: `${abrigoGris}` },
  ],
  description:
    'Abrigo de corte oversize confeccionado en mezcla de lana. Cuello solapa, cierre cruzado con botones y bolsillos de vivo en delantero. Un básico atemporal de líneas limpias pensado para acompañarte toda la temporada.',
  details: [
    '70% lana, 30% poliamida',
    'Forro 100% viscosa',
    'Largo midi',
    'Limpieza en seco',
  ],
}


export const ProductPage = () => {
  const { data } = useProduct();

  console.log(data);
  const [selectedColor, setSelectedColor] = useState(product.colors[0].name)
  const [selectedSize, setSelectedSize] = useState<string | null>(null)

  const color = product.colors.find((c) => c.name === selectedColor) ?? product.colors[0]
  const size = product.sizes.find((s) => s.label === selectedSize)
  const finalPrice = getFinalPrice(product)

  const totalStock = product.sizes.reduce((sum, s) => sum + s.stock, 0)
  const lowStockMessage = size
    ? size.stock <= product.lowStockThreshold
      ? `Últimas ${size.stock} ${size.stock === 1 ? 'unidad' : 'unidades'} en talla ${size.label}`
      : null
    : product.sizes.some((s) => s.stock > 0 && s.stock <= product.lowStockThreshold)
      ? 'Pocas unidades en algunas tallas'
      : null

  return (
    <section className="flex-1 flex w-full items-center justify-center">
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-16 place-items-center p-5 w-[70%]">
        <ProductGallery
          image={color.image}
          alt={`${product.name} en color ${color.name}`}
          discountPercent={product.discountPercent}
        />
        
        <div className="flex flex-col gap-8 lg:sticky lg:top-12 lg:self-start lg:py-4">
          <header className="flex flex-col gap-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-2">
                <p className="text-xs uppercase tracking-widest text-neutral-500">
                  {product.category}
                </p>
                <h1 className="text-balance text-2xl font-medium uppercase tracking-wide text-black md:text-3xl">
                  {product.name}
                </h1>
              </div>
              <button
                type="button"
                aria-label="Añadir a favoritos"
                className="mt-6 shrink-0 text-black transition hover:text-purple-600"
              >
                <Heart className="size-5" strokeWidth={1.5} />
              </button>
            </div>

            <ProductPrice
              price={product.price}
              finalPrice={finalPrice}
              discountPercent={product.discountPercent}
            />

            {lowStockMessage ? (
              <p className="flex items-center gap-2 text-sm text-purple-600" role="status">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-purple-600" />
                {lowStockMessage}
              </p>
            ) : null}
          </header>

          <div className="h-px bg-neutral-200" />

          <ColorSelector
            colors={product.colors}
            selected={selectedColor}
            onSelect={setSelectedColor}
          />

          <SizeSelector
            sizes={product.sizes}
            selected={selectedSize}
            lowStockThreshold={product.lowStockThreshold}
            onSelect={setSelectedSize}
          />

          <button
            type="button"
            disabled={!selectedSize || totalStock === 0}
            className="h-12 w-full bg-black text-sm uppercase tracking-widest text-white transition hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-neutral-200 disabled:text-neutral-500"
          >
            {totalStock === 0 ? 'Agotado' : selectedSize ? 'Añadir a la cesta' : 'Selecciona una talla'}
          </button>

          <div className="h-px bg-neutral-200" />

          <section aria-labelledby="descripcion" className="flex flex-col gap-4">
            <h2 id="descripcion" className="text-xs uppercase tracking-widest text-neutral-500">
              Descripción
            </h2>
            <p className="text-pretty text-sm leading-relaxed text-neutral-800">
              {product.description}
            </p>
            <ul className="flex flex-col gap-1.5 text-sm text-neutral-600">
              {product.details.map((detail) => (
                <li key={detail} className="flex gap-2">
                  <span aria-hidden="true">—</span>
                  {detail}
                </li>
              ))}
            </ul>
            <p className="text-xs text-neutral-400">{product.reference}</p>
          </section>
        </div>
      </div>
    </section>
  )
  /* return (
    <div className="flex-1">
      ProductPage
    </div>
  ) */
}
