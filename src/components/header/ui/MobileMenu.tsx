"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Cancel01Icon,
  ShoppingBag01Icon,
  UserCircleIcon,
} from "@hugeicons/core-free-icons";
import { GENDER_TABS, WEBSITE_NAME } from "@/data/navigation";
import { showToast } from "@/lib/toast";
import { useUIStore } from "@/store";
import { useScrollLock } from "@/hooks/use-scroll-lock";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { SOCIAL_LINKS } from "@/components/footer/ui/socialIcons";

export default function MobileMenu() {
  const { data: session } = useSession();
  const isMobile = useIsMobile();
  const mobileMenuOpen = useUIStore((state) => state.isMobileMenuOpen);
  const setMobileMenuOpen = useUIStore((state) => state.setMobileMenuOpen);
  const [activeTabId, setActiveTabId] = useState(GENDER_TABS[0]?.id ?? "women");

  const closeMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, [setMobileMenuOpen]);

  useScrollLock(mobileMenuOpen);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        closeMenu();
      }
    };

    if (mediaQuery.matches) {
      closeMenu();
    }

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [closeMenu]);

  async function handleSignOut() {
    closeMenu();
    showToast.signedOut();
    await signOut({ callbackUrl: "/" });
  }

  const drawerWidthClass = isMobile ? "w-full" : "w-full max-w-105";

  const activeTab = useMemo(
    () => GENDER_TABS.find((tab) => tab.id === activeTabId) ?? GENDER_TABS[0],
    [activeTabId],
  );

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 lg:hidden ${
          mobileMenuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      <aside
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={`fixed top-0 left-0 z-50 flex h-full ${drawerWidthClass} flex-col overflow-hidden bg-sidebar-accent shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] lg:hidden ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="border-b border-border bg-background px-5 py-4 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-foreground/60">
                Navigation
              </p>
              <p className="mt-1 text-lg tracking-[0.02em] font-heading">
                Discover {WEBSITE_NAME}
              </p>
            </div>

            <Button
              onClick={closeMenu}
              variant={`ghost`}
              size={`icon`}
              aria-label="Close menu"
              className="hover:text-destructive"
            >
              <HugeiconsIcon
                icon={Cancel01Icon}
                size={16}
                color="currentColor"
                strokeWidth={1.5}
              />
            </Button>
          </div>

          <div className="mt-4 grid grid-cols-5 gap-2">
            {GENDER_TABS.map((tab) => {
              const isActive = activeTab?.id === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTabId(tab.id)}
                  className={`min-h-11 border px-2 py-2 text-[10px] uppercase tracking-[0.16em] transition-colors ${
                    isActive
                      ? "border-muted-foreground bg-foreground text-background"
                      : "border-border bg-background text-text-foreground hover:bg-muted"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {activeTab && activeTab.categories[0]?.featured?.[0] && (
            <Link
              href={activeTab.categories[0].featured[0].href}
              onClick={closeMenu}
              className="relative block aspect-[1.7/1] overflow-hidden"
            >
              <Image
                src={activeTab.categories[0].featured[0].imageSrc}
                alt={activeTab.categories[0].featured[0].imageAlt}
                fill
                className="object-cover"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-linear-to-r from-black/55 via-black/18 to-transparent" />
              <div className="absolute inset-x-5 bottom-5">
                <p className="text-[10px] uppercase tracking-[0.2em] text-background/72">
                  {activeTab.label}
                </p>
                <p className="mt-2 max-w-[16rem] text-2xl font-light uppercase tracking-[0.08em] text-background">
                  {activeTab.categories[0].featured[0].label}
                </p>
              </div>
            </Link>
          )}

          <div className="px-5 py-5">
            {session ? (
              <div className="mb-6 flex items-center gap-3 border border-border bg-background px-4 py-4">
                {session.user.image ? (
                  <Image
                    src={session.user.image}
                    alt={session.user.name ?? "Account avatar"}
                    width={44}
                    height={44}
                    className="rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-background text-sm font-medium">
                    {session.user.name?.[0]?.toUpperCase() ?? "?"}
                  </div>
                )}

                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-foreground/60">
                    Signed in
                  </p>
                  <p className="truncate text-[14px] tracking-[0.02em]">
                    {session.user.name ?? "Your account"}
                  </p>
                </div>
              </div>
            ) : (
              <div className="mb-6 grid grid-cols-2 gap-3">
                <Button asChild className="h-11 tracking-[0.14em] uppercase">
                  <Link href="/login" onClick={closeMenu}>
                    Sign in
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-11 border-border bg-background tracking-[0.14em] uppercase"
                >
                  <Link href="/register" onClick={closeMenu}>
                    Join
                  </Link>
                </Button>
              </div>
            )}

            {activeTab && (
              <Accordion type="multiple" className="space-y-1">
                {activeTab.categories.map((category) => (
                  <AccordionItem
                    key={category.id}
                    value={category.id}
                    className="overflow-hidden border border-border bg-background"
                  >
                    <AccordionTrigger className="px-4 py-4 text-sm uppercase tracking-[0.16em] hover:text-primary">
                      <span
                        className={category.isSale ? "text-destructive" : ""}
                      >
                        {category.label}
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="border-t border-border bg-background">
                      <div className="space-y-5 px-4 py-4">
                        <Link
                          href={category.href}
                          onClick={closeMenu}
                          className="inline-flex pb-1 text-xs uppercase tracking-[0.18em]"
                        >
                          Shop all {category.label}
                        </Link>

                        <div className="grid gap-4">
                          {category.columns.map((column) => (
                            <div key={column.heading}>
                              <p className="mb-2 text-xs uppercase tracking-[0.18em] text-foreground/60">
                                {column.heading}
                              </p>
                              <ul className="grid gap-2">
                                {column.links.map((link) => (
                                  <li key={link.href}>
                                    <Link
                                      href={link.href}
                                      onClick={closeMenu}
                                      className="flex items-center justify-between text-sm tracking-[0.01em] text-[#1F1B18]"
                                    >
                                      <span>{link.label}</span>
                                      {link.isSale && (
                                        <span className="text-xs uppercase tracking-[0.14em] text-destructive">
                                          Sale
                                        </span>
                                      )}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>

                        {category.bannerLabel && (
                          <Link
                            href={category.bannerHref ?? "#"}
                            onClick={closeMenu}
                            className="block border border-border bg-background px-4 py-3 text-xs tracking-[0.03em]"
                          >
                            {category.bannerLabel}
                          </Link>
                        )}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            )}

            <div className="mt-6 grid gap-3">
              {session ? (
                <>
                  <Button
                    asChild
                    variant="outline"
                    className="h-11 justify-start gap-2 border-border bg-background tracking-[0.14em] uppercase"
                  >
                    <Link href="/dashboard" onClick={closeMenu}>
                      <HugeiconsIcon
                        icon={UserCircleIcon}
                        size={16}
                        color="currentColor"
                        strokeWidth={1.5}
                      />
                      My account
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="h-11 justify-start gap-2 border-border bg-background tracking-[0.14em] uppercase"
                  >
                    <Link href="/dashboard/orders" onClick={closeMenu}>
                      <HugeiconsIcon
                        icon={ShoppingBag01Icon}
                        size={16}
                        color="currentColor"
                        strokeWidth={1.5}
                      />
                      Orders
                    </Link>
                  </Button>
                  <button
                    onClick={handleSignOut}
                    className="w-full border border-border bg-background px-4 py-3 text-left text-xs uppercase tracking-[0.14em] text-destructive"
                  >
                    Sign out
                  </button>
                </>
              ) : (
                <Button
                  asChild
                  variant="outline"
                  className="h-11 border-border bg-background tracking-[0.14em] uppercase"
                >
                  <Link href="/wishlist" onClick={closeMenu}>
                    Wishlist
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-border bg-background px-5 py-5">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-[10px] uppercase tracking-[0.2em] text-foreground/60">
              Follow {WEBSITE_NAME}
            </p>
            <p className="text-[10px] tracking-wider text-foreground/60">
              Curated daily
            </p>
          </div>
          <div className="grid grid-cols-5 grid-rows-1 gap-2">
            {SOCIAL_LINKS.map(({ label, href, icon }) => (
              <Tooltip key={label}>
                <TooltipTrigger asChild>
                  <Button
                    
                    asChild
                    variant="outline"
                    className="text-[10px] uppercase tracking-[0.14em]"
                  >
                    <Link
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="text-muted-foreground hover:text-foreground transition-colors duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground"
                    >
                      {icon}
                    </Link>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{label}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}
