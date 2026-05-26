/**
 * app/products/[gender]/[...segments]/page.tsx
 *
 * Handles:
 *   /products/women/clothing
 *   /products/women/clothing/tops
 *   /products/women/shoes/heels
 *   /products/men/bags/backpacks
 *   … and every other depth-2+ product URL
 */

import { notFound }      from "next/navigation";
import type { Metadata } from "next";
import {
  VALID_GENDERS,
  resolveProductSegmentsRoute,
} from "@/lib/routes";
import { getProducts }           from "@/lib/fetch";
import ProductsPageClient        from "@/components/product/ProductsPageClient";

// ─── Static params ────────────────────────────────────────────────────────────
// Pre-render the top-level category pages for every gender.
// Subcategory pages are handled via ISR (fallback: "blocking").

export function generateStaticParams() {
  const topLevelCategories = [
    "new-in", "clothing", "shoes", "bags",
    "accessories", "jewellery", "designers", "sale",
  ];

  return VALID_GENDERS.flatMap((gender) =>
    topLevelCategories.map((cat) => ({
      gender,
      segments: [cat],
    })),
  );
}

export const dynamicParams = true; // allow unlisted subcategory combos

// ─── Metadata ─────────────────────────────────────────────────────────────────

interface Props {
  params: Promise<{ gender: string; segments: string[] }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { gender, segments } = await params;
  const route = resolveProductSegmentsRoute(gender, segments);
  if (!route) return {};
  return { title: `${route.title} | Outfit`, description: route.description };
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function ProductSegmentsPage({ params }: Props) {
  const { gender, segments } = await params;
  const route = resolveProductSegmentsRoute(gender, segments);
  if (!route) notFound();

  const products = getProducts({
    gender,
    category:    route.filters.category,
    subcategory: route.filters.subcategory,
    isSale:      route.filters.isSale,
  });

  return (
    <main className="mx-auto w-full">
      <ProductsPageClient
        products={products}
        title={route.title}
        breadcrumbs={route.breadcrumbs}
        initialFilters={route.filters.isSale ? { isSale: true } : undefined}
      />
    </main>
  );
}