import { createFileRoute } from '@tanstack/react-router'
import type { ProductDetailDto } from '@/types/product'
import { ProductGallery } from '@/components/products/ProductGallery';
import { ProductInfo } from '@/components/products/ProductInfo';
import { ProductReviews } from '@/components/products/ProductReviews';

async function fetchProductById(
    productId: string,
): Promise<ProductDetailDto> {
    try {
        const res = await fetch(`http://localhost:8080/api/products/${productId}`)

        if (!res.ok) {
            throw new Error('Fetch failed')
        }

        return await res.json()
    } catch {
        return {
            id: Number(productId),
            name: 'MacBook Pro 14형 M2 Pro',
            price: 2690000,
            description:
                'Apple M2 Pro 칩을 탑재한 MacBook Pro 14형 모델입니다. ' +
                '강력한 성능과 긴 배터리 수명으로 개발, 디자인, 영상 편집 등 ' +
                '전문적인 작업에 최적화된 노트북입니다.',
            brandName: 'Apple',
            categoryName: '노트북',
            stockQuantity: 12,
            imageUrls: [
                'https://image.zdnet.co.kr/2020/02/25/jh7253_p8NqEoxVA8c2Y.jpg',
                'https://d21x3meyyr2jva.cloudfront.net/image_temp/1667192556000_%EB%85%B8%ED%8A%B8%EB%B6%81_%EB%A7%A5%EB%B6%81.png',
            ],
            reviewComments: [
                '성능이 정말 빠르고 발열도 거의 없어요.',
                '개발용으로 구매했는데 만족도가 매우 높습니다.',
                '화면 밝기와 색감이 확실히 다르네요.',
            ],
            liked: false,
        }
    }
}

export const Route = createFileRoute('/product/$productId')({
    loader: async ({ params: { productId } }) => {
        const product = await fetchProductById(productId)
        return { product }
    },
    component: ProductDetailPage,
})

function ProductDetailPage() {
    const { product } = Route.useLoaderData()

    return (
        <div className="mx-auto max-w-5xl p-6 space-y-8">
            <ProductGallery images={product.imageUrls} />
            <ProductInfo product={product} />
            <ProductReviews reviews={product.reviewComments} />
        </div>
    )
}