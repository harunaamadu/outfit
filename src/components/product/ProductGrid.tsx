"use client";

import * as React from "react";
import { Skeleton } from "../ui/skeleton";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { LayoutGridIcon, Menu01Icon } from "@hugeicons/core-free-icons";
import ProductCard from "./ProductCard";
import { Product } from "@/types";
import { Reveal } from "../animations/reveal";
import { Button } from "../ui/button";

// ─── Types ─────────────────────────────────────────────────────────────────────

type GridCols = 2 | 3 | 4;

interface ProductGridProps {
  products?: Product[];
  isLoading?: boolean;
  skeletonCount?: number;
  className?: string;
  defaultCols?: GridCols;
  showControls?: boolean;
  showCount?: boolean;
}

// ─── Helpers ───────────────────────────────────────────────────────────────────

const COL_CLASSES: Record<GridCols, string> = {
  2: "grid-cols-2",
  3: "grid-cols-2 md:grid-cols-3",
  4: "grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
};

/** Derives total available stock from a product's variants */
function getTotalStock(product: Product): number {
  return product.variants.reduce((sum, v) => sum + v.stock, 0);
}

/** True if at least one variant has stock > 0 */
function isProductInStock(product: Product): boolean {
  return product.variants.some((v) => v.stock > 0);
}

// ─── Skeleton ──────────────────────────────────────────────────────────────────

function ProductSkeleton() {
  return (
    <div className="flex flex-col gap-3 cursor-not-allowed">
      <Skeleton className="w-full aspect-3/4 rounded-none" />
      <div className="flex flex-col gap-2 px-0.5">
        <Skeleton className="h-2 w-16 rounded-none" />
        <Skeleton className="h-3.5 w-3/5 rounded-none" />
        <Skeleton className="h-3 w-1/3 rounded-none" />
      </div>
    </div>
  );
}

// ─── Column toggle button ──────────────────────────────────────────────────────

function ColBtn({
  active,
  onClick,
  label,
  children,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Button
      variant={`ghost`}
      onClick={onClick}
      aria-label={label}
      aria-pressed={active}
      className={cn(
        "relative w-8 h-8 flex items-center justify-center transition-all duration-200 hover:text-primary",
        active ? "text-primary" : "text-primary/50",
      )}
    >
      {active && (
        <motion.span
          layoutId="col-active-indicator"
          className="absolute inset-0 bg-primary/6 border border-primary"
          transition={{ type: "spring", stiffness: 380, damping: 34 }}
        />
      )}
      <span className="relative z-10">{children}</span>
    </Button>
  );
}

function TwoColIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
    >
      <text
        x="12"
        y="16"
        textAnchor="middle"
        fontSize="10"
        fontFamily="Arial, sans-serif"
        fill="currentColor"
        fontWeight="600"
      >
        2×2
      </text>
    </svg>
  );
}

// ─── Main component ────────────────────────────────────────────────────────────

