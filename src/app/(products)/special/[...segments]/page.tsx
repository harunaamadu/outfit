/**
 * app/special/[...segments]/page.tsx
 *
 * Handles:
 *   /special/capsule-collections
 *   /special/sustainability
 */

import type { Metadata }       from "next";
import { resolveSpecialRoute } from "@/lib/routes";
import { getProducts }         from "@/lib/fetch";
import ProductsPageClient      from "@/components/product/ProductsPageClient";

interface Props {
  params: Promise<{ segments: string[] }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { segments } = await params;
  const route        = resolveSpecialRoute(segments);
  return { title: `${route.title} | Outfit`, description: route.description };
}

export default async function SpecialSegmentsPage({ params }: Props) {
  const { segments } = await params;
  const route        = resolveSpecialRoute(segments);
  const products     = getProducts({});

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