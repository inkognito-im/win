import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import SearchBar from "@/components/SearchBar";
import ProductGrid from "@/components/ProductGrid";
import EmptyState from "@/components/EmptyState";
import type { Product } from "@shared/schema";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [hasSearched, setHasSearched] = useState(false);

  // Fetch products from API
  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ["/api/search", searchQuery],
    queryFn: async () => {
      if (!searchQuery) return [];
      
      const response = await fetch(`/api/search?query=${encodeURIComponent(searchQuery)}`);
      if (!response.ok) {
        throw new Error("Failed to search products");
      }
      return response.json();
    },
    enabled: searchQuery.length > 0,
  });

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setHasSearched(true);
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
