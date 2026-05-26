"use client";

import { useCallback, useEffect, useRef } from "react";
import { useScrollLock } from "@/hooks/use-scroll-lock";
import { Cancel01Icon, Search02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useUIStore } from "@/store";
import { SUGGESTED } from "@/data/searchSuggestions";

export function SearchOverlay() {
  const searchOpen = useUIStore((s) => s.isSearchOpen);
  const setSearchOpen = useUIStore((s) => s.setSearchOpen);
  const inputRef = useRef<HTMLInputElement>(null);
  const closeSearch = useCallback(() => {
    setSearchOpen(false);
  }, [setSearchOpen]);

  useScrollLock(searchOpen);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [searchOpen]);

  useEffect(() => {
    if (!searchOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSearch();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [searchOpen, closeSearch]);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 ${
          searchOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={closeSearch}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search"
        className={`
          fixed top-0 left-0 right-0 bg-background z-50 shadow-xl
          transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]
          ${searchOpen ? "translate-y-0" : "-translate-y-full"}
        `}
      >
        <div className="max-w-360 mx-auto px-6 md:px-8 py-6 md:py-10">
          {/* Close */}
          <div className="flex justify-end mb-4 md:mb-6">
            <button
              onClick={closeSearch}
              aria-label="Close search"
              className="flex items-center gap-2 text-[10px] tracking-[0.14em] uppercase text-[#9B9589] hover:text-[#0A0A0A] transition-colors"
            >
              <span>Close</span>
              <HugeiconsIcon
                icon={Cancel01Icon}
                size={14}
                color="currentColor"
                strokeWidth={1.5}
              />
            </button>
          </div>

          {/* Search input */}
          <div className="relative flex border-b border-border pb-3 mb-8 md:mb-12">
            <HugeiconsIcon
              icon={Search02Icon}
              size={16}
              strokeWidth={1.5}
              aria-hidden="true"
              className="absolute left-0 top-1/2 -translate-y-1/2 -mt-1.5 text-muted-foreground"
            />
            <input
              ref={inputRef}
              type="search"
              placeholder="Search for designers, pieces…"
              className="w-full pl-7 text-base md:text-2xl tracking-wide placeholder:text-muted-foreground bg-transparent outline-none"
              aria-label="Search"
            />
          </div>

          {/* Suggestions */}
          <div>
            <p className="text-[9px] tracking-[0.2em] uppercase text-[#9B9589] mb-4">
              Popular searches
            </p>
            <ul className="flex flex-wrap gap-2">
              {SUGGESTED.map((term) => (
                <li key={term}>
                  <button
                    className="px-4 py-2 border border-[#E2E0DA] text-[11px] tracking-[0.06em] text-[#0A0A0A] hover:border-[#0A0A0A] transition-colors"
                    onClick={() => {
                      if (inputRef.current) inputRef.current.value = term;
                      inputRef.current?.focus();
                    }}
                  >
                    {term}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
