/**
 * app/products/[gender]/page.tsx
 *
 * Handles:
 *   /products/women
 *   /products/men
 *   /products/kids
 */

import { notFound }      from "next/navigation";
import type { Metadata } from "next";
import { VALID_GENDERS, resolveGenderRoute } from "@/lib/routes";
import { getProducts }                       from "@/lib/fetch";
import ProductsPageClient                    from "@/components/product/ProductsPageClient";

// ─── Static params ────────────────────────────────────────────────────────────

export function generateStaticParams() {
  return VALID_GENDERS.map((gender) => ({ gender }));
}

// ─── Metadata ─────────────────────────────────────────────────────────────────

interface Props { params: Promise<{ gender: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { gender } = await params;
  const route      = resolveGenderRoute(gender);
  if (!route) return {};
  return { title: `${route.title} | Outfit`, description: route.description };
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function GenderPage({ params }: Props) {
  const { gender } = await params;
  const route      = resolveGenderRoute(gender);
  if (!route) notFound();

  const products = getProducts({ gender });

  return (
    <main className="mx-auto w-full">
      <ProductsPageClient
        products={products}
        title={route.title}
        breadcrumbs={route.breadcrumbs}
      />
    </main>
  );
}