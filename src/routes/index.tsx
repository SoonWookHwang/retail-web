import { createFileRoute } from '@tanstack/react-router'
import {
  Carousel,
  CarouselContent,
  CarouselItem
} from '@/components/ui/carousel'
import Autoplay from "embla-carousel-autoplay"
import ProductSlider from '@/components/products/ProductSlider'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  return (
    <>
      <Carousel opts={{ align: "start", loop: true, }} plugins={[Autoplay({ delay: 3500 })]}>
        <CarouselContent>
          {Array.from({ length: 2 }).map((_, index) => (
            <CarouselItem key={index}>
              <img className="w-full md:h-96 h-64 object-cover" src={`/banner${index + 1}.png`}></img>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel >
      <div className='mt-0.5 p-8'>
        <div className='ml-4 mb-4'>
          <span className='font-sans font-extrabold text-xl text-primary'>인기상품</span>
          <div> <p className=''>구매이력을 분석해 추천해드리는 상품입니다.</p></div>
        </div>
        <ProductSlider></ProductSlider>
      </div>
    </>
  )
}
