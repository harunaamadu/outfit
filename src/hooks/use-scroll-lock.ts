"use client";

import { useEffect, useRef, useCallback, useState } from "react";

// ─── useScrollLock ──────────────────────────────────────────────
/**
 * Locks body scroll. Measures scrollbar width to prevent layout shift.
 * Pass `locked = true` to activate.
 */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;

    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;

    document.documentElement.style.setProperty(
      "--scrollbar-width",
      `${scrollbarWidth}px`
    );
    document.body.style.overflow = "hidden";
    document.body.style.paddingRight = `${scrollbarWidth}px`;

    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.paddingRight = originalPaddingRight;
      document.documentElement.style.removeProperty("--scrollbar-width");
    };
  }, [locked]);
}

// ─── useOutsideClick ────────────────────────────────────────────
/**
 * Calls `handler` when a click event occurs outside the referenced element.
 */
export function useOutsideClick<T extends HTMLElement = HTMLElement>(
  handler: (event: MouseEvent | TouchEvent) => void,
  enabled = true
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (!enabled) return;

    const listener = (event: MouseEvent | TouchEvent) => {
      if (!ref.current || ref.current.contains(event.target as Node)) return;
      handler(event);
    };

    document.addEventListener("mousedown", listener);
    document.addEventListener("touchstart", listener);

    return () => {
      document.removeEventListener("mousedown", listener);
      document.removeEventListener("touchstart", listener);
    };
  }, [handler, enabled]);

  return ref;
}

// ─── useMediaQuery ──────────────────────────────────────────────
/**
 * Generic hook for any CSS media query string.
 * @example useMediaQuery("(prefers-reduced-motion: reduce)")
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState<boolean>(false);

  useEffect(() => {
    const mql = window.matchMedia(query);
    setMatches(mql.matches);

    const onChange = (e: MediaQueryListEvent) => setMatches(e.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

// ─── useScrollDirection ─────────────────────────────────────────
type ScrollDirection = "up" | "down" | "idle";

export function useScrollDirection(threshold = 4): {
  scrollY: number;
  direction: ScrollDirection;
  isScrolled: boolean;
} {
  const [scrollY, setScrollY] = useState(0);
  const [direction, setDirection] = useState<ScrollDirection>("idle");
  const prevScrollY = useRef(0);

  const handleScroll = useCallback(() => {
    const current = window.scrollY;
    const diff = current - prevScrollY.current;

    if (Math.abs(diff) > threshold) {
      setDirection(diff > 0 ? "down" : "up");
      prevScrollY.current = current;
    }
    setScrollY(current);
  }, [threshold]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return { scrollY, direction, isScrolled: scrollY > 8 };
}