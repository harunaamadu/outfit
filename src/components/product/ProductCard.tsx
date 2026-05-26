"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  FavouriteIcon,
  ShoppingBag01Icon,
  StarIcon,
} from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
import { Product } from "@/types";
import { Button } from "../ui/button";
import { CartProduct, useCartStore } from "@/store";
import { Reveal } from "../animations/reveal";

// ─── Types ─────────────────────────────────────────────────────────────────────

interface ProductCardProps extends Product {
  onQuickView?: (slug: string) => void;
  className?: string;
  delay?: number;
  /** Cart item — built from product data by the parent (ProductGrid) */
  item: Omit<CartProduct, "quantity">;
  inStock?: boolean;
  addedLabel?: string;
  soldOutLabel?: string;
  maxStockLabel?: string;
}

// ─── Star rating ───────────────────────────────────────────────────────────────

export function StarRating({ rating, count }: { rating: number; count?: number }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <HugeiconsIcon
            key={i}
            icon={StarIcon}
            size={10}
            strokeWidth={i < Math.floor(rating) ? 0 : 1.5}
            className={
              i < Math.floor(rating)
                ? "text-amber-400 fill-amber-400"
                : "text-primary"
            }
            color="currentColor"
          />
        ))}
      </div>
      
      {count !== undefined && (
        <span className="text-[8px] text-muted-foreground tracking-wide">
          ({count})
        </span>
      )}
    </div>
  );
}

// ─── Size strip ────────────────────────────────────────────────────────────────

function SizeStrip({ variants }: { variants: Product["variants"] }) {
  // Only show in-stock sizes
  const available = variants.filter((v) => v.stock > 0);
  if (available.length === 0) return null;

  return (
    <div className="absolute bottom-0 left-0 w-full translate-y-full bg-background/95 backdrop-blur-sm group-hover:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] flex items-center gap-3 px-4 py-3 pointer-events-none">
      {available.map((v) => (
        <span
          key={v.id}
          className="text-[10px] tracking-widest uppercase text-foreground/60 font-light"
        >
          {v.size}
        </span>
      ))}
    </div>
  );
}

// ─── Badges ────────────────────────────────────────────────────────────────────

function Badges({
  isNew,
  isSale,
  discount,
}: Pick<Product, "isNew" | "isSale" | "discount">) {
  if (!isNew && !isSale) return null;

  return (
    <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 pointer-events-none">
      {isNew && (
        <span className="px-2 py-0.5 text-[9px] tracking-[0.2em] uppercase font-medium bg-primary text-primary-foreground">
          New
        </span>
      )}
      {isSale && discount && (
        <span className="px-2 py-0.5 text-[9px] tracking-[0.2em] uppercase font-medium bg-destructive text-white">
          −{discount}%
        </span>
      )}
    </div>
  );
}

// ─── Main component ────────────────────────────────────────────────────────────

