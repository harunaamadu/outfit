"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { TOPBAR_MESSAGES } from "@/data/navigation";

export function TopBar() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((i) => (i + 1) % TOPBAR_MESSAGES.length);
        setVisible(true);
      }, 350);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-muted text-black/75 h-8 flex">
      <div className="flex items-center justify-center relative overflow-hidden h-full w-full max-w-360 mx-auto px-4 md:px-8 text-[8px] md:text-[10px]">
        {/* Left: locale */}
        <div className="absolute left-0 pl-4 md:pl-8 hidden md:flex items-center gap-2 tracking-[0.12em] uppercase accent-foreground">
          <span>US</span>
          <span className="w-px h-3 bg-accent-foreground" />
          <span>USD</span>
        </div>

        {/* Center: rotating message */}
        <p
          className="tracking-[0.14em] uppercase text-center transition-opacity duration-300 px-4"
          style={{ opacity: visible ? 1 : 0 }}
        >
          {TOPBAR_MESSAGES[index]}
        </p>

        {/* Right: customer service */}
        <div className="absolute right-0 pr-4 md:pr-8 hidden md:flex items-center gap-6 tracking-[0.12em] uppercase">
          <Link
            href="/customer-care"
            className="hover:text-primary transition-colors"
          >
            Help
          </Link>
          <Link
            href="/faqs"
            className="hover:text-primary transition-colors"
          >
            FAQs
          </Link>
        </div>
      </div>
    </div>
  );
}
