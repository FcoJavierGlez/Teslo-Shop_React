import type { ProductColor } from '@/libs/product.utils'
import { cn } from 'cn'

type ColorSelectorProps = {
  colors: ProductColor[]
  selected: string
  onSelect: (name: string) => void
}

export function ColorSelector({ colors, selected, onSelect }: ColorSelectorProps) {
  return (
    <fieldset>
      <legend className="mb-3 flex gap-2 text-xs uppercase tracking-widest">
        <span className="text-neutral-500">Color</span>
        <span className="text-black">{selected}</span>
      </legend>
      <div className="flex gap-3">
        {colors.map((color) => {
          const isSelected = color.name === selected
          return (
            <button
              key={color.name}
              type="button"
              onClick={() => onSelect(color.name)}
              aria-pressed={isSelected}
              aria-label={color.name}
              title={color.name}
              className={cn(
                'size-8 rounded-full p-0.5 ring-1 ring-offset-2 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600',
                isSelected ? 'ring-black' : 'ring-transparent hover:ring-neutral-300',
              )}
            >
              <span
                className="block size-full rounded-full border border-black/10"
                style={{ backgroundColor: color.hex }}
              />
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}