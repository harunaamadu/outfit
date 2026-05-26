"use client";

import Link from "next/link";
import { useWishlistStore } from "@/store";
import { HugeiconsIcon } from "@hugeicons/react";
import { FavouriteIcon } from "@hugeicons/core-free-icons";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function WishlistIcon() {
  const count = useWishlistStore((state) => state.items.length);

  return (
    <Link
      href="/wishlist"
      aria-label={`Wishlist (${count} items)`}
      className="relative hidden md:block"
    >
      <Button variant={`ghost`} size={`icon-lg`} asChild>
        <div>
          <HugeiconsIcon
            icon={FavouriteIcon}
            size={24}
            strokeWidth={1.5}
            color="currentColor"
            aria-hidden="true"
          />
          {count > 0 && (
            <AnimatePresence mode="wait">
              <motion.span
                key={count}
                initial={{ scale: 0.7, opacity: 0.7 }}
                animate={{
                  scale: [1, 1.25, 1],
                  opacity: 1,
                }}
                exit={{ scale: 0.7, opacity: 0 }}
                transition={{
                  duration: 0.35,
                  ease: "easeInOut",
                }}
                className={cn(
                  "absolute -top-1 -right-1 flex items-center justify-center",
                  "min-w-4 h-4 px-1 z-1",
                  "bg-primary text-primary-foreground",
                  "text-[10px] font-medium leading-none",
                )}
              >
                {count > 9 ? "9+" : count}
              </motion.span>
            </AnimatePresence>
          )}
        </div>
      </Button>
    </Link>
  );
}
