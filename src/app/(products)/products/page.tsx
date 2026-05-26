// app/products/page.tsx

import { Metadata } from "next";
import { getProducts } from "@/lib/fetch";
import ProductsPageClient from "@/components/product/ProductsPageClient";

interface SearchParams {
  category?: string;
  designer?: string;
  new?: string; // ?new=true
  sale?: string; // ?sale=true
  minPrice?: string;
  maxPrice?: string;
}

interface PageProps {
  searchParams: Promise<SearchParams>;
}

// ─── Metadata ─────────────────────────────────────────────────────────────────

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const params = await searchParams;
  const title = resolveTitle(params);
  return {
    title: `${title} | Outfit`,
    description: `Shop ${title.toLowerCase()} — luxury fashion from over 200 international designers.`,
  };
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function resolveTitle(params: SearchParams): string {
  if (params.new === "true") return "New Arrivals";
  if (params.sale === "true") return "Sale";
  if (params.category) return params.category;
  if (params.designer) return params.designer;
  return "All Products";
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function ProductsPage({ searchParams }: PageProps) {
  const params = await searchParams;

  const isNew = params.new === "true";
  const isSale = params.sale === "true";

  const products = getProducts({
    isNew: isNew || undefined,
    isSale: isSale || undefined,
    category: params.category,
    designer: params.designer,
    minPrice: params.minPrice ? Number(params.minPrice) : undefined,
    maxPrice: params.maxPrice ? Number(params.maxPrice) : undefined,
  });

  const title = resolveTitle(params);

  // ── Breadcrumbs ─────────────────────────────────────────────────
  // Do NOT include the current page title here —
  // ProductsPageClient appends it automatically as the last crumb.
  const breadcrumbs = [
    { label: "Home", href: "/" },
    ...(params.category ? [{ label: "Category", href: "/products" }] : []),
    ...(params.designer ? [{ label: "Designers", href: "/designers" }] : []),
    // isNew / isSale need no extra parent crumb — "Home / New Arrivals" is enough
  ];

  // ── Initial filter state ────────────────────────────────────────
  // Passed to ProductsPageClient so the sidebar reflects the active
  // server-side filters (e.g. "On sale" checkbox is pre-checked).
  const initialFilters = {
    isNew,
    isSale,
    ...(params.category ? { categories: [params.category] } : {}),
    ...(params.designer ? { designers: [params.designer] } : {}),
    ...(params.minPrice ? { minPrice: Number(params.minPrice) } : {}),
    ...(params.maxPrice ? { maxPrice: Number(params.maxPrice) } : {}),
  };

  return (
    <ProductsPageClient
      products={products}
      title={title}
      breadcrumbs={breadcrumbs}
      initialFilters={initialFilters}
    />
  );
}
