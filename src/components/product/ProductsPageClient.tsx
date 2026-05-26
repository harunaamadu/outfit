"use client";

import React, { useCallback, useMemo, useState, useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  GridViewIcon,
  ListViewIcon,
  FilterIcon,
  ArrowUpDownIcon,
  Cancel01Icon,
  FavouriteIcon,
} from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
import { useWishlistStore } from "@/store";
import type { Product } from "@/types";

// ─── Types ────────────────────────────────────────────────────────────────────

type SortKey =
  | "newest"
  | "price-asc"
  | "price-desc"
  | "name-asc"
  | "rating-desc";

type ViewMode = "grid" | "list";

type ActiveFilters = {
  designers:   string[];
  categories:  string[];
  minPrice:    number | null;
  maxPrice:    number | null;
  inStockOnly: boolean;
  isNew:       boolean;
  isSale:      boolean;
};

// ─── Constants ────────────────────────────────────────────────────────────────

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "newest",      label: "Newest first"    },
  { value: "price-asc",   label: "Price: low–high" },
  { value: "price-desc",  label: "Price: high–low" },
  { value: "name-asc",    label: "Name: A–Z"       },
  { value: "rating-desc", label: "Top rated"       },
];

const EMPTY_FILTERS: ActiveFilters = {
  designers:   [],
  categories:  [],
  minPrice:    null,
  maxPrice:    null,
  inStockOnly: false,
  isNew:       false,
  isSale:      false,
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatPrice(value: number, currency: string) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

function sortProducts(products: Product[], key: SortKey): Product[] {
  return [...products].sort((a, b) => {
    switch (key) {
      case "price-asc":   return a.price - b.price;
      case "price-desc":  return b.price - a.price;
      case "name-asc":    return a.name.localeCompare(b.name);
      case "rating-desc": return (b.rating ?? 0) - (a.rating ?? 0);
      case "newest":
      default:
        return (
          new Date(b.createdAt ?? 0).getTime() -
          new Date(a.createdAt ?? 0).getTime()
        );
    }
  });
}

function applyFilters(products: Product[], filters: ActiveFilters): Product[] {
  return products.filter((p) => {
    if (filters.designers.length  && !filters.designers.includes(p.designer))  return false;
    if (filters.categories.length && !filters.categories.includes(p.category)) return false;
    if (filters.minPrice !== null  && p.price < filters.minPrice)              return false;
    if (filters.maxPrice !== null  && p.price > filters.maxPrice)              return false;
    if (filters.inStockOnly) {
      if (p.variants.reduce((s, v) => s + v.stock, 0) === 0) return false;
    }
    if (filters.isNew  && !p.isNew)  return false;
    if (filters.isSale && !p.isSale) return false;
    return true;
  });
}

function countActiveFilters(filters: ActiveFilters): number {
  return (
    filters.designers.length +
    filters.categories.length +
    (filters.minPrice  !== null ? 1 : 0) +
    (filters.maxPrice  !== null ? 1 : 0) +
    (filters.inStockOnly ? 1 : 0) +
    (filters.isNew  ? 1 : 0) +
    (filters.isSale ? 1 : 0)
  );
}

// ─── Star rating ──────────────────────────────────────────────────────────────

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 12 12"
          className={cn(
            "h-2.5 w-2.5",
            i < Math.round(rating) ? "fill-foreground" : "fill-muted/30",
          )}
        >
          <path d="M6 1l1.3 2.6 2.9.4-2.1 2 .5 2.9L6 7.5 3.4 8.9l.5-2.9L2 4l2.9-.4z" />
        </svg>
      ))}
    </div>
  );
}

// ─── Wishlist button ──────────────────────────────────────────────────────────

interface WishlistButtonProps {
  productId: string;
  product: {
    name:     string;
    designer: string;
    price:    number;
    images:   { src: string; alt: string }[];
  };
  className?: string;
  size?: number;
}

