import { Search } from "lucide-react";

export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="rounded-full bg-muted p-6 mb-6">
        <Search className="h-12 w-12 text-muted-foreground" />
      </div>
      <h3 className="text-xl font-semibold mb-2">Начните поиск</h3>
      <p className="text-muted-foreground text-center max-w-md mb-4">
        Введите название товара в поисковую строку, чтобы найти лучшие предложения на Wildberries
      </p>
      <div className="flex flex-wrap gap-2 justify-center">
        <span className="text-xs text-muted-foreground">Примеры:</span>
        <code className="text-xs bg-muted px-2 py-1 rounded">ноутбук</code>
        <code className="text-xs bg-muted px-2 py-1 rounded">кроссовки</code>
        <code className="text-xs bg-muted px-2 py-1 rounded">телефон</code>
      </div>
    </div>
  );
}
