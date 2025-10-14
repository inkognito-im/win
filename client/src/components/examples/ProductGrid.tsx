import ProductGrid from "../ProductGrid";
import type { Product } from "@shared/schema";

export default function ProductGridExample() {
  const mockProducts: Product[] = [
    {
      id: 1,
      name: "Смартфон Apple iPhone 15 Pro Max 256GB",
      description: "Флагманский смартфон с процессором A17 Pro",
      price: 89990,
      imageUrl: "https://images.unsplash.com/photo-1696446702798-a8bf05c1f53e?w=400&h=400&fit=crop",
      productUrl: "https://www.wildberries.ru/",
      rating: 4.9
    },
    {
      id: 2,
      name: "Наушники беспроводные Sony WH-1000XM5",
      description: "Премиум наушники с активным шумоподавлением",
      price: 32990,
      imageUrl: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&h=400&fit=crop",
      productUrl: "https://www.wildberries.ru/",
      rating: 4.8
    },
    {
      id: 3,
      name: "Ноутбук Apple MacBook Air M2 13.6",
      description: "Тонкий и мощный ноутбук на чипе M2",
      price: 119990,
      imageUrl: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop",
      productUrl: "https://www.wildberries.ru/",
      rating: 4.9
    },
    {
      id: 4,
      name: "Умные часы Apple Watch Series 9",
      description: "Продвинутые смарт-часы для здоровья и фитнеса",
      price: 45990,
      imageUrl: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=400&h=400&fit=crop",
      productUrl: "https://www.wildberries.ru/",
      rating: 4.7
    }
  ];

  return (
    <div className="p-8 bg-background">
      <ProductGrid products={mockProducts} />
    </div>
  );
}
