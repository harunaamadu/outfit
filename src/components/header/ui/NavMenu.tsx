"use client";

import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import { GENDER_TABS } from "@/data/navigation";
import { MegaMenu } from "./MegaMenu";
import { Reveal } from "@/components/animations/reveal";

export function NavMenu() {
  const [activeTabId, setActiveTabId] = useState<string | null>(null);
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);

  const activeTab = useMemo(
    () => GENDER_TABS.find((tab) => tab.id === activeTabId) ?? null,
    [activeTabId],
  );

  const handleTabEnter = useCallback((tabId: string) => {
    const tab = GENDER_TABS.find((entry) => entry.id === tabId);
    setActiveTabId(tabId);
    setActiveCategoryId(tab?.categories[0]?.id ?? null);
  }, []);

  const handleClose = useCallback(() => {
    setActiveTabId(null);
    setActiveCategoryId(null);
  }, []);

  return (
    <nav
      className="hidden lg:block"
      onMouseLeave={handleClose}
      aria-label="Main navigation"
    >
      <ul className="flex items-center gap-1 xl:gap-2" role="menubar">
        {GENDER_TABS.map((tab, index) => {
          const isActive = activeTabId === tab.id;

          return (
            <Reveal
              key={tab.id}
              as="li"
              delay={0.04 + index * 0.05}
              duration={0.65}
              distance={16}
              direction="up"
              repeat={false}
            >
              <div role="none" onMouseEnter={() => handleTabEnter(tab.id)}>
                <Link
                  href={tab.href}
                  role="menuitem"
                  aria-haspopup="true"
                  aria-expanded={isActive}
                  className={`relative inline-flex h-11 items-center px-3 xl:px-4 text-[11px] xl:text-xs font-medium uppercase tracking-[0.14em] transition-colors duration-200 ${
                    isActive
                      ? "text-[#0A0A0A]"
                      : "text-[#2E2A26] hover:text-[#0A0A0A]"
                  }`}
                >
                  {tab.label}
                  <span
                    className={`absolute inset-x-3 xl:inset-x-4 bottom-0 h-0.75 origin-left bg-[#F3E500] transition-transform duration-250 ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              </div>
            </Reveal>
          );
        })}
      </ul>

      <MegaMenu
        tab={activeTab}
        activeCategoryId={activeCategoryId}
        onCategoryChange={setActiveCategoryId}
        isOpen={!!activeTab}
        onClose={handleClose}
      />
    </nav>
  );
}
