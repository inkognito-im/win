# Wildberries Parser - Design Guidelines

## Design Approach
**System-Based with E-commerce Patterns**: Utility-focused search tool with clean visual hierarchy, drawing from modern e-commerce search interfaces (Google Shopping, Yandex Market). Prioritizes speed, clarity, and product discovery over decorative elements.

## Core Design Elements

### A. Color Palette

**Dark Mode (Primary)**
- Background: 220 15% 10%
- Surface: 220 15% 15%
- Surface Elevated: 220 15% 20%
- Primary: 200 95% 55% (Wildberries-inspired teal/blue)
- Primary Hover: 200 95% 65%
- Text Primary: 0 0% 95%
- Text Secondary: 220 10% 70%
- Border: 220 15% 25%
- Success (Price): 142 70% 50%

**Light Mode**
- Background: 0 0% 98%
- Surface: 0 0% 100%
- Primary: 200 90% 45%
- Text Primary: 220 15% 15%
- Text Secondary: 220 10% 40%
- Border: 220 10% 88%

### B. Typography

**Font Stack**: 
- Primary: 'Inter', system-ui, -apple-system, sans-serif (via Google Fonts)
- Monospace: 'JetBrains Mono' for prices/numbers

**Scale**:
- Hero/H1: text-4xl font-bold (36px)
- Section Headers: text-2xl font-semibold (24px)
- Product Titles: text-lg font-medium (18px)
- Body: text-base (16px)
- Captions/Prices: text-sm font-semibold (14px)

### C. Layout System

**Spacing Units**: Consistently use Tailwind units of **2, 4, 6, 8, 12, 16** for all spacing
- Component padding: p-4 to p-6
- Section gaps: gap-6 to gap-8
- Page margins: px-4 md:px-8 lg:px-12

**Grid System**:
- Container: max-w-7xl mx-auto
- Product Grid: grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6
- Search Area: max-w-3xl mx-auto

### D. Component Library

**Search Interface**
- Prominent centered search bar with shadow-lg
- Rounded-xl border with focus ring
- Search icon (Heroicons) positioned left
- Clear/reset button on right when active
- Placeholder: "Введите название товара..." (Russian)

**Product Cards**
- Elevated surface with rounded-lg
- Image container: aspect-square with object-cover
- Hover state: subtle scale (hover:scale-[1.02]) and shadow increase
- Price badge: Prominent top-right overlay with backdrop-blur
- Product title: 2-line clamp for consistency
- Description: 3-line clamp in muted text
- CTA button: "Открыть на Wildberries" full-width at bottom

**Loading States**
- Skeleton loaders using animate-pulse
- 10 placeholder cards matching grid layout
- Shimmer effect on image placeholders

**Empty States**
- Centered icon (Heroicons: magnifying-glass-circle)
- Helpful message with suggested searches
- Soft background illustration if space permits

**Header**
- Sticky top navigation with backdrop-blur-md
- Logo/title left-aligned: "WB Parser"
- Search stats (showing "Найдено X товаров") when results present

### E. Layout Structure

**Page Organization**:
1. **Header Section** (sticky, h-16 to h-20)
   - Brand/logo left
   - Quick stats right
   - Subtle bottom border

2. **Search Hero** (py-12 to py-16 on first load)
   - Centered search input
   - Subtitle: "Поиск товаров на Wildberries с сортировкой по цене"
   - Background: Subtle gradient from background to surface

3. **Results Grid** (py-8)
   - Responsive product grid
   - Sort indicator: "Отсортировано: цена ↑"
   - Infinite scroll or "load more" pagination

**Vertical Rhythm**: py-8 for sections, gap-6 for card grids, consistent 16-24px spacing

### F. Interaction Patterns

**Animations**: Minimal and purposeful
- Search button: pulse on submit
- Cards: hover scale and shadow (transition-all duration-200)
- Page transitions: fade-in for results (animate-fade-in)

**Accessibility**
- High contrast ratios (WCAG AA)
- Focus indicators on all interactive elements (ring-2 ring-primary)
- Keyboard navigation support
- Alt text for all product images

### G. Images

**Product Images**:
- Display as primary visual element in each card
- Aspect ratio: 1:1 (square) for consistency
- Object-fit: cover with rounded-t-lg
- Loading: Progressive with blur-up effect
- Fallback: Placeholder icon if image fails

**Hero Section**: No large hero image - keep interface search-focused and functional

### H. Mobile Considerations

- Single column grid on mobile (sm: breakpoint at 640px)
- Touch-friendly targets (min 44x44px)
- Sticky search bar for quick re-search
- Bottom padding for safe area (pb-safe)
- Reduced padding on cards: p-3 on mobile vs p-4 desktop

This design prioritizes **speed, clarity, and conversion** - helping users quickly find and access Wildberries products with minimal friction.