import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { ProductDetailDto } from '@/types/product';
interface ProductCardProps {
  product: ProductDetailDto;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="group bg-card border-border p-0 overflow-hidden transition-all duration-300 hover:shadow-sm hover:border-primary/20">
      <div className="w-full h-48 md:h-56 lg:h-64 overflow-hidden">
        <img
          src={product.imageUrls[0] || "/placeholder-product.png"}
          onError={(e) => (e.currentTarget.src = "/placeholder-product.png")}
          alt={product.name}
          className="w-full h-full object-cover transition-all duration-300 group-hover:brightness-95"
        />
      </div>

      <CardContent className="space-y-3 p-5">
        <h3 className="text-lg font-medium text-card-foreground leading-tight">
          {product.name}
        </h3>
        <p className="text-lg font-semibold text-foreground">
          {product.price.toLocaleString()}원
        </p>
        <Button
          variant="outline"
          className="w-full border-border hover:bg-accent hover:border-primary/30 text-sm font-medium"
          onClick={(e) => {
            e.preventDefault();
            location.href = `/product/${product.id}`
          }}
        >
          상세보기
        </Button>
      </CardContent>
    </Card>
  );
}
