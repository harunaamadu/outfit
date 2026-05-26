// store/ui-store.ts

import { create } from "zustand";

interface UIStore {
  // Mega Menu
  activeMegaMenu: string | null;
  setActiveMegaMenu: (menu: string | null) => void;

  // Mobile Menu
  isMobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  toggleMobileMenu: () => void;

  // Search Panel
  isSearchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  toggleSearch: () => void;

  // Cart Drawer
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  toggleCart: () => void;

  // Wishlist Drawer
  isWishlistOpen: boolean;
  setWishlistOpen: (open: boolean) => void;
  toggleWishlist: () => void;
}

export const useUIStore = create<UIStore>((set) => ({
  // Mega Menu
  activeMegaMenu: null,
  setActiveMegaMenu: (menu) =>
    set({
      activeMegaMenu: menu,
    }),

  // Mobile Menu
  isMobileMenuOpen: false,
  setMobileMenuOpen: (open) =>
    set({
      isMobileMenuOpen: open,
    }),

  toggleMobileMenu: () =>
    set((state) => ({
      isMobileMenuOpen: !state.isMobileMenuOpen,
    })),

  // Search
  isSearchOpen: false,
  setSearchOpen: (open) =>
    set({
      isSearchOpen: open,
    }),

  toggleSearch: () =>
    set((state) => ({
      isSearchOpen: !state.isSearchOpen,
    })),

  // Cart
  isCartOpen: false,
  setCartOpen: (open) =>
    set({
      isCartOpen: open,
    }),

  toggleCart: () =>
    set((state) => ({
      isCartOpen: !state.isCartOpen,
    })),

  // Wishlist
  isWishlistOpen: false,
  setWishlistOpen: (open) =>
    set({
      isWishlistOpen: open,
    }),

  toggleWishlist: () =>
    set((state) => ({
      isWishlistOpen: !state.isWishlistOpen,
    })),
}));