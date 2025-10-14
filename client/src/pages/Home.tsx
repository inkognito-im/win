import { useState } from "react";
import SearchBar from "@/components/SearchBar";
import ProductGrid from "@/components/ProductGrid";
import EmptyState from "@/components/EmptyState";
import type { Product } from "@shared/schema";

// TODO: Remove mock functionality - replace with real API calls
const mockProducts: Product[] = [
  {
    id: 1,
    name: "Смартфон Apple iPhone 15 Pro 128GB",
    description: "Флагманский смартфон с процессором A17 Pro, тройной камерой 48MP и титановым корпусом. Поддержка 5G и быстрая зарядка.",
    price: 89990,
    imageUrl: "https://images.unsplash.com/photo-1696446702798-a8bf05c1f53e?w=400&h=400&fit=crop",
    productUrl: "https://www.wildberries.ru/",
    rating: 4.9
  },
  {
    id: 2,
    name: "Наушники TWS Xiaomi Buds 4 Pro",
    description: "Беспроводные наушники с активным шумоподавлением до 48дБ, поддержкой LDAC и временем работы до 9 часов.",
    price: 7990,
    imageUrl: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop",
    productUrl: "https://www.wildberries.ru/",
    rating: 4.6
  },
  {
    id: 3,
    name: "Умные часы Samsung Galaxy Watch 6",
    description: "Смарт-часы с AMOLED дисплеем, мониторингом здоровья 24/7, GPS и водонепроницаемостью 5ATM.",
    price: 24990,
    imageUrl: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&h=400&fit=crop",
    productUrl: "https://www.wildberries.ru/",
    rating: 4.7
  },
  {
    id: 4,
    name: "Беспроводная колонка JBL Flip 6",
    description: "Портативная Bluetooth колонка с мощным басом, защитой IP67 и временем работы до 12 часов.",
    price: 9990,
    imageUrl: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
    productUrl: "https://www.wildberries.ru/",
    rating: 4.8
  },
  {
    id: 5,
    name: "Планшет Samsung Galaxy Tab S9 FE",
    description: "11-дюймовый планшет с процессором Exynos 1380, 6GB RAM и S Pen в комплекте.",
    price: 32990,
    imageUrl: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=400&fit=crop",
    productUrl: "https://www.wildberries.ru/",
    rating: 4.5
  },
  {
    id: 6,
    name: "Игровая мышь Logitech G Pro X",
    description: "Профессиональная игровая мышь с сенсором HERO 25K, весом 63г и программируемыми кнопками.",
    price: 5490,
    imageUrl: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop",
    productUrl: "https://www.wildberries.ru/",
    rating: 4.9
  },
  {
    id: 7,
    name: "Механическая клавиатура Keychron K2",
    description: "Компактная беспроводная клавиатура с переключателями Gateron, RGB подсветкой и алюминиевым корпусом.",
    price: 8990,
    imageUrl: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop",
    productUrl: "https://www.wildberries.ru/",
    rating: 4.7
  },
  {
    id: 8,
    name: "Внешний SSD Samsung T7 1TB",
    description: "Портативный твердотельный накопитель со скоростью до 1050 МБ/с, защитой паролем и компактным дизайном.",
    price: 11990,
    imageUrl: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&h=400&fit=crop",
    productUrl: "https://www.wildberries.ru/",
    rating: 4.8
  },
  {
    id: 9,
    name: "Веб-камера Logitech C920 Pro HD",
    description: "Full HD веб-камера 1080p с автофокусом, стерео микрофонами и широким углом обзора 78°.",
    price: 7490,
    imageUrl: "https://images.unsplash.com/photo-1614624532983-4ce03382d63d?w=400&h=400&fit=crop",
    productUrl: "https://www.wildberries.ru/",
    rating: 4.6
  },
  {
    id: 10,
    name: "Фитнес-браслет Xiaomi Mi Band 8",
    description: "Спортивный браслет с AMOLED дисплеем, мониторингом сна и пульса, водонепроницаемостью 5ATM.",
    price: 3490,
    imageUrl: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&h=400&fit=crop",
    productUrl: "https://www.wildberries.ru/",
    rating: 4.5
  }
];

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (query: string) => {
    setIsLoading(true);
    setHasSearched(true);

    // TODO: Remove mock functionality - replace with real API call
    // Simulate API call
    setTimeout(() => {
      // Filter and sort mock products by price (low to high)
      const filteredProducts = mockProducts
        .filter(p => 
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase())
        )
        .sort((a, b) => a.price - b.price)
        .slice(0, 10); // Top 10 products

      setProducts(filteredProducts);
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <h1 className="text-xl font-bold">WB Parser</h1>
          {hasSearched && products.length > 0 && (
            <div className="text-sm text-muted-foreground" data-testid="text-header-stats">
              Найдено {products.length} товаров
            </div>
          )}
        </div>
      </header>

      {/* Hero Search Section */}
      <section className={`container mx-auto px-4 transition-all ${hasSearched ? 'py-8' : 'py-16'}`}>
        {!hasSearched && (
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold mb-4">Поиск товаров на Wildberries</h2>
            <p className="text-muted-foreground text-lg">
              Найдите лучшие предложения с сортировкой по цене
            </p>
          </div>
        )}
        <SearchBar onSearch={handleSearch} isLoading={isLoading} />
      </section>

      {/* Results Section */}
      <section className="container mx-auto px-4 pb-16">
        {!hasSearched && <EmptyState />}
        {hasSearched && <ProductGrid products={products} isLoading={isLoading} />}
        {hasSearched && !isLoading && products.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg">
              По вашему запросу ничего не найдено. Попробуйте изменить поисковый запрос.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
