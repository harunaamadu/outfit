// ─── Navigation types ─────────────────────────────────────────────────────────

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

/**
 * A single row in the left-hand sidebar of the mega menu.
 * e.g. "NEW IN", "CLOTHING", "SHOES", "BAGS", "DESIGNERS", "SALE"
 *
 * Each category item owns its own right-panel content:
 *   columns  → the CATEGORY / DESIGNER / EDITORIAL column groups
 *   featured → the image card on the far right
 *   banner   → the "Free delivery…" pill at the bottom-right
 */
export interface MegaMenuCategory {
  id: string;
  /** Sidebar label, e.g. "NEW IN" */
  label: string;
  href: string;
  isSale?: boolean;
  /** Right-panel columns rendered when this category is active */
  columns: MegaMenuColumn[];
  /** Optional image card(s) shown on the far right */
  featured?: MegaMenuFeatured[];
  /** Optional bottom-right banner pill */
  bannerLabel?: string;
  bannerHref?: string;
}

/**
 * A top-level gender/section tab (WOMEN | MEN | KIDS | GIFT | SPECIAL).
 * Each tab owns the full list of sidebar categories + their right panels.
 */
export interface GenderTab {
  id: string;
  /** Tab label */
  label: string;
  href: string;
  /** Sidebar categories shown when this tab is active */
  categories: MegaMenuCategory[];
}

// ─── Product types ────────────────────────────────────────────────────────────

export interface ProductImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProductVariant {
  id: string;
  size: string;
  stock: number;
  sku: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  designer: string;
  designerSlug: string;
  price: number;
  originalPrice?: number;
  currency: string;
  images: ProductImage[];
  variants: ProductVariant[];
  category: string;
  isNew?: boolean;
  isSale?: boolean;
  discount?: number;
}

// ─── Cart types ───────────────────────────────────────────────────────────────

export interface CartItem {
  id: string;
  product: Product;
  variantId: string;
  size: string;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  currency: string;
}

// ─── UI types ─────────────────────────────────────────────────────────────────

export interface DrawerState {
  cartOpen: boolean;
  searchOpen: boolean;
  mobileMenuOpen: boolean;
  activeGenderTab: string | null;
  activeCategoryId: string | null;
}