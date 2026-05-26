import { create } from "zustand";

export interface WishlistProduct {
  id: string;
  product: {
    name: string;
    designer: string;
    price: number;
    images?: { src: string; alt: string }[];
  };
}

interface WishlistStore {
  items: WishlistProduct[];
  addItem: (item: WishlistProduct) => void;
  removeItem: (id: string) => void;
  toggleItem: (item: WishlistProduct) => void;
  hasItem: (id: string) => boolean;
  clearWishlist: () => void;
  count: () => number;
}

export const useWishlistStore = create<WishlistStore>((set, get) => ({
  items: [],

  addItem: (item) => {
    if (get().hasItem(item.id)) {
      return;
    }

    set({
      items: [...get().items, item],
    });
  },

  removeItem: (id) => {
    set({
      items: get().items.filter((item) => item.id !== id),
    });
  },

  toggleItem: (item) => {
    if (get().hasItem(item.id)) {
      get().removeItem(item.id);
      return;
    }

    get().addItem(item);
  },

  hasItem: (id) => get().items.some((item) => item.id === id),

  clearWishlist: () => set({ items: [] }),

  count: () => get().items.length,
}));
