import ProductCard from "../ProductCard";
import type { Product } from "@shared/schema";

export default function ProductCardExample() {
  const mockProduct: Product = {
    id: 1,
    name: "Смартфон Apple iPhone 15 Pro Max 256GB",
    description: "Флагманский смартфон с процессором A17 Pro, тройной камерой 48MP и титановым корпусом",
    price: 129990,
    imageUrl: "https://images.unsplash.com/photo-1696446702798-a8bf05c1f53e?w=400&h=400&fit=crop",
    productUrl: "https://www.wildberries.ru/",
    rating: 4.9
  };

  return (
    <div className="p-8 bg-background max-w-sm">
      <ProductCard product={mockProduct} />
    </div>
  );
}
