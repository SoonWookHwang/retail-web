import { createFileRoute } from '@tanstack/react-router'
import ProductSlider from '@/components/products/ProductSlider'
import ProductCard from '@/components/products/ProductCard'
import { Link } from '@tanstack/react-router'
import type { ProductDetailDto } from "@/types/product";
export const Route = createFileRoute('/product/')({
    component: RouteComponent,
})

// Mock 상품 데이터
const mockProducts: ProductDetailDto[] = [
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

function RouteComponent() {
    return (
        <div className="min-h-screen bg-background">
            {/* 메인 배너 */}
            {/* bg-linear-to-r from-background to-foreground  */}
            {/* <div className="relative w-full h-64 md:h-80 lg:h-96 bg-background flex items-center justify-center text-white">
                <div className="text-center">
                    <h1 className="text-3xl text-foreground md:text-5xl font-bold mb-4">신상품 출시</h1>
                    <p className="text-lg text-foreground md:text-xl mb-6">최신 트렌드 아이템을 만나보세요</p>
                    <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                        쇼핑하기
                    </button>
                </div>
            </div> */}

            <div className="container mx-auto px-4 py-8 space-y-12">
                {/* 카테고리 바로가기 */}
                <section>
                    <h2 className="text-2xl font-bold text-foreground mb-6">카테고리</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {[
                            { name: "의류", icon: "👕" },
                            { name: "신발", icon: "👟" },
                            { name: "가방", icon: "👜" },
                            { name: "전자제품", icon: "📱" },
                            { name: "액세서리", icon: "💍" },
                            { name: "스포츠", icon: "⚽" }
                        ].map((category, index) => (
                            <Link
                                key={index}
                                to="/product/list"
                                className="flex flex-col items-center p-6 bg-card rounded-lg hover:bg-accent transition-colors text-center"
                            >
                                <span className="text-3xl mb-2">{category.icon}</span>
                                <span className="font-medium text-card-foreground">{category.name}</span>
                            </Link>
                        ))}
                    </div>
                </section>
                {/* 추천 상품 슬라이더 */}
                <section>
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-bold text-foreground">추천 상품</h2>
                        <Link
                            to="/product/list"
                            className="text-blue-600 hover:text-blue-800 font-medium"
                        >
                            더보기 →
                        </Link>
                    </div>
                    <ProductSlider products={mockProducts} />
                </section>

                {/* 전체 상품 목록 */}
                <section>
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-bold text-foreground">전체 상품</h2>
                        <div className="flex gap-4">
                            <select className="px-3 py-2 border rounded-lg text-sm">
                                <option>전체 카테고리</option>
                                <option>의류</option>
                                <option>신발</option>
                                <option>가방</option>
                                <option>전자제품</option>
                            </select>
                            <select className="px-3 py-2 border rounded-lg text-sm">
                                <option>최신순</option>
                                <option>가격 낮은순</option>
                                <option>가격 높은순</option>
                                <option>인기순</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {mockProducts.map((p) => (
                            <Link
                                key={p.id}
                                to="/product/$productId"
                                params={{ productId: String(p.id) }}
                                className="block"
                            >
                                <ProductCard product={p} />
                            </Link>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}