function WishlistButton({ productId, product, className, size = 15 }: WishlistButtonProps) {
  // Match the actual store API: toggleItem / hasItem
  const toggleItem   = useWishlistStore((s) => s.toggleItem);
  const isWishlisted = useWishlistStore((s) => s.hasItem(productId));

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        toggleItem({ id: productId, product });
      }}
      aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
      aria-pressed={isWishlisted}
      className={className}
    >
      <HugeiconsIcon
        icon={FavouriteIcon}
        size={size}
        color="currentColor"
        strokeWidth={isWishlisted ? 0 : 1.5}
        className={isWishlisted ? "fill-rose-500 text-rose-500" : "fill-transparent"}
      />
    </button>
  );
}

// ─── Product badges ───────────────────────────────────────────────────────────

function ProductBadges({
  isNew, isSale, discount, isFeatured, inStock,
}: {
  isNew?:      boolean;
  isSale?:     boolean;
  discount?:   number;
  isFeatured?: boolean;
  inStock:     boolean;
}) {
  return (
    <div className="pointer-events-none absolute left-3 top-3 flex flex-col gap-1.5">
      {isFeatured && (
        <span className="bg-foreground px-2 py-0.5 text-[10px] uppercase tracking-[0.15em] text-background">
          Exclusive
        </span>
      )}
      {isNew && !isFeatured && (
        <span className="bg-background px-2 py-0.5 text-[10px] uppercase tracking-[0.15em] text-foreground">
          New
        </span>
      )}
      {isSale && discount && (
        <span className="bg-destructive px-2 py-0.5 text-[10px] uppercase tracking-[0.15em] text-white">
          −{discount}%
        </span>
      )}
      {!inStock && (
        <span className="bg-muted/80 px-2 py-0.5 text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
          Sold out
        </span>
      )}
    </div>
  );
}

// ─── Product card — grid ──────────────────────────────────────────────────────

