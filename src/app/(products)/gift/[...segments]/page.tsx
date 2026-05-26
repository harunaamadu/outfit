/**
 * app/gift/[...segments]/page.tsx
 *
 * Handles:
 *   /gift/for-her
 *   /gift/for-him
 *   /gift/for-her/bags
 *   /gift/gift-cards
 */

import type { Metadata }    from "next";
import { resolveGiftRoute } from "@/lib/routes";
import { getProducts }      from "@/lib/fetch";
import ProductsPageClient   from "@/components/product/ProductsPageClient";

interface Props {
  params: Promise<{ segments: string[] }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { segments } = await params;
  const route        = resolveGiftRoute(segments);
  return { title: `${route.title} | Outfit`, description: route.description };
}

export default async function GiftSegmentsPage({ params }: Props) {
  const { segments } = await params;
  const route        = resolveGiftRoute(segments);

  // Gift pages don't have a dedicated filter yet — extend getProducts
  // with a "gender" or "tag" param once your data supports it.
  const products = getProducts({});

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