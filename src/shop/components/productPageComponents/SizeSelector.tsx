import { useState } from 'react';
import { cn } from 'cn';

import type { Size } from '@/interfaces/product.interface';

interface Props {
  sizes: Size[];
}

const SIZES: Size[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export function SizeSelector( { sizes }: Props ) {

  const [selected, setSelected] = useState<Size[]>([]);

  const handleSelected = (size: Size) => {
    if (selected.includes( size )) {
      setSelected( prev => prev.filter( e => e != size ) );
      return;
    }
    setSelected( prev => [...prev, size] );
  }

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
        {
          SIZES.map( (size) => {
            const isSoldOut = !sizes.includes(size);
            const isSelected = selected.includes(size);
            return (
              <button
                key={size}
                type="button"
                disabled={ isSoldOut }
                onClick={() => handleSelected(size)}
                aria-pressed={ isSelected }
                aria-label={`Talla ${size}`}
                className={
                    cn(
                      'relative h-11 border text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 focus-visible:ring-offset-2',
                      isSelected
                        ? 'border-black bg-black text-white'
                        : 'border-neutral-200 bg-white text-black hover:border-black',
                      isSoldOut &&
                        'cursor-not-allowed border-neutral-100 text-neutral-300 line-through hover:border-neutral-100',
                  )
                }
              >
                {size}
              </button>
            )
          })
        }
      </div>
      <button
          type="button"
          disabled={selected.length == 0}
          className="my-6 h-12 w-full bg-black text-sm uppercase tracking-widest text-white transition hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-neutral-200 disabled:text-neutral-500"
        >
          {selected.length > 0 ? 'Añadir a la cesta' : 'Selecciona una talla'}
        </button>
    </fieldset>
  )
}
