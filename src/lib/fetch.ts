// @/lib/fetch.ts

import type { Product, ProductStatus } from "@/types";
import { mockProducts } from "@/data/mock-products";

// ─── Params ───────────────────────────────────────────────────────────────────

type GetProductsParams = {
  // Existing
  isNew?:      boolean;
  isSale?:     boolean;
  isFeatured?: boolean;
  category?:   string;
  designer?:   string;
  minPrice?:   number;
  maxPrice?:   number;
  // New — from route resolver
  gender?:      string;       // "women" | "men" | "kids"
  subcategory?: string;       // e.g. "tops" under "clothing"
  status?:      ProductStatus; // defaults to "active" only
  tag?:         string;       // matches product.tags[]
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Case-insensitive string equality */
function iMatch(a: string, b: string) {
  return a.toLowerCase() === b.toLowerCase();
}

/** True if haystack starts with needle (for subcategory prefix matching) */
function iStartsWith(haystack: string, needle: string) {
  return haystack.toLowerCase().startsWith(needle.toLowerCase());
}

// ─── getProducts ──────────────────────────────────────────────────────────────

export function getProducts({
  isNew,
  isSale,
  isFeatured,
  category,
  subcategory,
  designer,
  gender,
  minPrice,
  maxPrice,
  status = "active",    // exclude drafts/archived by default
  tag,
}: GetProductsParams = {}): Product[] {
  return mockProducts.filter((p) => {
    // Status — skip archived/draft unless explicitly requested
    if (status && p.status && p.status !== status)            return false;

    // Boolean flags
    if (isNew      !== undefined && p.isNew      !== isNew)   return false;
    if (isSale     !== undefined && p.isSale     !== isSale)  return false;
    if (isFeatured !== undefined && p.isFeatured !== isFeatured) return false;

    // Gender — stored on product or inferred from category path
    if (gender) {
      const matchesGender =
        p.gender === gender ||
        // fallback: slug/href contains the gender segment
        p.slug?.toLowerCase().includes(gender.toLowerCase());
      if (!matchesGender) return false;
    }

    // Category — matches top-level category (case-insensitive)
    if (category && !iMatch(p.category, category))            return false;

    // Subcategory — matches product.subcategory if present,
    // otherwise falls back to a prefix match on the category field
    if (subcategory) {
      const matchesSub =
        (p.subcategory && iMatch(p.subcategory, subcategory)) ||
        iStartsWith(p.category, subcategory);
      if (!matchesSub) return false;
    }

    // Designer
    if (designer && !iMatch(p.designer, designer))            return false;

    // Price range
    if (minPrice !== undefined && p.price < minPrice)         return false;
    if (maxPrice !== undefined && p.price > maxPrice)         return false;

    // Tag (matches any entry in product.tags[])
    if (tag && !p.tags?.some((t) => iMatch(t, tag)))          return false;

    return true;
  });
}

// ─── getProductBySlug ─────────────────────────────────────────────────────────

/**
 * Returns the product matching the given slug, or null if not found.
 *
 * @example
 * const product = getProductBySlug("n°384-ginza-cashmere-wrap-cardigan-white");
 * if (!product) notFound();
 */
export function getProductBySlug(slug: string): Product | null {
  return mockProducts.find((p) => p.slug === slug) ?? null;
}

// ─── getProductsByDesignerSlug ────────────────────────────────────────────────

export function getProductsByDesignerSlug(slug: string): Product[] {
  return mockProducts.filter((p) => p.designerSlug === slug);
}

// ─── getDesignerCollections ───────────────────────────────────────────────────

export type DesignerCollection = {
  designer:       string;
  designerSlug:   string;
  products:       Product[];
  productCount:   number;
  featuredProduct: Product;
};

export function getDesignerCollections(): DesignerCollection[] {
  const collections = new Map<string, DesignerCollection>();

  mockProducts.forEach((product) => {
    const existing = collections.get(product.designerSlug);

    if (existing) {
      existing.products.push(product);
      existing.productCount = existing.products.length;
      return;
    }

    collections.set(product.designerSlug, {
      designer:        product.designer,
      designerSlug:    product.designerSlug,
      products:        [product],
      productCount:    1,
      featuredProduct: product,
    });
  });

  return Array.from(collections.values());
}

// ─── getRelatedProducts ───────────────────────────────────────────────────────

/**
 * Returns up to `limit` products in the same category as the given product,
 * excluding the product itself. Used on the PDP for "You may also like".
 */
export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return mockProducts
    .filter(
      (p) =>
        p.id !== product.id &&
        iMatch(p.category, product.category)
    )
    .slice(0, limit);
}

// ─── Usage examples ───────────────────────────────────────────────────────────
// getProducts({ isNew: true })
// getProducts({ isSale: true })
// getProducts({ category: "Bags" })
// getProducts({ designer: "Valentino" })
// getProducts({ minPrice: 100, maxPrice: 500 })
// getProducts({ gender: "women", category: "Shoes" })
// getProducts({ gender: "men", category: "Clothing", subcategory: "Tops" })
// getProducts({ isFeatured: true })
// getProducts({ tag: "summer-25" })
// getProducts({ status: "active" })           ← default
// getProducts({ status: "out_of_stock" })     ← show OOS products
// getProductBySlug("n°384-ginza-cashmere-wrap-cardigan-white")
// getProductsByDesignerSlug("valentino")
// getRelatedProducts(product, 4)