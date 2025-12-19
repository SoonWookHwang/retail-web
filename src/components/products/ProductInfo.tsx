import type { ProductDetailDto } from '@/types/product'
import { Button } from '@/components/ui/button'

interface Props {
    product: ProductDetailDto
}

export function ProductInfo({ product }: Props) {
    return (
        <section className="space-y-4">
            <div className="text-sm text-muted-foreground">
                {product.brandName} · {product.categoryName}
            </div>

            <h1 className="text-2xl font-semibold">{product.name}</h1>

            <div className="text-3xl font-bold">
                {product.price.toLocaleString()}원
            </div>

            <p className="text-muted-foreground">{product.description}</p>

            <div className="flex items-center gap-4">
                <Button disabled={product.stockQuantity === 0}>
                    장바구니 담기
                </Button>

                <Button variant="outline">
                    {product.liked ? '♥ 좋아요' : '♡ 좋아요'}
                </Button>
            </div>
        </section>
    )
}
