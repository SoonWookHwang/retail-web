import ProductNavBar from '@/components/products/ProductNavBar';
import { Outlet, createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute('/product')({
    component: ProductLayout,
});
function ProductLayout() {
    return (
        <div className='w-full min-h-165'>
            {/* 네비게이션 */}
            <ProductNavBar />
            <Outlet />
        </div>
    )
}
