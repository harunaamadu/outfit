// app/designers/[slug]/page.tsx

import { notFound } from "next/navigation";
import { mockProducts } from "@/data/mock-products";
import { getProductsByDesignerSlug } from "@/lib/fetch";
import ProductsPageClient from "@/components/product/ProductsPageClient";

export function generateStaticParams() {
  const slugs = [...new Set(mockProducts.map((p) => p.designerSlug))];
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const products = getProductsByDesignerSlug(slug);
  const designer = products[0]?.designer ?? slug;

  return {
    title: `${designer} | Outfit`,
    description: `Shop ${designer} at Outfit.`,
  };
}

interface PageProps {
  params: Promise<{ slug: string }>; // ← Promise in Next.js 15
}

export default async function DesignerPage({ params }: PageProps) {
  const { slug } = await params; // ← must await before accessing
  const products = getProductsByDesignerSlug(slug);

  if (!products.length) notFound();

  return (
    <ProductsPageClient
      products={products}
      title={products[0].designer}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Designers", href: "/designers" },
      ]}
    />
  );
}
