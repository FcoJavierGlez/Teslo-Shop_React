import type { Product } from "@/shop/pages/product/ProductPage"

export type ProductColor = {
  name: string
  hex: string
  image: string
}

export type ProductSize = {
  label: string
  stock: number
}

export const getFinalPrice = (product: Product) => {
  if (!product.discountPercent) return product.price
  return Math.round(product.price * (1 - product.discountPercent / 100) * 100) / 100
}

const priceFormatter = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
})

export const formatPrice = (value: number) => {
  return priceFormatter.format(value)
}