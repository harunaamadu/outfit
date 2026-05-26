/**
 * app/sale/page.tsx
 *
 * Handles: /sale
 */

import type { Metadata }      from "next";
import { resolveSaleRoute }   from "@/lib/routes";
import { getProducts }        from "@/lib/fetch";
import ProductsPageClient     from "@/components/product/ProductsPageClient";

const route = resolveSaleRoute([]);

export const metadata: Metadata = {
  title:       `${route.title} | Outfit`,
  description: route.description,
};

export default function SalePage() {
  const products = getProducts({ isSale: true });

  return (
    <main className="mx-auto w-full">
      <ProductsPageClient
        products={products}
        title={route.title}
        breadcrumbs={route.breadcrumbs}
        initialFilters={{ isSale: true }}
      />
    </main>
  );
}