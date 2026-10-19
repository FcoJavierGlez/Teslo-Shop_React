import { useProduct } from "@/shop/hooks/useProduct";
import { ProductGallery } from "@/shop/components/productPageComponents/ProductGallery";
import { ProductPrice } from "@/shop/components/productPageComponents/ProductPrice";
import { SizeSelector } from "@/shop/components/productPageComponents/SizeSelector";

import { Heart } from "lucide-react";


export const ProductPage = () => {
  const { data: product } = useProduct();
  
  scrollTo(0,0);

  return (
    <section className="flex-1 flex w-full items-center justify-center">

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-16 place-items-center p-5 w-[70%]">
        <ProductGallery
          images={product?.images || []}
          alt={`${product?.title}`}
          discountPercent={0}
        />
        
        <div className="flex flex-col gap-8 lg:sticky lg:top-12 lg:self-start lg:py-4">
          <header className="flex flex-col gap-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-2">
                <h1 className="text-balance text-2xl font-medium uppercase tracking-wide text-black md:text-3xl">
                  {product?.title}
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
              price={product?.price || 0}
              finalPrice={product?.price || 0}
              discountPercent={0}
            />
          </header>

          <div className="h-px bg-neutral-200" />

          <SizeSelector
            sizes={product?.sizes || []}
          />

          <div className="h-px bg-neutral-200" />

          <section aria-labelledby="descripcion" className="flex flex-col gap-4">
            <h2 id="descripcion" className="text-xs uppercase tracking-widest text-neutral-500">
              Descripción
            </h2>
            <p className="text-pretty text-sm leading-relaxed text-neutral-800">
              {product?.description}
            </p>
            <p className="text-xs text-neutral-400">{product?.slug}</p>
          </section>
        </div>
      </div>
    </section>
  )
}
