import { ExternalLink, Star } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Product } from "@shared/schema";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const handleOpenProduct = () => {
    window.open(product.productUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <Card className="overflow-hidden transition-all duration-200 hover:scale-[1.02] hover:shadow-lg" data-testid={`card-product-${product.id}`}>
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <Badge className="absolute top-3 right-3 backdrop-blur-sm bg-background/80 font-mono font-bold text-base px-3 py-1" data-testid={`text-price-${product.id}`}>
          {product.price.toLocaleString('ru-RU')} ₽
        </Badge>
        {product.rating && (
          <div className="absolute top-3 left-3 flex items-center gap-1 bg-background/80 backdrop-blur-sm px-2 py-1 rounded-md">
            <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
            <span className="text-xs font-semibold">{product.rating}</span>
          </div>
        )}
      </div>
      <CardContent className="p-4">
        <h3 className="font-medium text-lg line-clamp-2 mb-2" data-testid={`text-name-${product.id}`}>
          {product.name}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-3" data-testid={`text-description-${product.id}`}>
          {product.description}
        </p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button 
          onClick={handleOpenProduct} 
          className="w-full gap-2" 
          variant="default"
          data-testid={`button-open-${product.id}`}
        >
          Открыть на Wildberries
          <ExternalLink className="h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
