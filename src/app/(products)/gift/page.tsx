/**
 * app/gift/page.tsx  →  /gift
 */

import type { Metadata }    from "next";
import { resolveGiftRoute } from "@/lib/routes";
import { getProducts }      from "@/lib/fetch";
import ProductsPageClient   from "@/components/product/ProductsPageClient";

const route = resolveGiftRoute([]);

export const metadata: Metadata = {
  title:       `${route.title} | Outfit`,
  description: route.description,
};

export default function GiftPage() {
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