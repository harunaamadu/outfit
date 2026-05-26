import Link from "next/link";
import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { Reveal } from "@/components/animations/reveal";
import { getDesignerCollections } from "@/lib/fetch";
import { WEBSITE_NAME } from "@/data/navigation";

const collectionBackgrounds: Record<string, string> = {
  "maison-elara":
    "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=1400&q=80&auto=format&fit=crop",
  "atelier-voss":
    "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=1400&q=80&auto=format&fit=crop",
  "studio-k":
    "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=1400&q=80&auto=format&fit=crop",
  "forme-studio":
    "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=1400&q=80&auto=format&fit=crop",
};

const collections = getDesignerCollections();

function CollectionCard({
  designer,
  designerSlug,
  productCount,
  featuredProduct,
}: ReturnType<typeof getDesignerCollections>[number]) {
  const backgroundImage =
    collectionBackgrounds[designerSlug] ?? featuredProduct.images[0]?.src;
  const href = `/designers/${designerSlug}`;

  return (
    <Reveal as="article" className="group h-full" distance={20} duration={0.6}>
      <Link
        href={href}
        className="relative flex min-h-96 overflow-hidden md:min-h-128"
      >
        <Image
          src={backgroundImage}
          alt={`${designer} collection background`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-linear-to-t from-black via-black/40 to-black/5" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.22),transparent_45%)]" />

        <div className="relative z-10 flex w-full flex-col justify-between p-6 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <span className="border border-white/20 bg-white/10 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-white/80 backdrop-blur-sm">
              {featuredProduct.category}
            </span>
            <span className="text-[11px] uppercase tracking-[0.28em] text-white/55">
              {String(productCount).padStart(2, "0")} pieces
            </span>
          </div>

          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <p className="text-sm uppercase tracking-[0.28em] text-white/60">
                Signature {WEBSITE_NAME}
              </p>
              <h3 className="max-w-xl font-heading text-4xl font-light leading-none text-white md:text-5xl">
                {designer}
              </h3>
              <p className="max-w-md text-sm leading-6 text-white/72 md:text-base">
                Featuring {featuredProduct.name.toLowerCase()} and more from the {featuredProduct.category.toLowerCase()} collection.
              </p>
            </div>

            <div className="flex items-center gap-3 text-white">
              <span className="text-xs uppercase tracking-[0.28em] text-white/80">
                Shop collection
              </span>
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                size={18}
                color="currentColor"
                strokeWidth={1.5}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </div>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

const Collections = () => {
  return (
    <section className="w-full min-h-full">
      <div className="max-w-360 mx-auto flex w-full flex-col gap-8 px-4 py-8 md:gap-10 md:px-8 md:py-12">
        <div className="grid gap-6 md:grid-cols-2 xl:gap-8">
          {collections.map((collection) => (
            <CollectionCard
              key={collection.designerSlug}
              {...collection}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Collections;
