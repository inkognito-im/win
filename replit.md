# Wildberries Product Search Application

## Overview

This is a web application that allows users to search for products on Wildberries (Russian e-commerce marketplace) with price-sorted results. The application fetches product data from Wildberries' public API and presents it in a clean, modern interface optimized for product discovery. Built as a utility-focused search tool with e-commerce design patterns similar to Google Shopping and Yandex Market.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **State Management**: TanStack Query v5 for server state
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Styling**: Tailwind CSS with custom design system
- **Build Tool**: Vite

**Design System:**
- Custom color palette supporting dark/light modes with Wildberries-inspired teal/blue primary color (HSL: 200 95% 55%)
- Typography using Inter font family for UI and JetBrains Mono for prices/numbers
- Consistent spacing system using Tailwind units (2, 4, 6, 8, 12, 16)
- Component library based on shadcn/ui "new-york" style variant
- Responsive grid layouts with max-width container (max-w-7xl)

**Key Components:**
- `SearchBar`: Product search input with clear functionality
- `ProductCard`: Individual product display with image, name, price, rating
- `ProductGrid`: Grid layout for search results with sorting indicator
- `EmptyState`: Initial state before search

**Component Architecture:**
- All UI components use forwardRef pattern for better composability
- Variants system using class-variance-authority for consistent styling
- Accessibility-first approach using Radix UI primitives
- Custom CSS variables for theming flexibility

### Backend Architecture

**Technology Stack:**
- **Runtime**: Node.js with Express
- **Language**: TypeScript with ES Modules
- **Development**: tsx for TypeScript execution
- **Build**: esbuild for production bundling

**API Design:**
- RESTful endpoint: `GET /api/search?query={searchTerm}`
- Proxies requests to Wildberries public search API
- Transforms Wildberries response format to simplified Product schema
- Error handling for failed external API calls

**Data Flow:**
1. Client sends search query to `/api/search`
2. Server constructs Wildberries API URL with query parameters (sorted by price ascending)
3. Server fetches from `https://search.wb.ru/exactmatch/ru/common/v4/search`
4. Response transformed to match internal Product schema
5. Transformed data returned to client

**Product Schema:**
```typescript
{
  id: number
  name: string
  description: string
  price: number (in rubles)
  imageUrl: string
  productUrl: string
  rating?: number
}
```

**Development Environment:**
- Vite dev server with HMR for frontend
- Express middleware mode for API integration
- Custom logging middleware for API requests
- Runtime error overlay for development debugging

### Data Storage Solutions

**Current Implementation:**
- In-memory storage using Map-based MemStorage class
- User schema defined but not actively used (placeholder for future authentication)
- No persistent database currently connected
- Drizzle ORM configured for PostgreSQL (via Neon serverless driver) but not actively used

**Database Configuration:**
- Drizzle Kit configured with PostgreSQL dialect
- Schema location: `./shared/schema.ts`
- Migrations output: `./migrations`
- Connection via `DATABASE_URL` environment variable

**Design Decision:**
The application currently operates statelessly - it doesn't store search results or user data. All product data is fetched fresh from Wildberries API on each search. This approach was chosen for simplicity and to ensure users always see current pricing and availability.

**Future Considerations:**
If persistent storage is needed (e.g., for user favorites, search history), the Drizzle setup is ready to be activated by provisioning a PostgreSQL database and running migrations.

### External Dependencies

**Third-Party APIs:**
- **Wildberries Search API**: 
  - Endpoint: `https://search.wb.ru/exactmatch/ru/common/v4/search`
  - Parameters: query, sort (priceup), currency (rub), destination
  - No authentication required (public API)
  - Returns product data including prices in kopeks (rubles × 100)

**External Services:**
- **Google Fonts**: Inter and JetBrains Mono font families
- **Replit Integrations** (development only):
  - vite-plugin-cartographer: Code navigation
  - vite-plugin-dev-banner: Development environment indicator
  - vite-plugin-runtime-error-modal: Error overlay

**UI Component Libraries:**
- **Radix UI**: Comprehensive set of unstyled, accessible component primitives
  - Dialog, Dropdown Menu, Popover, Toast, Tooltip, and 20+ other components
  - All components support keyboard navigation and screen readers
- **Embla Carousel**: Carousel/slider functionality
- **cmdk**: Command palette component
- **Lucide React**: Icon library

**Utility Libraries:**
- **class-variance-authority**: Type-safe variant creation for components
- **clsx** + **tailwind-merge**: Dynamic className construction
- **date-fns**: Date formatting and manipulation
- **zod**: Runtime type validation and schema definition
- **react-hook-form** + **@hookform/resolvers**: Form state management

**Database & ORM:**
- **Drizzle ORM**: Type-safe SQL query builder
- **@neondatabase/serverless**: Serverless PostgreSQL driver
- **drizzle-zod**: Zod schema generation from Drizzle schemas

**Build & Development:**
- **Vite**: Fast build tool and dev server
- **esbuild**: JavaScript bundler for production server code
- **PostCSS** + **Autoprefixer**: CSS processing
- **TypeScript**: Static type checking