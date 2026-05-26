/**
 * types/filters.ts
 *
 * Shared filter shape used by both the route resolver (lib/routes.ts)
 * and the client filter panel (ProductsPageClient).
 */
export type ActiveFilters = {
  designers:    string[];
  categories:   string[];
  category?:    string;       // single category from URL segment
  subcategory?: string;       // second URL segment, e.g. "tops" under "clothing"
  gender?:      string;       // "women" | "men" | "kids"
  minPrice:     number | null;
  maxPrice:     number | null;
  inStockOnly:  boolean;
  isNew:        boolean;
  isSale:       boolean;
};