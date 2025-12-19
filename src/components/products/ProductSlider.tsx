import ProductCard from "@/components/products/ProductCard";
import { Carousel, CarouselContent, CarouselItem } from '../ui/carousel';


export default function ProductSlider() {
  const products = [
    {
      title: "Elegant Purple Bag",
      price: 49000,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIbaqK6W6LeM5pj7Av2I0FNOQj-Y1R0xNBJA&s",
    },
    {
      title: "Luxury Jacket",
      price: 129000,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIbaqK6W6LeM5pj7Av2I0FNOQj-Y1R0xNBJA&s",
    },
    {
      title: "Soft Knitwear",
      price: 39000,
      image: "/products/p3.jpg",
    },
    {
      title: "Basic Sneakers",
      price: 59000,
      image: "/products/p4.jpg",
    },
    {
      title: "Luxury Jacket",
      price: 129000,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIbaqK6W6LeM5pj7Av2I0FNOQj-Y1R0xNBJA&s",
    },
    {
      title: "Luxury Jacket",
      price: 129000,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIbaqK6W6LeM5pj7Av2I0FNOQj-Y1R0xNBJA&s",
    },
    {
      title: "Luxury Jacket",
      price: 129000,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIbaqK6W6LeM5pj7Av2I0FNOQj-Y1R0xNBJA&s",
    },
    {
      title: "Luxury Jacket",
      price: 129000,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIbaqK6W6LeM5pj7Av2I0FNOQj-Y1R0xNBJA&s",
    },
    {
      title: "Luxury Jacket",
      price: 129000,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIbaqK6W6LeM5pj7Av2I0FNOQj-Y1R0xNBJA&s",
    },
    {
      title: "Luxury Jacket",
      price: 129000,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIbaqK6W6LeM5pj7Av2I0FNOQj-Y1R0xNBJA&s",
    },
  ];

  return (
    <>
      <Carousel opts={{ align: "start", loop: true, }}>
        <CarouselContent className='p-4'>
          {products.map((p, i) => (
            <CarouselItem key={i} className="basis-1/2 md:basis-1/3 lg:basis-1/4">
              <ProductCard {...p}>
              </ProductCard>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel >
    </>
  );
}
{/* <Swiper
      modules={[Pagination]}
      pagination={{ clickable: true }}
      spaceBetween={24}
      slidesPerView={1.8}
      watchSlidesProgress={true}
      onInit={(swiper) => {
        updateVisible(swiper);
        requestAnimationFrame(() => updateVisible(swiper));
      } }
      onProgress={updateVisible}
      onSetTranslate={updateVisible}
      onSetTransition={updateVisible}
      onResize={updateVisible}
      breakpoints={{
        480: { slidesPerView: 1.8 },
        640: { slidesPerView: 2.2 },
        768: { slidesPerView: 3.2 },
        1024: { slidesPerView: 3.8 },
        1400: { slidesPerView: 4.4 },
      }}
      className="product-slider pb-12!"
    >
        {products.map((p, i) => (
          <SwiperSlide key={i} style={{ width: "260px" }} className="sm:w-60! md:w-[260px]!">
            <ProductCard {...p} />
          </SwiperSlide>
        ))}
      </Swiper></> */}