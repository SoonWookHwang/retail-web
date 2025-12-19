import ProductCard from '@/components/products/ProductCard'
import { createFileRoute, Link } from '@tanstack/react-router'

export type ProductDto = {
    productId: number
    title: string
    price: number
    image: string
}

export const Route = createFileRoute('/product/list')({
    loader: async () => {
        console.info('Fetching posts...')
        await new Promise((r) => setTimeout(r, 200))

        return Array.from({ length: 10 }).map((_, i) => ({
            productId: i + 1,
            title: `Product ${i + 1}`,
            price: 10000 * (i + 1),
            image: 'https://via.placeholder.com/300',
        }))
    },
    component: ProductList,
})

function ProductList() {
    const products = Route.useLoaderData() as ProductDto[]

    return (
        <>
            <div className='bg-primary-foreground items-center px-6'>
                <div className="flex flex-wrap gap-4 p-4">
                    {products.map((p) => (
                        <div key={p.productId} className="w-64">
                            <Link
                                to="/product/$productId"
                                params={{ productId: String(p.productId) }}
                            >
                                <ProductCard {...p} />
                                <div className="mt-2">{p.title}</div>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}