function ProductCardGrid({ product }: { product: Product }) {
  const [imgIdx, setImgIdx] = useState(0);
  const inStock = product.variants.some((v) => v.stock > 0);

  const wishlistPayload = {
    name:     product.name,
    designer: product.designer,
    price:    product.price,
    images:   product.images.map(({ src, alt }) => ({ src, alt })),
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col"
    >
      <div className="relative">
        <Link
          href={`/products/${product.slug}`}
          className="relative block aspect-3/4 overflow-hidden bg-secondary"
          onMouseEnter={() => product.images[1] && setImgIdx(1)}
          onMouseLeave={() => setImgIdx(0)}
        >
          <Image
            src={product.images[imgIdx]?.src ?? product.images[0].src}
            alt={product.images[imgIdx]?.alt ?? product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-opacity duration-500"
          />
        </Link>

        <ProductBadges
          isNew={product.isNew}
          isSale={product.isSale}
          discount={product.discount}
          isFeatured={product.isFeatured}
          inStock={inStock}
        />

        <WishlistButton
          productId={product.id}
          product={wishlistPayload}
          size={15}
          className={cn(
            "absolute right-3 top-3 flex h-8 w-8 items-center justify-center",
            "bg-background/80 backdrop-blur-sm",
            "translate-y-1 opacity-0 transition-all duration-200",
            "group-hover:translate-y-0 group-hover:opacity-100",
            "focus-visible:translate-y-0 focus-visible:opacity-100",
          )}
        />
      </div>

      <div className="mt-3 flex flex-col gap-1">
        <Link
          href={`/designers/${product.designerSlug}`}
          className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground"
        >
          {product.designer}
        </Link>
        <Link
          href={`/products/${product.slug}`}
          className="line-clamp-2 text-sm leading-snug text-foreground transition-colors hover:text-primary"
        >
          {product.name}
        </Link>
        {product.rating !== undefined && (
          <div className="flex items-center gap-1.5">
            <StarRating rating={product.rating} />
            {product.reviewCount != null && (
              <span className="text-[10px] text-muted-foreground">({product.reviewCount})</span>
            )}
          </div>
        )}
        <div className="mt-1 flex items-center gap-2">
          <span className={cn("text-sm font-medium", product.isSale && "text-destructive")}>
            {formatPrice(product.price, product.currency)}
          </span>
          {product.originalPrice != null && product.originalPrice > product.price && (
            <span className="text-xs text-muted-foreground line-through">
              {formatPrice(product.originalPrice, product.currency)}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}

// ─── Product card — list ──────────────────────────────────────────────────────

function ProductCardList({ product }: { product: Product }) {
  const inStock = product.variants.some((v) => v.stock > 0);

  const wishlistPayload = {
    name:     product.name,
    designer: product.designer,
    price:    product.price,
    images:   product.images.map(({ src, alt }) => ({ src, alt })),
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="group flex gap-5 border-b border-border py-5 first:border-t"
    >
      <Link
        href={`/products/${product.slug}`}
        className="relative h-32 w-24 shrink-0 overflow-hidden bg-secondary sm:h-40 sm:w-32"
      >
        <Image
          src={product.images[0].src}
          alt={product.images[0].alt}
          fill
          sizes="128px"
          className="object-cover"
        />
        {!inStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/50">
            <span className="text-[9px] uppercase tracking-[0.15em] text-muted-foreground">
              Sold out
            </span>
          </div>
        )}
      </Link>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-2 py-1">
        <div className="space-y-1">
          <Link
            href={`/designers/${product.designerSlug}`}
            className="block text-[10px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground"
          >
            {product.designer}
          </Link>
          <Link
            href={`/products/${product.slug}`}
            className="block text-sm leading-snug text-foreground transition-colors hover:text-muted-foreground"
          >
            {product.name}
          </Link>
          {product.rating !== undefined && (
            <div className="flex items-center gap-1.5">
              <StarRating rating={product.rating} />
              {product.reviewCount != null && (
                <span className="text-[10px] text-muted-foreground">({product.reviewCount})</span>
              )}
            </div>
          )}
          {product.materials?.length && (
            <p className="line-clamp-1 text-xs text-muted-foreground">
              {product.materials.join(", ")}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className={cn("text-sm font-medium", product.isSale && "text-destructive")}>
              {formatPrice(product.price, product.currency)}
            </span>
            {product.originalPrice != null && product.originalPrice > product.price && (
              <span className="text-xs text-muted-foreground line-through">
                {formatPrice(product.originalPrice, product.currency)}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {product.isFeatured && (
              <span className="border border-foreground/40 bg-foreground/5 px-2 py-0.5 text-[9px] uppercase tracking-[0.15em]">
                Exclusive
              </span>
            )}
            {product.isNew && !product.isFeatured && (
              <span className="border border-primary/30 bg-primary/5 px-2 py-0.5 text-[9px] uppercase tracking-[0.15em] text-primary">
                New
              </span>
            )}
            {product.isSale && (
              <span className="border border-destructive/30 bg-destructive/5 px-2 py-0.5 text-[9px] uppercase tracking-[0.15em] text-destructive">
                Sale
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex shrink-0 items-start pt-1">
        <WishlistButton
          productId={product.id}
          product={wishlistPayload}
          size={14}
          className="flex h-8 w-8 items-center justify-center border border-border transition-colors hover:border-foreground/40"
        />
      </div>
    </motion.article>
  );
}

// ─── Filter checkbox ──────────────────────────────────────────────────────────

function FilterCheckbox({
  checked, onChange, label,
}: {
  checked:  boolean;
  onChange: () => void;
  label:    string;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 text-sm text-foreground/80 hover:text-foreground">
      <span
        aria-hidden
        className={cn(
          "h-4 w-4 shrink-0 border transition-colors",
          checked ? "border-foreground bg-foreground" : "border-border bg-background",
        )}
      >
        {checked && (
          <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4">
            <path d="M3 8l3.5 3.5L13 5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </span>
      <input type="checkbox" className="sr-only" checked={checked} onChange={onChange} />
      {label}
    </label>
  );
}

// ─── Filter panel ─────────────────────────────────────────────────────────────

function FilterPanel({
  products, filters, onChange, onClear,
}: {
  products: Product[];
  filters:  ActiveFilters;
  onChange: (next: ActiveFilters) => void;
  onClear:  () => void;
}) {
  const designers      = useMemo(() => [...new Set(products.map((p) => p.designer))].sort(),  [products]);
  const categories     = useMemo(() => [...new Set(products.map((p) => p.category))].sort(),  [products]);
  const maxPriceInData = useMemo(() => Math.max(...products.map((p) => p.price)),             [products]);

  const toggleList = (key: "designers" | "categories", value: string) => {
    const cur = filters[key];
    onChange({
      ...filters,
      [key]: cur.includes(value) ? cur.filter((v) => v !== value) : [...cur, value],
    });
  };

  const toggleBool = (key: "inStockOnly" | "isNew" | "isSale") =>
    onChange({ ...filters, [key]: !filters[key] });

  const BOOL_LABELS: Record<"isNew" | "isSale" | "inStockOnly", string> = {
    isNew:       "New arrivals",
    isSale:      "On sale",
    inStockOnly: "In stock only",
  };

  return (
    <aside className="flex flex-col gap-6 text-sm">
      {countActiveFilters(filters) > 0 && (
        <button
          onClick={onClear}
          className="flex items-center gap-1.5 self-start text-[10px] uppercase tracking-[0.15em] text-muted-foreground transition-colors hover:text-foreground"
        >
          <HugeiconsIcon icon={Cancel01Icon} size={11} color="currentColor" strokeWidth={2} />
          Clear all filters
        </button>
      )}

      {/* Quick toggles */}
      <div className="space-y-2">
        <p className="mb-3 text-[10px] uppercase tracking-[0.15em] text-muted-foreground">Refine</p>
        {(["isNew", "isSale", "inStockOnly"] as const).map((key) => (
          <FilterCheckbox
            key={key}
            checked={filters[key]}
            onChange={() => toggleBool(key)}
            label={BOOL_LABELS[key]}
          />
        ))}
      </div>

      {/* Price */}
      <div className="space-y-3">
        <p className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground">Price</p>
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            value={filters.minPrice ?? ""}
            onChange={(e) => onChange({ ...filters, minPrice: e.target.value ? Number(e.target.value) : null })}
            className="w-full border border-border bg-background px-2 py-1.5 text-xs placeholder:text-muted-foreground focus:border-foreground focus:outline-none"
          />
          <span className="text-muted-foreground">–</span>
          <input
            type="number"
            placeholder={String(maxPriceInData)}
            value={filters.maxPrice ?? ""}
            onChange={(e) => onChange({ ...filters, maxPrice: e.target.value ? Number(e.target.value) : null })}
            className="w-full border border-border bg-background px-2 py-1.5 text-xs placeholder:text-muted-foreground focus:border-foreground focus:outline-none"
          />
        </div>
      </div>

      {/* Designer */}
      <div className="space-y-2">
        <p className="mb-3 text-[10px] uppercase tracking-[0.15em] text-muted-foreground">Designer</p>
        {designers.map((d) => (
          <FilterCheckbox
            key={d}
            checked={filters.designers.includes(d)}
            onChange={() => toggleList("designers", d)}
            label={d}
          />
        ))}
      </div>

      {/* Category */}
      <div className="space-y-2">
        <p className="mb-3 text-[10px] uppercase tracking-[0.15em] text-muted-foreground">Category</p>
        {categories.map((c) => (
          <FilterCheckbox
            key={c}
            checked={filters.categories.includes(c)}
            onChange={() => toggleList("categories", c)}
            label={c}
          />
        ))}
      </div>
    </aside>
  );
}

// ─── Mobile filter drawer ─────────────────────────────────────────────────────

function MobileFilterDrawer({
  open, onClose, products, filters, onChange, onClear,
}: {
  open:     boolean;
  onClose:  () => void;
  products: Product[];
  filters:  ActiveFilters;
  onChange: (f: ActiveFilters) => void;
  onClear:  () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-70 bg-foreground/20"
            onClick={onClose}
          />
          <motion.div
            key="drawer"
            initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-y-0 left-0 z-80 w-80 max-w-[90vw] overflow-y-auto bg-background p-6 shadow-xl"
          >
            <div className="mb-6 flex items-center justify-between">
              <p className="text-[11px] uppercase tracking-[0.2em]">Filters</p>
              <button
                onClick={onClose}
                aria-label="Close filters"
                className="flex h-8 w-8 items-center justify-center transition-colors hover:text-muted-foreground"
              >
                <HugeiconsIcon icon={Cancel01Icon} size={18} color="currentColor" strokeWidth={1.5} />
              </button>
            </div>
            <FilterPanel products={products} filters={filters} onChange={onChange} onClear={onClear} />
            <div className="mt-8">
              <button
                onClick={onClose}
                className="w-full bg-foreground py-3 text-[11px] uppercase tracking-[0.2em] text-background transition-colors hover:bg-foreground/90"
              >
                Show results
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ─── Main export ──────────────────────────────────────────────────────────────

interface ProductsPageClientProps {
  products:        Product[];
  title?:          string;
  breadcrumbs?:    { label: string; href: string }[];
  /** Seed the filter panel to reflect server-resolved query params */
  initialFilters?: Partial<ActiveFilters>;
}

export default function ProductsPageClient({
  products,
  title          = "All Products",
  breadcrumbs    = [],
  initialFilters,
}: ProductsPageClientProps) {
  const [filters,    setFilters]      = useState<ActiveFilters>({
    ...EMPTY_FILTERS,
    ...initialFilters,
  });
  const [sort,       setSort]         = useState<SortKey>("newest");
  const [view,       setView]         = useState<ViewMode>("grid");
  const [sortOpen,   setSortOpen]     = useState(false);
  const [filterOpen, setFilterOpen]   = useState(false);
  const [isPending,  startTransition] = useTransition();

  const filtered = useMemo(() => applyFilters(products, filters), [products, filters]);
  const sorted   = useMemo(() => sortProducts(filtered, sort),    [filtered, sort]);

  const activeFilterCount = countActiveFilters(filters);

  const handleFilterChange = useCallback((next: ActiveFilters) => {
    startTransition(() => setFilters(next));
  }, []);

  const handleClearFilters = useCallback(() => {
    startTransition(() => setFilters(EMPTY_FILTERS));
  }, []);

  const handleSort = (key: SortKey) => { setSort(key); setSortOpen(false); };

  const gridCols = view === "list"
    ? ""
    : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4";

  return (
    <div className="w-full min-h-screen bg-background mx-auto max-w-360 px-4 py-8 sm:px-6 lg:py-10">

      {/* ── Page header ───────────────────────────────────────────── */}
      <div className="border-b border-border px-4 pb-6 pt-8 sm:px-6 lg:px-10">
        {breadcrumbs.length > 0 && (
          <nav
            className="mb-3 flex items-center gap-2 text-[10px] uppercase tracking-[0.15em] text-muted-foreground"
            aria-label="Breadcrumb"
          >
            {breadcrumbs.map((crumb, i) => (
              <React.Fragment key={crumb.href}>
                {i > 0 && <span aria-hidden>/</span>}
                <Link href={crumb.href} className="transition-colors hover:text-foreground">
                  {crumb.label}
                </Link>
              </React.Fragment>
            ))}
            <span aria-hidden>/</span>
            <span className="text-foreground">{title}</span>
          </nav>
        )}
        <h1 className="font-serif text-3xl sm:text-4xl">{title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {isPending ? (
            <span className="animate-pulse">Filtering…</span>
          ) : (
            <>
              {sorted.length} {sorted.length === 1 ? "piece" : "pieces"}
              {activeFilterCount > 0 &&
                ` · ${activeFilterCount} filter${activeFilterCount > 1 ? "s" : ""} active`}
            </>
          )}
        </p>
      </div>

      {/* ── Toolbar ───────────────────────────────────────────────── */}
      <div className="sticky top-(--header-height,78px) z-30 flex items-center justify-between gap-3 border-b border-border bg-background/95 px-4 py-3 backdrop-blur-sm sm:px-6 lg:px-10">
        <div className="flex items-center gap-3">
          {/* Mobile filter button */}
          <button
            onClick={() => setFilterOpen(true)}
            className={cn(
              "flex items-center gap-2 border px-3 py-2 text-[10px] uppercase tracking-[0.15em] transition-colors lg:hidden",
              activeFilterCount > 0
                ? "border-foreground bg-foreground text-background"
                : "border-border text-foreground hover:border-foreground/40",
            )}
          >
            <HugeiconsIcon icon={FilterIcon} size={13} color="currentColor" strokeWidth={1.5} />
            Filter
            {activeFilterCount > 0 && (
              <span className="flex h-4 w-4 items-center justify-center bg-background text-[9px] text-foreground">
                {activeFilterCount}
              </span>
            )}
          </button>

          {/* Desktop active filter chips */}
          <div className="hidden flex-wrap items-center gap-2 lg:flex">
            {filters.designers.map((d) => (
              <button key={d}
                onClick={() => handleFilterChange({ ...filters, designers: filters.designers.filter((x) => x !== d) })}
                className="flex items-center gap-1.5 border border-foreground/30 bg-foreground/5 px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] transition-colors hover:border-foreground"
              >
                {d} <HugeiconsIcon icon={Cancel01Icon} size={10} color="currentColor" strokeWidth={2} />
              </button>
            ))}
            {filters.categories.map((c) => (
              <button key={c}
                onClick={() => handleFilterChange({ ...filters, categories: filters.categories.filter((x) => x !== c) })}
                className="flex items-center gap-1.5 border border-foreground/30 bg-foreground/5 px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] transition-colors hover:border-foreground"
              >
                {c} <HugeiconsIcon icon={Cancel01Icon} size={10} color="currentColor" strokeWidth={2} />
              </button>
            ))}
            {filters.isNew && (
              <button onClick={() => handleFilterChange({ ...filters, isNew: false })}
                className="flex items-center gap-1.5 border border-foreground/30 bg-foreground/5 px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] transition-colors hover:border-foreground"
              >
                New arrivals <HugeiconsIcon icon={Cancel01Icon} size={10} color="currentColor" strokeWidth={2} />
              </button>
            )}
            {filters.isSale && (
              <button onClick={() => handleFilterChange({ ...filters, isSale: false })}
                className="flex items-center gap-1.5 border border-foreground/30 bg-foreground/5 px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] transition-colors hover:border-foreground"
              >
                Sale <HugeiconsIcon icon={Cancel01Icon} size={10} color="currentColor" strokeWidth={2} />
              </button>
            )}
            {activeFilterCount > 1 && (
              <button onClick={handleClearFilters}
                className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground underline underline-offset-2 transition-colors hover:text-foreground"
              >
                Clear all
              </button>
            )}
          </div>
        </div>

        {/* Right: sort + view toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <div className="relative">
            <button
              onClick={() => setSortOpen((o) => !o)}
              aria-expanded={sortOpen}
              aria-haspopup="listbox"
              className="flex items-center gap-2 border border-border px-3 py-2 text-[10px] uppercase tracking-[0.15em] transition-colors hover:border-foreground/40"
            >
              <HugeiconsIcon icon={ArrowUpDownIcon} size={13} color="currentColor" strokeWidth={1.5} />
              <span className="hidden sm:inline">
                {SORT_OPTIONS.find((o) => o.value === sort)?.label ?? "Sort"}
              </span>
              <span className="sm:hidden">Sort</span>
            </button>
            <AnimatePresence>
              {sortOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setSortOpen(false)} />
                  <motion.ul
                    role="listbox"
                    initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-full z-50 mt-1 w-44 border border-border bg-background shadow-lg"
                  >
                    {SORT_OPTIONS.map((opt) => (
                      <li key={opt.value} role="option" aria-selected={sort === opt.value}>
                        <button
                          onClick={() => handleSort(opt.value)}
                          className={cn(
                            "block w-full px-4 py-2.5 text-left text-xs transition-colors hover:bg-secondary",
                            sort === opt.value ? "font-medium text-foreground" : "text-muted-foreground",
                          )}
                        >
                          {opt.label}
                        </button>
                      </li>
                    ))}
                  </motion.ul>
                </>
              )}
            </AnimatePresence>
          </div>

          <div className="flex border border-border" role="group" aria-label="View mode">
            <button
              onClick={() => setView("grid")} aria-label="Grid view" aria-pressed={view === "grid"}
              className={cn("flex h-9 w-9 items-center justify-center transition-colors",
                view === "grid" ? "bg-foreground text-background" : "bg-background text-muted-foreground hover:text-foreground")}
            >
              <HugeiconsIcon icon={GridViewIcon} size={15} color="currentColor" strokeWidth={1.5} />
            </button>
            <button
              onClick={() => setView("list")} aria-label="List view" aria-pressed={view === "list"}
              className={cn("flex h-9 w-9 items-center justify-center border-l border-border transition-colors",
                view === "list" ? "bg-foreground text-background" : "bg-background text-muted-foreground hover:text-foreground")}
            >
              <HugeiconsIcon icon={ListViewIcon} size={15} color="currentColor" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>

      {/* ── Body ──────────────────────────────────────────────────── */}
      <div className="flex px-4 sm:px-6 lg:px-10">
        {/* Desktop sidebar */}
        <aside className="hidden w-56 shrink-0 border-r border-border py-8 pr-8 lg:block xl:w-64">
          <FilterPanel
            products={products}
            filters={filters}
            onChange={handleFilterChange}
            onClear={handleClearFilters}
          />
        </aside>

        {/* Content */}
        <main
          className={cn("flex-1 py-8 transition-opacity duration-200 lg:pl-8", isPending && "opacity-50")}
          id="products-grid"
        >
          {sorted.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center gap-4 py-24 text-center"
            >
              <p className="font-serif text-2xl">No results found</p>
              <p className="max-w-xs text-sm text-muted-foreground">
                Try adjusting or clearing your filters to explore more pieces.
              </p>
              <button
                onClick={handleClearFilters}
                className="mt-2 border border-foreground px-6 py-2.5 text-[11px] uppercase tracking-[0.2em] transition-colors hover:bg-foreground hover:text-background"
              >
                Clear filters
              </button>
            </motion.div>
          ) : view === "grid" ? (
            <motion.div layout className={cn("grid gap-x-4 gap-y-10", gridCols)}>
              <AnimatePresence mode="popLayout">
                {sorted.map((product) => (
                  <ProductCardGrid key={product.id} product={product} />
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="flex flex-col">
              <AnimatePresence mode="popLayout">
                {sorted.map((product) => (
                  <ProductCardList key={product.id} product={product} />
                ))}
              </AnimatePresence>
            </div>
          )}
        </main>
      </div>

      <MobileFilterDrawer
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        products={products}
        filters={filters}
        onChange={handleFilterChange}
        onClear={handleClearFilters}
      />
    </div>
  );
}