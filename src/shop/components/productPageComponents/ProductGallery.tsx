import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"
import { useEffect, useState } from "react";

type ProductGalleryProps = {
  images: string[];
  alt: string;
  discountPercent?: number;
}

export function ProductGallery({ images, alt, discountPercent }: ProductGalleryProps) {
    const [api, setApi] = useState<CarouselApi>();
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        if (!api) {
            return
        }
        setCurrent(api.selectedScrollSnap() + 1)
        api.on("select", () => {
            setCurrent(api.selectedScrollSnap() + 1)
        })
    }, [api]);

    return (
        <div className="relative w-full object-contain overflow-hidden mt-5">
            <div className="flex flex-col h-full items-center justify-center">
                <Carousel setApi={setApi} className="w-[85%]">
                    <>
                        {
                            discountPercent ? (
                                <span className="absolute left-4 top-4 bg-purple-600 px-2.5 py-1 text-xs font-medium tracking-wide text-white z-99">
                                -{discountPercent}%
                                </span>
                            ) : null
                        }
                    </>
                    <CarouselContent>
                        {
                            images && images.map( (image, index) => (
                                <CarouselItem key={index}>
                                    <Card className="m-px p-0 bg-gray-50">
                                        <CardContent className="flex p-0"> {/* aspect-square */}
                                            <img
                                                src={image || '/placeholder.svg'}
                                                alt={alt}
                                                sizes="(min-width: 1024px) 50vw, 100vw"
                                                className="object-cover animate-in fade-in duration-500 rounded-xl"
                                            />
                                        </CardContent>
                                    </Card>
                                </CarouselItem>
                            ))
                        }
                        {
                            !images && (
                                <img
                                    src={'/placeholder.svg'}
                                    alt={alt}
                                    sizes="(min-width: 1024px) 50vw, 100vw"
                                    className="object-cover animate-in fade-in duration-500 rounded-xl"
                                />
                            )
                        }
                    </CarouselContent>
                    <CarouselPrevious className="left-0 border-0 bg-transparent h-full w-10 md:w-22 hover:bg-transparent hover:text-purple-600 previousNextSlideCarousel"/>
                    <CarouselNext className="right-0 border-0 bg-transparent h-full w-10 md:w-22 hover:bg-transparent hover:text-purple-600 previousNextSlideCarousel"/>
                </Carousel>
                <div className="py-2 text-center text-sm text-muted-foreground">
                    Imagen {current} de {images.length || 1}
                </div>
            </div>
        </div>
    )
}
