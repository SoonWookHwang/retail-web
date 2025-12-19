import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselPrevious,
    CarouselNext,
} from "@/components/ui/carousel"

interface Props {
    images: string[]
}

export function ProductGallery({ images }: Props) {
    return (
        <div className="space-y-4">
            <Carousel
                opts={{ align: "center", loop: images.length > 1 }}
                className="w-full"
            >
                <CarouselContent>
                    {images.map((src, idx) => (
                        <CarouselItem key={idx}>
                            <div className="overflow-hidden rounded-xl border bg-muted">
                                <img
                                    src={src}
                                    alt={`product-image-${idx}`}
                                    className="h-[420px] w-full object-cover"
                                />
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>

                {images.length > 1 && (
                    <>
                        <CarouselPrevious />
                        <CarouselNext />
                    </>
                )}
            </Carousel>
        </div>
    )
}
