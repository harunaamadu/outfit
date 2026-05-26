/**
 * app/special/page.tsx  →  /special
 */

import type { Metadata }       from "next";
import { resolveSpecialRoute } from "@/lib/routes";
import { getProducts }         from "@/lib/fetch";
import ProductsPageClient      from "@/components/product/ProductsPageClient";

const route = resolveSpecialRoute([]);

export const metadata: Metadata = {
  title:       `${route.title} | Outfit`,
  description: route.description,
};

export default function SpecialPage() {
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