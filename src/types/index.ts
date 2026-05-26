export * from "./navigation";

// ─── Navigation types ────────────────────────────────────────────────────────

export interface NavLink {
  label: string;
  href: string;
  isNew?: boolean;
  isSale?: boolean;
}

export interface MegaMenuColumn {
  heading: string;
  links: NavLink[];
}

export interface MegaMenuFeatured {
  label: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  megaMenu?: {
    columns: MegaMenuColumn[];
    featured?: MegaMenuFeatured[];
    bannerLabel?: string;
    bannerHref?: string;
  };
}

export interface NavigationSection {
  gender: "women" | "men" | "kids";
  items: NavItem[];
}

// ─── Product types ───────────────────────────────────────────────────────────
export interface ProductImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProductVariant {
  id: string;
  size: string;
  color?: string;
  stock: number;
  sku: string;
  price?: number;
}

export type ProductStatus = "active" | "draft" | "archived" | "out_of_stock";
export type ProductGender = "women" | "men" | "kids" | "unisex";

export interface ProductFeature {
  name: string;
  value: string;
}

export interface ProductSEO {
  title: string;
  description: string;
  keywords?: string[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  description?: string;
  category: string;
  subcategory?: string;
  gender?: ProductGender;
  tags?: string[];

  designer: string;
  designerSlug: string;

  price: number;
  originalPrice?: number;
  currency: string;

  // ── Color ────────────────────────────────────────────────────────
  /** Display color name, e.g. "White" */
  color?: string;
  /** Designer's internal color name, e.g. "Cream" */
  colorName?: string;

  // ── Product identification ────────────────────────────────────────
  /** Retailer/manufacturer item number, e.g. "P01203645" */
  itemNumber?: string;

  images: ProductImage[];
  materials?: string[];
  variants: ProductVariant[];

  isNew?: boolean;
  isSale?: boolean;
  isFeatured?: boolean;
  discount?: number;
  status?: ProductStatus;

  features?: ProductFeature[];

  // ── Packaging & inclusions ───────────────────────────────────────
  /** Items included with purchase, e.g. ["dust bag", "authenticity card"] */
  includes?: string[];

  rating?: number;
  reviewCount?: number;

  /** ISO 8601 timestamp */
  createdAt: string;
  updatedAt?: string;
  publishedAt?: string;

  seo: ProductSEO;
}

// ─── Product query / filter types ───────────────────────────────────────────

export interface ProductFilters {
  category?: string;
  gender?: ProductGender;
  isNew?: boolean;
  isSale?: boolean;
  isFeatured?: boolean;
  status?: ProductStatus;
  minPrice?: number;
  maxPrice?: number;
  tags?: string[];
  designerSlug?: string;
  /** ISO 8601 — only return products created at or after this date */
  createdAfter?: string;
}

export type ProductSortKey =
  | "createdAt_desc"   // newest first
  | "createdAt_asc"    // oldest first
  | "price_asc"
  | "price_desc"
  | "rating_desc"
  | "name_asc";

// ─── Cart types ──────────────────────────────────────────────────────────────

export interface CartItem {
  id: string;
  product: Product;
  variantId: string;
  size: string;
  color?: string;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  currency: string;
}

// ─── Wishlist types ──────────────────────────────────────────────────────────

export interface WishlistItem {
  id: string;
  product: Product;
  addedAt: string; // ISO 8601
}

// ─── UI types ────────────────────────────────────────────────────────────────

export interface DrawerState {
  cartOpen: boolean;
  searchOpen: boolean;
  mobileMenuOpen: boolean;
  activeMegaMenu: string | null;
}

export * from "./auth";