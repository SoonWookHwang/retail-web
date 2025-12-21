import ProductCard from "@/components/products/ProductCard";
import { Carousel, CarouselContent, CarouselItem } from '../ui/carousel';
import type { ProductDetailDto } from '@/types/product';

interface Props {
  products: ProductDetailDto[]
}

export default function ProductSlider({ products }: Props) {

  return (
    <>
      <Carousel opts={{ align: "start", loop: true, }}>
        <CarouselContent className='p-4'>
          {products.map((p, i) => (
            <CarouselItem key={i} className="basis-1/2 md:basis-1/3 lg:basis-1/4">
              <ProductCard product={p}>
              </ProductCard>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel >
    </>
  );
}