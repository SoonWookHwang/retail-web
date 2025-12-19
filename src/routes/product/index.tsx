import { createFileRoute } from '@tanstack/react-router'
import ProductSlider from '@/components/products/ProductSlider'
import ProductCard from '@/components/products/ProductCard'
import { Link } from '@tanstack/react-router'

// @ts-expect-error - TanStack Router 타입 문제 우회
export const Route = createFileRoute('/product/')({
    component: RouteComponent,
})

// Mock 상품 데이터
const mockProducts = [
    {
        id: 1,
        title: "프리미엄 코튼 티셔츠",
        price: 25000,
        image: "/placeholder-product.png",
    },
    {
        id: 2,
        title: "가죽 스니커즈",
        price: 89000,
        image: "/placeholder-product.png",
    },
    {
        id: 3,
        title: "디자인러블 백팩",
        price: 45000,
        image: "/placeholder-product.png",
    },
    {
        id: 4,
        title: "스마트 워치",
        price: 120000,
        image: "/placeholder-product.png",
    },
    {
        id: 5,
        title: "캔버스 스니커즈",
        price: 35000,
        image: "/placeholder-product.png",
    },
    {
        id: 6,
        title: "실크 블라우스",
        price: 68000,
        image: "/placeholder-product.png",
    },
    {
        id: 7,
        title: "패션 가죽 지갑",
        price: 32000,
        image: "/placeholder-product.png",
    },
    {
        id: 8,
        title: "무선 이어폰",
        price: 150000,
        image: "/placeholder-product.png",
    }
]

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
                    <ProductSlider />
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
                        {mockProducts.map((product) => (
                            <Link
                                key={product.id}
                                to="/product/$productId"
                                params={{ productId: String(product.id) }}
                                className="block"
                            >
                                <ProductCard {...product} />
                            </Link>
                        ))}
                    </div>
                </section>


            </div>
        </div>
    );
}
