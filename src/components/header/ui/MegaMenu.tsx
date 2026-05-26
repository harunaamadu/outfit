"use client";

import { useEffect, useMemo, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import type { GenderTab } from "@/types";

interface MegaMenuProps {
  tab: GenderTab | null;
  activeCategoryId: string | null;
  onCategoryChange: (categoryId: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export function MegaMenu({
  tab,
  activeCategoryId,
  onCategoryChange,
  isOpen,
  onClose,
}: MegaMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handler = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [isOpen, onClose]);

  const activeCategory = useMemo(() => {
    if (!tab) {
      return null;
    }

    return (
      tab.categories.find((category) => category.id === activeCategoryId) ??
      tab.categories[0] ??
      null
    );
  }, [activeCategoryId, tab]);

  if (!tab || !activeCategory) {
    return null;
  }

  return (
    <div
      ref={menuRef}
      role="region"
      aria-label={`${tab.label} menu`}
      className={`absolute left-1/2 top-full z-50 -mt-4 w-6xl -translate-x-1/2 transition-all duration-250 ${
        isOpen
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-2 opacity-0"
      }`}
    >
      <div className="border border-border bg-background shadow-[0_18px_40px_rgba(10,10,10,0.08)]">
        <div className="grid min-h-82.5 grid-cols-[280px_minmax(0,1fr)]">
          <div className="bg-primary/3 px-0 py-0">
            <ul className="py-3">
              {tab.categories.map((category) => {
                const isCategoryActive = category.id === activeCategory.id;

                return (
                  <li key={category.id}>
                    <button
                      type="button"
                      onMouseEnter={() => onCategoryChange(category.id)}
                      onFocus={() => onCategoryChange(category.id)}
                      className={`relative flex w-full items-center px-7 py-3 text-left border-r text-sm uppercase tracking-[0.14em] transition-all ${
                        category.isSale
                          ? "text-destructive hover:text-destructive/70"
                          : isCategoryActive
                            ? "text-foreground/80 border-r-primary"
                            : "text-foreground hover:text-primary"
                      }`}
                    >
                      {isCategoryActive && (
                        <span className="absolute bottom-0 left-0 top-0 w-1.5 bg-primary transition-all" />
                      )}
                      {category.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="flex flex-col px-5 py-3">
            <div className="grid flex-1 grid-cols-[minmax(0,1fr)_180px] gap-8 border border-border bg-background px-5 py-4">
              <div className="grid auto-cols-fr grid-flow-col gap-7">
                {activeCategory.columns.map((column) => (
                  <div key={column.heading} className="min-w-0">
                    <p className="mb-2 text-sm font-semibold uppercase tracking-[0.08em]">
                      {column.heading}
                    </p>
                    <ul className="space-y-1.5">
                      {column.links.map((link) => (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            onClick={onClose}
                            className="text-xs leading-relaxed tracking-[0.01em] text-foreground/80 transition-colors hover:text-primary"
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {activeCategory.featured?.[0] ? (
                <Link
                  href={activeCategory.featured[0].href}
                  onClick={onClose}
                  className="group block self-start"
                >
                  <div className="relative aspect-[1.18/1] overflow-hidden bg-accent">
                    <Image
                      src={activeCategory.featured[0].imageSrc}
                      alt={activeCategory.featured[0].imageAlt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="180px"
                    />
                    <div className="absolute inset-0 bg-foreground/12" />
                    <div className="absolute inset-0 flex items-center justify-center p-4 text-center">
                      <span className="text-lg font-light uppercase tracking-[0.14em] text-white text-shadow-2xs">
                        {activeCategory.featured[0].label}
                      </span>
                    </div>
                  </div>
                </Link>
              ) : (
                <div className="aspect-[1.18/1] bg-muted" />
              )}
            </div>

            {activeCategory.bannerLabel && (
              <div className="mt-2 flex justify-end">
                <Link
                  href={activeCategory.bannerHref ?? "#"}
                  onClick={onClose}
                  className="px-6 py-2.5 text-[11px] tracking-[0.03em] text-foreground transition-colors hover:bg-primary"
                >
                  {activeCategory.bannerLabel}
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
