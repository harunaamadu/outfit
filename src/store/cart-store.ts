// store/cart-store.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";

// ─── Types ─────────────────────────────────────────────────────────────────────

export interface CartProduct {
  id: string;
  product: {
    name: string;
    designer: string;
    price: number;
    images?: { src: string; alt: string }[];
  };
  quantity: number;
  size?: string;
  color?: string;
  /** Total available stock for this SKU */
  stock: number;
}

interface CartStore {
  items: CartProduct[];
  addItem: (item: Omit<CartProduct, "quantity"> & { quantity?: number }) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  /** Computed subtotal across all items */
  subtotal: () => number;
  /** Total number of individual units in the cart */
  getItemCount: () => number;
}

// ─── Store ─────────────────────────────────────────────────────────────────────

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (item) => {
        // Default quantity to 1 if not provided
        const qty = item.quantity ?? 1;
        const existing = get().items.find((i) => i.id === item.id);

        if (existing) {
          // Clamp to available stock so we never exceed it
          const next = Math.min(existing.quantity + qty, existing.stock);
          set({
            items: get().items.map((i) =>
              i.id === item.id ? { ...i, quantity: next } : i
            ),
          });
          return;
        }

        // Clamp initial quantity to stock too
        set({
          items: [...get().items, { ...item, quantity: Math.min(qty, item.stock) }],
        });
      },

      removeItem: (id) =>
        set({ items: get().items.filter((i) => i.id !== id) }),

      updateQuantity: (id, quantity) => {
        // Remove when quantity reaches 0 or below
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }

        const item = get().items.find((i) => i.id === id);
        if (!item) return;

        // Clamp to stock ceiling
        const clamped = Math.min(quantity, item.stock);

        set({
          items: get().items.map((i) =>
            i.id === id ? { ...i, quantity: clamped } : i
          ),
        });
      },

      clearCart: () => set({ items: [] }),

      subtotal: () =>
        get().items.reduce(
          (sum, item) => sum + item.product.price * item.quantity,
          0
        ),

      getItemCount: () =>
        get().items.reduce((sum, i) => sum + i.quantity, 0),
    }),
    {
      name: "outfit-cart",
      // Only persist `items`; computed methods are re-created by Zustand
      partialize: (state) => ({ items: state.items }),
    }
  )
);