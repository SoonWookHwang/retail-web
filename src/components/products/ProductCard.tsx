import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  title: string;
  price: number;
  image: string;
}

export default function ProductCard({ title, price, image }: ProductCardProps) {
  return (
    <Card className="group bg-card border-border p-0 overflow-hidden transition-all duration-300 hover:shadow-sm hover:border-primary/20">
      <div className="w-full h-48 md:h-56 lg:h-64 overflow-hidden">
        <img
          src={image || "/placeholder-product.png"}
          onError={(e) => (e.currentTarget.src = "/placeholder-product.png")}
          alt={title}
          className="w-full h-full object-cover transition-all duration-300 group-hover:brightness-95"
        />
      </div>

      <CardContent className="space-y-3 p-5">
        <h3 className="text-lg font-medium text-card-foreground leading-tight">
          {title}
        </h3>
        <p className="text-lg font-semibold text-foreground">
          {price.toLocaleString()}원
        </p>
        <Button
          variant="outline"
          className="w-full border-border hover:bg-accent hover:border-primary/30 text-sm font-medium"
        >
          상세보기
        </Button>
      </CardContent>
    </Card>
  );
}
