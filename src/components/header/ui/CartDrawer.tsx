"use client";

import Link from "next/link";
import Image from "next/image";
import { useUIStore, useCartStore } from "@/store";
import { useScrollLock } from "@/hooks/use-scroll-lock";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Cancel01Icon,
  MinusSignIcon,
  PlusSignIcon,
  ShoppingCart02Icon,
} from "@hugeicons/core-free-icons";
import { emptyCart } from "@/data/navigation";

export function CartDrawer() {
  const cartOpen = useUIStore((s) => s.isCartOpen);
  const closeCart = () => useUIStore.setState({ isCartOpen: false });
  const items = useCartStore((s) => s.items);
  const removeItem = useCartStore((s) => s.removeItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const subtotal = useCartStore((s) => s.subtotal());

  useScrollLock(cartOpen);

  const fmt = (n: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(n);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/40 z-60 transition-opacity duration-300 ${
          cartOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className={`
          fixed top-0 right-0 h-full w-full max-w-105 bg-background z-100 shadow-2xl
          flex flex-col
          transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]
          ${cartOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#E2E0DA]">
          <div className="flex items-center gap-2">
            <HugeiconsIcon
              icon={ShoppingCart02Icon}
              size={16}
              color="currentColor"
              strokeWidth={1.5}
            />
            <span className="text-[11px] tracking-[0.14em] uppercase font-medium">
              Shopping Cart
            </span>
            {items.length > 0 && (
              <span className="text-[10px] text-[#9B9589]">
                ({items.length})
              </span>
            )}
          </div>
          <button
            onClick={closeCart}
            aria-label="Close cart"
            className="flex items-center justify-center w-8 h-8 hover:opacity-60 transition-opacity"
          >
            <HugeiconsIcon
              icon={Cancel01Icon}
              size={16}
              color="currentColor"
              strokeWidth={1.5}
            />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 px-6 text-center">
              <Image
                src={emptyCart}
                alt="empty cart png"
                width={200}
                height={200}
                className="object-cover opacity-50"
              />
              <p className="text-[12px] tracking-[0.06em] text-[#9B9589]">
                Your cart is empty
              </p>
              <button
                onClick={closeCart}
                className="mt-2 text-[10px] tracking-[0.14em] uppercase border-b border-[#0A0A0A] pb-px hover:border-[#9B9589] hover:text-[#9B9589] transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#E2E0DA]">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4 p-5">
                  {/* Image */}
                  <div className="relative w-20 h-28 shrink-0 bg-[#F5F4F0] overflow-hidden">
                    {item.product.images?.[0] && (
                      <Image
                        src={item.product.images[0].src}
                        alt={item.product.images[0].alt}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    )}
                  </div>

                  {/* Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[9px] tracking-[0.14em] uppercase text-[#9B9589] mb-0.5">
                        {item.product.designer}
                      </p>
                      <p className="text-[12px] tracking-[0.02em] text-[#0A0A0A] leading-tight">
                        {item.product.name}
                      </p>
                      <p className="text-[10px] text-[#9B9589] mt-1">
                        Size: {item.size}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      {/* Qty */}
                      <div className="flex items-center gap-2 border border-[#E2E0DA]">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          className="w-7 h-7 flex items-center justify-center hover:bg-[#F5F4F0] transition-colors"
                        >
                          <HugeiconsIcon
                            icon={MinusSignIcon}
                            size={12}
                            color="currentColor"
                            strokeWidth={1.5}
                          />
                        </button>
                        <span className="text-[11px] w-5 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          aria-label="Increase quantity"
                          className="w-7 h-7 flex items-center justify-center hover:bg-[#F5F4F0] transition-colors"
                        >
                          <HugeiconsIcon
                            icon={PlusSignIcon}
                            size={12}
                            color="currentColor"
                            strokeWidth={1.5}
                          />
                        </button>
                      </div>

                      {/* Price + remove */}
                      <div className="flex items-center gap-3">
                        <span className="text-[12px] tracking-[0.02em]">
                          {fmt(item.product.price * item.quantity)}
                        </span>
                        <button
                          onClick={() => removeItem(item.id)}
                          aria-label="Remove item"
                          className="text-[#9B9589] hover:text-[#0A0A0A] transition-colors"
                        >
                          <HugeiconsIcon
                            icon={Cancel01Icon}
                            size={12}
                            color="currentColor"
                            strokeWidth={1.5}
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#E2E0DA] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] tracking-widest uppercase text-[#9B9589]">
                Subtotal
              </span>
              <span className="text-[14px] tracking-[0.02em] font-medium">
                {fmt(subtotal)}
              </span>
            </div>
            <p className="text-[10px] text-[#9B9589] tracking-[0.04em]">
              Shipping and taxes calculated at checkout
            </p>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="block w-full bg-[#0A0A0A] text-white text-center py-3.5 text-[11px] tracking-[0.18em] uppercase hover:bg-[#2A2A2A] transition-colors"
            >
              Checkout
            </Link>
            <button
              onClick={closeCart}
              className="block w-full text-center text-[10px] tracking-[0.14em] uppercase text-[#9B9589] hover:text-[#0A0A0A] transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