const ProductGrid = ({
  products,
  isLoading = false,
  skeletonCount = 8,
  className,
  defaultCols = 4,
  showControls = true,
  showCount = true,
}: ProductGridProps) => {
  const [columns, setColumns] = React.useState<GridCols>(defaultCols);

  const isDataLoading = isLoading || !products;
  const count = products?.length ?? 0;

  return (
    <div className={cn("flex flex-col gap-5 w-full", className)}>
      {/* ── Toolbar ── */}
      {(showControls || showCount) && (
        <div className="flex items-center justify-between py-3 border-y border-primary/8">
          {/* Item count */}
          <div className="text-xs min-w-25 text-muted-foreground">
            {showCount && !isDataLoading && (
              <motion.p
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                className="tracking-[0.12em] uppercase font-light"
              >
                <motion.span
                  key={count}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className=" text-muted-foreground font-medium"
                >
                  {count}
                </motion.span>{" "}
                {count === 1 ? "item" : "items"}
              </motion.p>
            )}
            {showCount && isDataLoading && (
              <Skeleton className="h-3 w-20 rounded-none" />
            )}
          </div>

          {/* Decorative divider */}
          <div className="hidden md:flex items-center gap-2.5 text-primary/15">
            <span className="w-12 h-px bg-current" />
            <span className="text-[9px] tracking-[0.25em] uppercase font-light text-primary/25">
              View
            </span>
            <span className="w-12 h-px bg-current" />
          </div>

          {/* Column toggles */}
          {showControls && (
            <div className="flex items-center gap-1">
              <ColBtn
                active={columns === 2}
                onClick={() => setColumns(2)}
                label="2-column layout"
              >
                <TwoColIcon />
              </ColBtn>
              <ColBtn
                active={columns === 3}
                onClick={() => setColumns(3)}
                label="3-column layout"
              >
                {/* <HugeiconsIcon
                  icon={Layout2ColumnIcon}
                  size={13}
                  color="currentColor"
                  strokeWidth={1.5}
                /> */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <text
                    x="12"
                    y="16"
                    textAnchor="middle"
                    fontSize="10"
                    fontFamily="Arial, sans-serif"
                    fill="currentColor"
                    fontWeight="600"
                  >
                    3×3
                  </text>
                </svg>
              </ColBtn>
              <ColBtn
                active={columns === 4}
                onClick={() => setColumns(4)}
                label="4-column layout"
              >
                {/* <HugeiconsIcon
                  icon={LayoutGridIcon}
                  size={13}
                  color="currentColor"
                  strokeWidth={1.5}
                /> */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <text
                    x="12"
                    y="16"
                    textAnchor="middle"
                    fontSize="10"
                    fontFamily="Arial, sans-serif"
                    fill="currentColor"
                    fontWeight="600"
                  >
                    4×4
                  </text>
                </svg>
              </ColBtn>
            </div>
          )}
        </div>
      )}

      {/* ── Grid ── */}
      <motion.div
        layout
        transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
        className={cn(
          "grid gap-x-4 gap-y-10 md:gap-x-5 md:gap-y-14",
          COL_CLASSES[columns],
        )}
      >
        <AnimatePresence mode="popLayout">
          {isDataLoading
            ? Array.from({ length: skeletonCount }).map((_, i) => (
                <Reveal
                  key={`skeleton-${i}`}
                  as="div"
                  delay={0.03 + i * 0.04}
                  duration={0.5}
                  distance={12}
                  direction="up"
                >
                  <ProductSkeleton />
                </Reveal>
              ))
            : products.map((product, i) => (
                <ProductCard
                  key={product.id}
                  {...product}
                  delay={Math.min(i * 0.055, 0.33)}
                  item={{
                    id: product.id,
                    product: {
                      name: product.name,
                      designer: product.designer,
                      price: product.price,
                      images: product.images.map((img) => ({
                        src: img.src,
                        alt: img.alt,
                      })),
                    },
                    stock: getTotalStock(product),
                  }}
                  inStock={isProductInStock(product)}
                />
              ))}
        </AnimatePresence>
      </motion.div>

      {/* ── Empty state ── */}
      <AnimatePresence>
        {!isDataLoading && products.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
            className="flex flex-col items-center justify-center py-28 gap-5"
          >
            <div className="relative w-14 h-14 flex items-center justify-center">
              <span className="absolute inset-0 border border-primary/10" />
              <span className="absolute inset-1.25 border border-primary/6" />
              <HugeiconsIcon
                icon={LayoutGridIcon}
                size={18}
                color="currentColor"
                strokeWidth={1}
                className="text-primary/25 relative z-10"
              />
            </div>

            <div className="flex flex-col items-center gap-1.5 text-center">
              <p className="text-sm font-medium tracking-[0.08em] uppercase text-primary/50">
                No products found
              </p>
              <p className="text-[11px] text-primary/30 tracking-wide font-light max-w-50">
                Try adjusting or clearing your active filters
              </p>
            </div>

            <div className="flex items-center gap-3 mt-1">
              <span className="w-8 h-px bg-primary/10" />
              <span className="w-1 h-1 rounded-full bg-primary/15" />
              <span className="w-8 h-px bg-primary/10" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProductGrid;
