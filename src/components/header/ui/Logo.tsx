"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { gsap } from "gsap"
import Image from "next/image";

interface LogoProps {
  variant?: "dark" | "light";
  className?: string;
  animateStroke?: boolean;
}

export function Logo({
  variant = "dark",
  className = "",
  animateStroke = true,
}: LogoProps) {
  const color = variant === "dark" ? "#0A0A0A" : "#FFFFFF";
  const prefersReduced = useReducedMotion();
  const shouldAnimate = animateStroke && !prefersReduced;

  const textRef = useRef<SVGTextElement>(null);
  const [pathLen, setPathLen] = useState(320);

  useEffect(() => {
    if (textRef.current) {
      const advance = textRef.current.getComputedTextLength();
      setPathLen(Math.ceil(advance * 7));
    }
  }, []);

  const DURATION = 1.4;
  const EASE = [0.22, 1, 0.36, 1] as const;

  const textProps = {
    x: "0",
    y: "22",
    fontSize: "24",
    fontWeight: "700",
    fontFamily: "var(--font-heading, 'Playfair Display', Georgia, serif)",
    letterSpacing: "0.08em",
    textAnchor: "start" as const,
  } as const;

  useEffect(() => {
    const path = document.querySelector("#curve");

    if (!path) return;

    const length = (path as SVGPathElement).getTotalLength();

    gsap.set(path, {
      strokeDasharray: length,
      strokeDashoffset: length,
    });

    gsap.to(path, {
      strokeDashoffset: 2,
      duration: 2,
      ease: "power2.out",
    });
  }, []);

  return (
    <Link
      href="/"
      aria-label="Outfit — Home"
      className={cn("inline-block select-none", className)}
    >
      <Image src="/vectors/logo.svg" alt="logo" width={100} height={50} className="object-cover" />
      {/* <svg
        viewBox="0 0 128 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-auto overflow-visible"
        aria-hidden="true"
      >
        <text {...textProps} fill={color} opacity={shouldAnimate ? 0 : 1}>
          OUTFIT
        </text>

        {shouldAnimate && (
          <>
            <path
              d="m 16 7 c 5 9 -5 18 0 27"
              stroke="#FF0000"
              stroke-width={2.6}
              fill="none"
              id="curve"
            />

            <motion.text
              {...textProps}
              fill="transparent"
              stroke={color}
              strokeWidth={1.2}
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{
                strokeDasharray: pathLen,
                strokeDashoffset: pathLen,
                strokeOpacity: 1,
              }}
              animate={{
                strokeDasharray: pathLen,
                strokeDashoffset: 0,
                strokeOpacity: [1, 1, 0],
              }}
              transition={{
                strokeDashoffset: {
                  duration: DURATION * 0.7,
                  ease: EASE,
                  delay: 0,
                },
                strokeOpacity: {
                  duration: DURATION * 0.45,
                  ease: "easeIn",
                  delay: DURATION * 0.55,
                  times: [0, 0.1, 1],
                },
              }}
            >
              OUTFIT
            </motion.text>

            <motion.text
              ref={textRef}
              {...textProps}
              fill={color}
              stroke="none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: DURATION * 0.5,
                ease: EASE,
                delay: DURATION * 0.5,
              }}
            >
              OUTFIT
            </motion.text>
          </>
        )}

        {!shouldAnimate && (
          <text
            ref={textRef}
            {...textProps}
            fill="transparent"
            aria-hidden="true"
            style={{ visibility: "hidden" }}
          >
            OUTFIT
          </text>
        )}
      </svg> */}
    </Link>
  );
}
