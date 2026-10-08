type ProductGalleryProps = {
  image: string;
  alt: string;
  discountPercent?: number;
}

export function ProductGallery({ image, alt, discountPercent }: ProductGalleryProps) {
  return (
    <div className="relative w-full object-contain overflow-hidden bg-neutral-100">
      <img
        key={image}
        src={image || '/placeholder.svg'}
        alt={alt}
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="object-cover animate-in fade-in duration-500"
      />
      {
        discountPercent ? (
            <span className="absolute left-4 top-4 bg-purple-600 px-2.5 py-1 text-xs font-medium tracking-wide text-white">
            -{discountPercent}%
            </span>
        ) : null
      }
    </div>
  )
}
