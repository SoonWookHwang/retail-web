import { createFileRoute } from '@tanstack/react-router'
import {
  Carousel,
  CarouselContent,
  CarouselItem
} from '@/components/ui/carousel'
import Autoplay from "embla-carousel-autoplay"
import ProductSlider from '@/components/products/ProductSlider'
import type { ProductDetailDto } from "@/types/product";
export const Route = createFileRoute('/')({
  component: App,
})

export const products: ProductDetailDto[] = [
  {
    id: 1,
    name: "Elegant Purple Bag",
    price: 49000,
    description:
      "은은한 퍼플 컬러가 돋보이는 데일리 백입니다. 가벼운 외출부터 포멀한 자리까지 활용하기 좋습니다.",
    brandName: "Maison Pebble",
    categoryName: "가방",
    stockQuantity: 18,
    imageUrls: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIbaqK6W6LeM5pj7Av2I0FNOQj-Y1R0xNBJA&s",
    ],
    reviewComments: [
      "색감이 정말 고급스러워요.",
      "가볍고 수납력이 좋아서 만족합니다.",
    ],
    liked: false,
  },
  {
    id: 2,
    name: "Luxury Jacket",
    price: 129000,
    description:
      "클래식한 실루엣의 프리미엄 재킷입니다. 간절기 아우터로 활용도가 높습니다.",
    brandName: "Atelier Noir",
    categoryName: "아우터",
    stockQuantity: 9,
    imageUrls: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIbaqK6W6LeM5pj7Av2I0FNOQj-Y1R0xNBJA&s",
    ],
    reviewComments: [
      "핏이 정말 예쁘고 마감이 좋아요.",
      "가격 대비 퀄리티가 훌륭합니다.",
    ],
    liked: true,
  },
  {
    id: 3,
    name: "Soft Knitwear",
    price: 39000,
    description:
      "부드러운 촉감의 니트웨어로 단독 착용이나 레이어드에 모두 적합합니다.",
    brandName: "Calm Studio",
    categoryName: "니트",
    stockQuantity: 25,
    imageUrls: ["/products/p3.jpg"],
    reviewComments: [
      "피부에 닿는 느낌이 정말 좋아요.",
    ],
    liked: false,
  },
  {
    id: 4,
    name: "Basic Sneakers",
    price: 59000,
    description:
      "미니멀한 디자인의 스니커즈로 다양한 스타일에 매치하기 좋습니다.",
    brandName: "Urban Step",
    categoryName: "신발",
    stockQuantity: 30,
    imageUrls: ["/products/p4.jpg"],
    reviewComments: [
      "편해서 매일 신고 있어요.",
      "디자인이 깔끔해서 만족합니다.",
    ],
    liked: false,
  },
  {
    id: 5,
    name: "Luxury Jacket",
    price: 129000,
    description:
      "고급스러운 소재와 절제된 디자인이 특징인 재킷입니다.",
    brandName: "Atelier Noir",
    categoryName: "아우터",
    stockQuantity: 6,
    imageUrls: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIbaqK6W6LeM5pj7Av2I0FNOQj-Y1R0xNBJA&s",
    ],
    reviewComments: [
      "격식 있는 자리에도 잘 어울려요.",
    ],
    liked: true,
  },
  {
    id: 6,
    name: "Luxury Jacket",
    price: 129000,
    description:
      "슬림한 라인으로 체형을 깔끔하게 잡아주는 재킷입니다.",
    brandName: "Atelier Noir",
    categoryName: "아우터",
    stockQuantity: 4,
    imageUrls: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIbaqK6W6LeM5pj7Av2I0FNOQj-Y1R0xNBJA&s",
    ],
    reviewComments: [],
    liked: false,
  },
  {
    id: 7,
    name: "Luxury Jacket",
    price: 129000,
    description:
      "가을·겨울 시즌에 어울리는 차분한 톤의 프리미엄 재킷입니다.",
    brandName: "Atelier Noir",
    categoryName: "아우터",
    stockQuantity: 2,
    imageUrls: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIbaqK6W6LeM5pj7Av2I0FNOQj-Y1R0xNBJA&s",
    ],
    reviewComments: [
      "재고가 적어서 바로 구매했어요.",
    ],
    liked: false,
  },
  {
    id: 8,
    name: "Luxury Jacket",
    price: 129000,
    description:
      "타임리스 디자인으로 매 시즌 활용 가능한 재킷입니다.",
    brandName: "Atelier Noir",
    categoryName: "아우터",
    stockQuantity: 0,
    imageUrls: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIbaqK6W6LeM5pj7Av2I0FNOQj-Y1R0xNBJA&s",
    ],
    reviewComments: [],
    liked: false,
  },
];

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
        <ProductSlider products={products}></ProductSlider>
      </div>
    </>
  )
}
