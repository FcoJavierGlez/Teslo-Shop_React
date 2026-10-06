// import { formatPrice } from '@/lib/products'

import { formatPrice } from "@/libs/product.utils"

type ProductPriceProps = {
  price: number
  finalPrice: number
  discountPercent?: number
}

export function ProductPrice({ price, finalPrice, discountPercent }: ProductPriceProps) {
  if (!discountPercent) {
    return <p className="text-xl text-black">{formatPrice(price)}</p>
  }

  return (
    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
      <p className="text-xl font-medium text-black">
        <span className="sr-only">Precio actual: </span>
        {formatPrice(finalPrice)}
      </p>
      <p className="text-sm text-neutral-500 line-through">
        <span className="sr-only">Precio original: </span>
        {formatPrice(price)}
      </p>
      <p className="text-sm font-medium text-purple-600">
        -{discountPercent}%
        <span className="sr-only"> de descuento</span>
      </p>
    </div>
  )
}