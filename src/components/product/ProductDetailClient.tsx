"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  PackageIcon,
  ShoppingBag01Icon,
  Tick02Icon,
  FavouriteIcon,
} from "@hugeicons/core-free-icons";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useCartStore, useUIStore, useWishlistStore } from "@/store";
import type { Product, ProductVariant } from "@/types";
import { StarRating } from "./ProductCard";

type ProductDetailClientProps = {
  product: Product;
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatPrice(value: number, currency: string) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

function getDefaultVariant(variants: ProductVariant[]) {
  return variants.find((v) => v.stock > 0) ?? variants[0] ?? null;
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function ProductDetailClient({ product }: ProductDetailClientProps) {
  const [activeImage, setActiveImage] = useState(0);

  const defaultVariant = getDefaultVariant(product.variants);
  const [selectedVariantId, setSelectedVariantId] = useState<string | undefined>(
    defaultVariant?.id,
  );

  // "Added ✓" flash state
  const [added, setAdded] = useState(false);
  const previousQtyRef = useRef(0);   // fix: was never declared

  // ── Store hooks ────────────────────────────────────────────────────────────
  const addItem = useCartStore((s) => s.addItem);
  const setCartOpen = useUIStore((s) => s.setCartOpen);
  const toggleWishlistItem = useWishlistStore((s) => s.toggleItem);
  const isWishlisted = useWishlistStore((s) => s.hasItem(product.id));

  // ── Derived state ──────────────────────────────────────────────────────────
  // fix: declared BEFORE use — previously inStock was referenced before declaration (TDZ)
  const totalStock = product.variants.reduce((sum, v) => sum + v.stock, 0);
  const inStock    = totalStock > 0;

  const selectedVariant = useMemo(
    () =>
      product.variants.find((v) => v.id === selectedVariantId) ?? defaultVariant,
    [defaultVariant, product.variants, selectedVariantId],
  );

  // fix: was `Math.max(0, product - currentQuantity)` — `product` is not a number
  const cartQuantityForVariant = useCartStore(
    (s) =>
      s.items.find((ci) => ci.id === `${product.id}:${selectedVariant?.id}`)
        ?.quantity ?? 0,
  );
  const remainingStock  = Math.max(0, (selectedVariant?.stock ?? 0) - cartQuantityForVariant);
  const hasReachedMax   = remainingStock === 0 && inStock; // in stock but cart is full

  // fix: soldOutLabel / maxStockLabel were referenced but never defined
  const isDisabled    = !inStock || hasReachedMax || !selectedVariant;
  const disabledLabel = !inStock
    ? "Sold out"
    : hasReachedMax
      ? "Maximum quantity reached"
      : "";

  // ── "Added" feedback ───────────────────────────────────────────────────────
  React.useEffect(() => {
    if (cartQuantityForVariant > previousQtyRef.current) {
      setAdded(true);
      const timer = window.setTimeout(() => setAdded(false), 2000);
      previousQtyRef.current = cartQuantityForVariant;
      return () => window.clearTimeout(timer);
    }
    previousQtyRef.current = cartQuantityForVariant;
  }, [cartQuantityForVariant]);

  // ── Handlers ───────────────────────────────────────────────────────────────
  const handleAddToBag = () => {
    if (!selectedVariant || selectedVariant.stock <= 0) return;

    addItem({
      id: `${product.id}:${selectedVariant.id}`,
      product: {
        name:     product.name,
        designer: product.designer,
        price:    selectedVariant.price ?? product.price,
        images:   product.images.map(({ src, alt }) => ({ src, alt })),
      },
      size:  selectedVariant.size,
      color: selectedVariant.color ?? product.color,
      stock: selectedVariant.stock,
    });

    setCartOpen(true);
  };

  const handleWishlistToggle = () =>
    toggleWishlistItem({
      id: product.id,
      product: {
        name: product.name,
        designer: product.designer,
        price: product.price,
        images: product.images.map(({ src, alt }) => ({ src, alt })),
      },
    });

  // ─────────────────────────────────────────────────────────────────────────
  return (
    <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">

      {/* ── Image gallery ─────────────────────────────────────────────────── */}
      <div className="grid gap-4 lg:grid-cols-[88px_minmax(0,1fr)]">
        {/* Thumbnails */}
        <div className="order-2 flex gap-3 overflow-x-auto lg:order-1 lg:flex-col">
          {product.images.map((image, index) => (
            <button
              key={`${image.src}-${index}`}
              type="button"
              onClick={() => setActiveImage(index)}
              className={cn(
                "relative shrink-0 overflow-hidden border bg-muted/40 transition-colors",
                activeImage === index ? "border-foreground" : "border-border",
              )}
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={88}
                height={110}
                className="h-28 w-22 object-cover"
              />
            </button>
          ))}
        </div>

        {/* Main image */}
        <div className="order-1 overflow-hidden bg-muted/30 lg:order-2">
          <Image
            src={product.images[activeImage]?.src ?? product.images[0].src}
            alt={product.images[activeImage]?.alt ?? product.name}
            width={product.images[activeImage]?.width ?? product.images[0].width}
            height={product.images[activeImage]?.height ?? product.images[0].height}
            className="h-auto w-full object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 65vw"
          />
        </div>
      </div>

      {/* ── Info panel ────────────────────────────────────────────────────── */}
      <div className="lg:sticky lg:top-24">
        <div className="border border-border bg-background">
          <div className="flex flex-col gap-6 p-6 sm:p-8">

            {/* Designer + badges */}
            <div className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              <span>{product.designer}</span>
              {product.isNew && (
                <span className="border border-primary/30 bg-primary/10 px-2 py-1 text-primary">
                  New
                </span>
              )}
              {product.isSale && (
                <span className="border border-foreground/20 px-2 py-1 text-foreground">
                  Sale
                </span>
              )}
            </div>

            {/* Name + price + rating + description */}
            <div className="space-y-3">
              <h1 className="font-heading text-3xl leading-tight sm:text-4xl">
                {product.name}
              </h1>
              <div className="flex flex-wrap items-center gap-4">
                <p className="text-2xl font-medium">
                  {formatPrice(product.price, product.currency)}
                </p>
                {product.originalPrice && product.originalPrice > product.price && (
                  <p className="text-sm text-muted-foreground line-through">
                    {formatPrice(product.originalPrice, product.currency)}
                  </p>
                )}
              </div>
              {product.rating !== undefined && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <StarRating rating={product.rating} />
                  <span>
                    {product.rating.toFixed(1)}
                    {product.reviewCount ? ` · ${product.reviewCount} reviews` : ""}
                  </span>
                </div>
              )}
              {product.description && (
                <p className="max-w-xl text-sm leading-7 text-muted-foreground">
                  {product.description}
                </p>
              )}
            </div>

            {/* Colour / item number / availability */}
            <div className="grid gap-4 border-y border-border py-5 text-sm">
              <div className="flex items-center justify-between gap-4">
                <span className="text-muted-foreground">Colour</span>
                <span className="text-right">
                  {product.color}
                  {product.colorName ? ` · ${product.colorName}` : ""}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-muted-foreground">Item number</span>
                <span>{product.itemNumber ?? "Available on request"}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-muted-foreground">Availability</span>
                <span className={cn("font-medium", inStock ? "text-emerald-700" : "text-destructive")}>
                  {inStock ? "In stock" : "Sold out"}
                </span>
              </div>
            </div>

            {/* Size selector */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  Select size
                </p>
                {selectedVariant && (
                  <p className="text-xs text-muted-foreground">
                    {selectedVariant.stock > 0
                      ? `${selectedVariant.stock} left`
                      : "Currently unavailable"}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => {
                  const isSelected  = selectedVariant?.id === variant.id;
                  const isSoldOut   = variant.stock <= 0;

                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      disabled={isSoldOut}
                      className={cn(
                        "min-w-16 border px-3 py-2 text-sm transition-colors",
                        isSelected
                          ? "border-foreground bg-foreground text-background"
                          : "border-border bg-background text-foreground hover:border-foreground/50",
                        isSoldOut && "cursor-not-allowed border-border/60 text-muted-foreground/50 line-through",
                      )}
                    >
                      {variant.size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ── CTA section ─────────────────────────────────────────────── */}
            <div className="grid gap-3">

              {/* Out-of-stock banner — shown above the buttons */}
              <AnimatePresence>
                {!inStock && (
                  <motion.div
                    key="oos-banner"
                    initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                    animate={{ opacity: 1, height: "auto", marginBottom: 4 }}
                    exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="flex items-start gap-3 border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
                      <span aria-hidden className="mt-px shrink-0 text-base leading-none">✕</span>
                      <div className="space-y-0.5">
                        <p className="font-medium">This item is currently sold out</p>
                        <p className="text-xs text-destructive/70">
                          Save it to your wishlist and we&apos;ll let you know when it&apos;s back.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
                {hasReachedMax && inStock && (
                  <motion.div
                    key="max-banner"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="border border-rose-400/25 bg-rose-50 px-4 py-3 text-xs text-rose-600">
                      You&apos;ve reached the maximum quantity available for this item.
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Button row — Add to Bag (or Add to Wishlist when OOS) */}
              <div className="grid gap-2">
                {inStock ? (
                  /* ── In stock: primary Add to Bag ── */
                  <Button
                    onClick={handleAddToBag}
                    disabled={isDisabled}
                    aria-label={
                      isDisabled
                        ? `${product.name} — ${disabledLabel.toLowerCase()}`
                        : `Add ${product.name} to bag`
                    }
                    className={cn(
                      "h-12 w-full gap-2 text-sm uppercase tracking-widest transition-all duration-300",
                      added
                        ? "bg-emerald-600 text-white hover:bg-emerald-600"
                        : "bg-primary text-primary-foreground hover:bg-primary/90",
                      isDisabled && "hover:cursor-not-allowed! opacity-50",
                    )}
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {added ? (
                        <motion.span
                          key="added"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.2 }}
                          className="flex items-center gap-2"
                        >
                          <HugeiconsIcon icon={Tick02Icon} size={15} color="currentColor" strokeWidth={2} />
                          Added to bag
                        </motion.span>
                      ) : (
                        <motion.span
                          key="idle"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.2 }}
                          className="flex items-center gap-2"
                        >
                          <HugeiconsIcon icon={ShoppingBag01Icon} size={15} color="currentColor" strokeWidth={1.5} />
                          Add to bag
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </Button>
                ) : (
                  /* ── Out of stock: primary becomes Add to Wishlist ── */
                  <Button
                    onClick={handleWishlistToggle}
                    aria-label={
                      isWishlisted
                        ? `Remove ${product.name} from wishlist`
                        : `Add ${product.name} to wishlist`
                    }
                    className={cn(
                      "h-12 w-full gap-2 text-sm uppercase tracking-widest transition-all duration-300",
                      isWishlisted
                        ? "bg-primary text-primary-foreground"
                        : "border border-primary bg-transparent text-primary hover:bg-primary/5",
                    )}
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {isWishlisted ? (
                        <motion.span
                          key="wishlisted"
                          initial={{ opacity: 0, scale: 0.85 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.85 }}
                          transition={{ duration: 0.2 }}
                          className="flex items-center gap-2"
                        >
                          <HugeiconsIcon icon={FavouriteIcon} size={15} color="currentColor" strokeWidth={1.5} />
                          Saved to wishlist
                        </motion.span>
                      ) : (
                        <motion.span
                          key="not-wishlisted"
                          initial={{ opacity: 0, scale: 0.85 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.85 }}
                          transition={{ duration: 0.2 }}
                          className="flex items-center gap-2"
                        >
                          <HugeiconsIcon icon={FavouriteIcon} size={15} color="currentColor" strokeWidth={1.5} />
                          Add to wishlist
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </Button>
                )}

                {/* Secondary wishlist button — only shown when in stock */}
                {inStock && (
                  <Button
                    variant="outline"
                    onClick={handleWishlistToggle}
                    aria-label={
                      isWishlisted
                        ? `Remove ${product.name} from wishlist`
                        : `Save ${product.name} to wishlist`
                    }
                    className={cn(
                      "h-12 w-full gap-2 border text-sm uppercase tracking-widest transition-all duration-200",
                      isWishlisted
                        ? "border-primary/40 bg-primary/5 text-primary"
                        : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground",
                    )}
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {isWishlisted ? (
                        <motion.span
                          key="saved"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center gap-2"
                        >
                          <HugeiconsIcon icon={FavouriteIcon} size={14} color="currentColor" strokeWidth={1.5} />
                          Saved
                        </motion.span>
                      ) : (
                        <motion.span
                          key="save"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center gap-2"
                        >
                          <HugeiconsIcon icon={FavouriteIcon} size={14} color="currentColor" strokeWidth={1.5} />
                          Save to wishlist
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </Button>
                )}
              </div>

              {/* Trust signals */}
              <div className="grid gap-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <HugeiconsIcon icon={Tick02Icon} size={14} color="currentColor" strokeWidth={1.8} />
                  <span>Free returns within 14 days</span>
                </div>
                <div className="flex items-center gap-2">
                  <HugeiconsIcon icon={PackageIcon} size={14} color="currentColor" strokeWidth={1.8} />
                  <span>Carefully packed with premium presentation</span>
                </div>
              </div>
            </div>

            {/* Accordions */}
            <Accordion type="multiple" className="border-t border-border pt-2">
              <AccordionItem value="details">
                <AccordionTrigger className="py-4 text-[11px] uppercase tracking-[0.18em]">
                  Product details
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-4 text-sm text-muted-foreground">
                    {product.features?.length ? (
                      <div className="grid gap-3">
                        {product.features.map((feature) => (
                          <div
                            key={`${feature.name}-${feature.value}`}
                            className="grid grid-cols-[120px_1fr] gap-3"
                          >
                            <span className="text-foreground">{feature.name}</span>
                            <span>{feature.value}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p>No additional details available.</p>
                    )}
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="materials">
                <AccordionTrigger className="py-4 text-[11px] uppercase tracking-[0.18em]">
                  Composition and care
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-3 text-sm text-muted-foreground">
                    {product.materials?.length ? (
                      <ul className="space-y-2">
                        {product.materials.map((material) => (
                          <li key={material}>{material}</li>
                        ))}
                      </ul>
                    ) : (
                      <p>Material information not available.</p>
                    )}
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="includes">
                <AccordionTrigger className="py-4 text-[11px] uppercase tracking-[0.18em]">
                  Included with your order
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-3 text-sm text-muted-foreground">
                    {product.includes?.length ? (
                      <ul className="space-y-2">
                        {product.includes.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ) : (
                      <p>No extra inclusions listed for this piece.</p>
                    )}
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

          </div>
        </div>
      </div>
    </section>
  );
}
