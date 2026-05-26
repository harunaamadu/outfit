"use client";

import { Button } from "@/components/ui/button";
import { useUIStore } from "@/store";
import { Cancel01Icon, Menu01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { AnimatePresence, motion } from "framer-motion";

const MenuButton = () => {
  const isMobileMenuOpen = useUIStore((state) => state.isMobileMenuOpen);
  const toggleMobileMenu = useUIStore((state) => state.toggleMobileMenu);

  return (
    <Button
      variant="ghost"
      size="icon-lg"
      onClick={toggleMobileMenu}
      aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
      aria-expanded={isMobileMenuOpen}
      aria-controls="mobile-menu"
      className="relative lg:hidden"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isMobileMenuOpen ? "close" : "menu"}
          initial={{ opacity: 0, rotate: -18, scale: 0.85 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 18, scale: 0.85 }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
          className="flex items-center justify-center"
        >
          <HugeiconsIcon
            icon={isMobileMenuOpen ? Cancel01Icon : Menu01Icon}
            size={18}
            color="currentColor"
            strokeWidth={1.5}
          />
        </motion.span>
      </AnimatePresence>
    </Button>
  );
};

export default MenuButton;
