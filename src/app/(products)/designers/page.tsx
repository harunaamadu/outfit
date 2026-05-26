// app/designers/page.tsx

import { getDesignerCollections } from "@/lib/fetch";
import ProductsPageClient from "@/components/product/ProductsPageClient";

export const metadata = {
  title: "Designers | Outfit",
  description: "Browse all designers available at Outfit.",
};

export default function DesignersPage() {
  const collections = getDesignerCollections();

  return (
    <ProductsPageClient
      products={collections.flatMap((c) => c.products)}
      title="Designers"
      breadcrumbs={[{ label: "Home", href: "/" }]}
    />
  );
}
