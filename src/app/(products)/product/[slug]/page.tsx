import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductGrid from "@/components/product/ProductGrid";
import { getProductBySlug, getProducts } from "@/lib/fetch";
import ProductDetailClient from "@/components/product/ProductDetailClient";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

function getRelatedProducts(slug: string) {
  const product = getProductBySlug(slug);

  if (!product) {
    return [];
  }

  const sameDesigner = getProducts({ designer: product.designer }).filter(
    (item) => item.slug !== slug,
  );

  const sameCategory = getProducts({ category: product.category }).filter(
    (item) =>
      item.slug !== slug &&
      item.designerSlug !== product.designerSlug &&
      !sameDesigner.some((match) => match.id === item.id),
  );

  return [...sameDesigner, ...sameCategory].slice(0, 4);
}

export function generateStaticParams() {
  return getProducts().map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found",
      description: "The requested product could not be found.",
    };
  }

  return {
    title: product.seo.title || product.name,
    description: product.seo.description || product.description,
    keywords: product.seo.keywords,
    openGraph: {
      title: product.seo.title || product.name,
      description: product.seo.description || product.description,
      images: product.images[0]
        ? [
            {
              url: product.images[0].src,
              width: product.images[0].width,
              height: product.images[0].height,
              alt: product.images[0].alt,
            },
          ]
        : undefined,
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(slug);

  return (
    <main className="mx-auto flex w-full max-w-360 flex-col gap-16 px-4 py-8 sm:px-6 lg:py-10">
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-muted-foreground"
      >
        <Link href="/" className="transition-colors hover:text-foreground">
          Home
        </Link>
        <span>/</span>
        <Link
          href="/products"
          className="transition-colors hover:text-foreground"
        >
          Products
        </Link>
        <span>/</span>
        <span className="text-foreground">{product.designer}</span>
      </nav>

      <ProductDetailClient
        product={product}
      />

      {relatedProducts.length > 0 ? (
        <section className="flex flex-col gap-6 border-t border-border pt-10">
          <div className="flex flex-col gap-2">
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              More to explore
            </p>
            <h2 className="font-heading text-2xl">Related pieces</h2>
            <p className="max-w-2xl text-sm text-muted-foreground">
              A few more styles from the same world as this piece.
            </p>
          </div>

          <ProductGrid
            products={relatedProducts}
            defaultCols={4}
            showControls={false}
            showCount={false}
          />
        </section>
      ) : null}
    </main>
  );
}
