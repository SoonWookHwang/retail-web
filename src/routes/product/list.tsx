import ProductCard from '@/components/products/ProductCard'
import { createFileRoute, Link } from '@tanstack/react-router'
import type { ProductDetailDto } from '@/types/product'

export const Route = createFileRoute('/product/list')({
    loader: async () => {
        console.info('Fetching posts...')
        await new Promise((r) => setTimeout(r, 200))

        return Array.from({ length: 10 }).map((_, i) => ({
            id: i + 1,
            name: `Product ${i + 1}`,
            price: 10000 * (i + 1),
            imageUrls: ['https://via.placeholder.com/300'],
        }))
    },
    component: ProductList,
})

function ProductList() {
    const products = Route.useLoaderData() as ProductDetailDto[]

    return (
        <>
            <div className='bg-primary-foreground items-center px-6'>
                <div className="flex flex-wrap gap-4 p-4">
                    {products.map((p) => (
                        <div key={p.id} className="w-64">
                            <Link
                                to="/product/$productId"
                                params={{ productId: String(p.id) }}
                            >
                                <ProductCard product={p} />
                                <div className="mt-2">{p.name}</div>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}