const ProductCard = ({
  // Product fields
  id,
  slug,
  name,
  category,
  designer,
  designerSlug,
  price,
  originalPrice,
  currency,
  images,
  variants,
  isNew,
  isSale,
  discount,
  rating,
  reviewCount,

  // Component props
  onQuickView,
  className,
  delay = 0,

  // Cart props
  item,
  inStock = true,
  addedLabel = "Added",
  soldOutLabel = "Sold Out",
  maxStockLabel = "Max",
}: ProductCardProps) => {
  const [isWishlisted, setIsWishlisted] = React.useState(false);
  const [added, setAdded] = React.useState(false);
  const previousQtyRef = React.useRef(0);

  const addItem = useCartStore((s) => s.addItem);
  const currentQuantity = useCartStore(
    (s) => s.items.find((ci) => ci.id === item.id)?.quantity ?? 0
  );

  const remainingStock = Math.max(0, item.stock - currentQuantity);
  const hasReachedMaxStock = remainingStock === 0;
  // inStock refers to whether the product has any variants in stock at all
  const isDisabled = !inStock || hasReachedMaxStock;
  const disabledLabel = !inStock ? soldOutLabel : maxStockLabel;

  // Show "Added ✓" feedback when quantity increases
  React.useEffect(() => {
    if (currentQuantity > previousQtyRef.current) {
      setAdded(true);
      const timer = window.setTimeout(() => setAdded(false), 2000);
      previousQtyRef.current = currentQuantity;
      return () => window.clearTimeout(timer);
    }
    previousQtyRef.current = currentQuantity;
  }, [currentQuantity]);

  const primaryImage = images[0];
  const hoverImage = images[1] ?? images[0]; // fall back gracefully

  const handleWishlist = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setIsWishlisted((prev) => !prev);
  };

  const handleAddToBag = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault(); // prevent Link navigation
    if (isDisabled) return;
    addItem({ ...item, quantity: 1 });
  };

  const productHref = `/product/${slug}`;

  return (
    <Reveal as="article" delay={delay} duration={0.55} distance={14} direction="up" className={cn("relative group", className)}>
      {/* ── Badges ── */}
      <Badges isNew={isNew} isSale={isSale} discount={discount} />

      {/* ── Image block ── */}
      <Link
        href={productHref}
        className="relative block w-full aspect-3/4 overflow-hidden bg-accent/30"
        aria-label={`View ${name} by ${designer}`}
        tabIndex={0}
      >
        {/* Primary image */}
        <Image
          src={primaryImage.src}
          alt={primaryImage.alt || name}
          width={primaryImage.width}
          height={primaryImage.height}
          className="object-cover absolute inset-0 w-full h-full group-hover:opacity-0 group-hover:scale-105 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
          sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
          priority={false}
        />

        {/* Hover image */}
        <Image
          src={hoverImage.src}
          alt={hoverImage.alt || name}
          width={hoverImage.width}
          height={hoverImage.height}
          className="object-cover absolute inset-0 w-full h-full opacity-0 scale-105 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
          sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
        />

        {/* Available sizes strip */}
        <SizeStrip variants={variants} />

        {/* ── Wishlist button ── */}
        <Button
          variant="ghost"
          size="icon-lg"
          onClick={handleWishlist}
          className={cn(
            "absolute top-3 right-3 z-20",
            "bg-background/50 backdrop-blur-sm",
            "hover:bg-background/80 transition-all duration-300",
            "translate-x-full opacity-0",
            "group-hover:translate-x-0 group-hover:opacity-100",
            "ease-[cubic-bezier(0.32,0.72,0,1)]",
            // Always visible when wishlisted
            isWishlisted && "translate-x-0 opacity-100"
          )}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={isWishlisted}
        >
          <HugeiconsIcon
            icon={FavouriteIcon}
            size={14}
            color="currentColor"
            strokeWidth={isWishlisted ? 0 : 1.5}
            className={isWishlisted ? "fill-rose-500 text-rose-500" : "fill-transparent"}
          />
        </Button>

        {/* ── Add to bag button ── */}
        <Button
          variant="ghost"
          size="icon-lg"
          onClick={handleAddToBag}
          disabled={isDisabled}
          aria-label={
            isDisabled
              ? `${name} — ${disabledLabel.toLowerCase()}`
              : `Add ${name} to bag`
          }
          className={cn(
            "absolute top-[calc(0.75rem+2.5rem+0.5rem)] right-3 z-20",
            "backdrop-blur-sm transition-all duration-300",
            "translate-x-full opacity-0",
            "group-hover:translate-x-0 group-hover:opacity-100",
            "ease-[cubic-bezier(0.32,0.72,0,1)]",
            isDisabled
              ? "bg-neutral-200/40 cursor-not-allowed text-foreground/30"
              : added
              ? "bg-emerald-500/15 text-emerald-600 hover:bg-emerald-500/20"
              : "bg-primary text-primary-foreground hover:bg-primary/90"
          )}
        >
          {added ? (
            <motion.span
              key="added"
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex items-center gap-1 text-xs"
            >
              <span aria-hidden>✓</span>
            </motion.span>
          ) : (
            <HugeiconsIcon
              icon={ShoppingBag01Icon}
              size={13}
              color="currentColor"
              strokeWidth={1.5}
            />
          )}
        </Button>
      </Link>

      {/* ── Meta ── */}
      <div className="flex flex-col gap-1.5 pt-3 px-0.5">
        {rating !== undefined && (
          <StarRating rating={rating} count={reviewCount} />
        )}

        {/* Designer */}
        <Link
          href={`/designers/${designerSlug}`}
          className="text-[10px] tracking-[0.15em] uppercase text-foreground/80 hover:text-foreground hover:underline underline-offset-2 transition-colors font-light"
          tabIndex={-1}
        >
          {designer}
        </Link>

        {/* Product name */}
        <Link href={productHref}>
          <h3 className="font-heading text-sm font-medium leading-snug line-clamp-2 hover:text-primary/70 transition-colors duration-200">
            {name}
          </h3>
        </Link>

        {/* Price row */}
        <div className="flex items-center gap-2 mt-0.5">
          <span className="relative text-sm font-medium">
            GH₵ {price.toLocaleString("en-GH", { minimumFractionDigits: 2 })}
            {/* Hover underline sweep */}
            <span className="absolute bottom-0 left-0 h-px w-0 bg-primary group-hover:w-full transition-all duration-300 delay-100 ease-[cubic-bezier(0.32,0.72,0,1)]" />
          </span>
          {originalPrice && originalPrice > price && (
            <span className="text-xs text-primary line-through">
              GH₵ {originalPrice.toLocaleString("en-GH", { minimumFractionDigits: 2 })}
            </span>
          )}
        </div>
      </div>
    </Reveal>
  );
};

export default ProductCard;