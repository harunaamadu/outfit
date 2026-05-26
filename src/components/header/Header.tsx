// components/layout/Header.tsx

"use client";

import React, { useEffect, useRef, useState } from "react";
import { TopBar } from "./TopBar";
import { Logo } from "./ui/Logo";
import { NavMenu } from "./ui/NavMenu";
import HeaderActions from "./ui/HeaderActions";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import MenuButton from "./ui/MenuButton";

const Header = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [logoStrokeReady, setLogoStrokeReady] = useState(false);
  const lastScrollY = useRef(0);
  const upwardScrollDistance = useRef(0);

  useEffect(() => {
    const hideThresholdRatio = 0.12;
    const revealThresholdRatio = 0.08;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY.current;
      const hideThreshold = window.innerHeight * hideThresholdRatio;
      const revealThreshold = window.innerHeight * revealThresholdRatio;

      if (currentScrollY <= 0) {
        setIsVisible(true);
        upwardScrollDistance.current = 0;
        lastScrollY.current = currentScrollY;
        return;
      }

      if (Math.abs(delta) < 4) {
        return;
      }

      if (delta > 0) {
        upwardScrollDistance.current = 0;

        if (currentScrollY > hideThreshold) {
          setIsVisible(false);
        }
      } else {
        upwardScrollDistance.current += Math.abs(delta);

        if (
          upwardScrollDistance.current >= revealThreshold ||
          currentScrollY <= hideThreshold
        ) {
          setIsVisible(true);
        }
      }

      lastScrollY.current = currentScrollY;
    };

    lastScrollY.current = window.scrollY;
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <TopBar />

      <motion.div
        initial={{ y: -24, opacity: 0 }}
        animate={{
          y: isVisible ? 0 : "-100%",
          opacity: 1,
        }}
        transition={{
          duration: 0.3,
          ease: [0.22, 1, 0.36, 1],
        }}
        onAnimationComplete={() => {
          setLogoStrokeReady((current) => current || true);
        }}
        className="sticky top-0 z-50 bg-background"
      >
        <header
          className={cn(
            "w-full min-h-12 flex items-center border-b border-b-border",
            "relative bg-background",
          )}
        >
          <div className="grid grid-cols-2 md:grid-cols-3 items-center justify-between gap-4 xl:gap-6 max-w-360 w-full mx-auto px-4 md:px-8 py-4">
            <div className="flex items-center gap-4 xl:gap-6">
              <MenuButton />
              <Logo animateStroke={logoStrokeReady} />
            </div>

            <NavMenu />

            <HeaderActions />
          </div>
        </header>
      </motion.div>
    </>
  );
};

export default Header;
