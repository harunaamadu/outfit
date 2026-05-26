// components/layout/ui/HeaderActions.tsx

"use client";

import { useCartStore, useUIStore } from "@/store";
import { HugeiconsIcon } from "@hugeicons/react";
import { ShoppingCart02Icon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import SearchButton from "./SearchButton";
import { WishlistIcon } from "./WishlistButton";
import UserButton from "./UserButton";
import { ClientOnly } from "@/components/common/ClientOnly";

const HeaderActions = () => {
  const toggleCart = useUIStore((state) => state.toggleCart);
  const count = useCartStore((state) => state.getItemCount());

  return (
    <div className="flex items-center place-self-end gap-6">
      <SearchButton />
      <WishlistIcon />

      <Button
        variant="ghost"
        size="icon-lg"
        onClick={toggleCart}
        aria-label="Open cart"
        className="relative"
      >
        <HugeiconsIcon
          icon={ShoppingCart02Icon}
          size={18}
          color="currentColor"
          strokeWidth={1.5}
        />

        {count > 0 && (
          <AnimatePresence mode="wait">
            <ClientOnly>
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
            </ClientOnly>
          </AnimatePresence>
        )}
      </Button>

      <UserButton />
    </div>
  );
};

export default HeaderActions;
