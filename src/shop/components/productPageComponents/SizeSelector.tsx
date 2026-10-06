import type { ProductSize } from '@/libs/product.utils'
import { cn } from 'cn'

type SizeSelectorProps = {
  sizes: ProductSize[]
  selected: string | null
  lowStockThreshold: number
  onSelect: (label: string) => void
}

export function SizeSelector({ sizes, selected, lowStockThreshold, onSelect }: SizeSelectorProps) {
  return (
    <fieldset>
      <div className="mb-3 flex items-center justify-between">
        <legend className="text-xs uppercase tracking-widest text-neutral-500">Talla</legend>
        <button
          type="button"
          className="text-xs text-black underline underline-offset-4 hover:text-purple-600"
        >
          Guía de tallas
        </button>
      </div>
      <div className="grid grid-cols-5 gap-2">
        {sizes.map((size) => {
          const isSoldOut = size.stock === 0
          const isLow = !isSoldOut && size.stock <= lowStockThreshold
          const isSelected = size.label === selected
          return (
            <button
              key={size.label}
              type="button"
              disabled={isSoldOut}
              onClick={() => onSelect(size.label)}
              aria-pressed={isSelected}
              aria-label={`Talla ${size.label}${isSoldOut ? ', agotada' : isLow ? ', pocas unidades' : ''}`}
              className={cn(
                'relative h-11 border text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 focus-visible:ring-offset-2',
                isSelected
                  ? 'border-black bg-black text-white'
                  : 'border-neutral-200 bg-white text-black hover:border-black',
                isSoldOut &&
                  'cursor-not-allowed border-neutral-100 text-neutral-300 line-through hover:border-neutral-100',
              )}
            >
              {size.label}
              {isLow ? (
                <span
                  aria-hidden="true"
                  className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-purple-600"
                />
              ) : null}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}
