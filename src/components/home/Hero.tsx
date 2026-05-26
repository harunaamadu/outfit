"use client";

import * as React from "react";
import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../ui/button";
import { EASE, EASE_OUT, SLIDES } from "@/data/hero";
import Image from "next/image";
import { useIsMobile } from "@/hooks/use-mobile";

// ─── Sub-components ────────────────────────────────────────────────────────────

const ScrollIndicator = () => (
  <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2">
    <span className="text-white/30 text-[10px] tracking-[0.25em] uppercase font-light">
      Scroll
    </span>
    <div className="w-px h-10 bg-white/20 overflow-hidden relative">
      <motion.div
        className="absolute top-0 left-0 w-full bg-white"
        animate={{ y: ["-100%", "200%"] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        style={{ height: "50%" }}
      />
    </div>
  </div>
);

const SlideCounter = ({
  current,
  total,
}: {
  current: number;
  total: number;
}) => (
  <div className="absolute bottom-8 right-8 z-30 flex items-end gap-1 select-none">
    <AnimatePresence mode="wait">
      <motion.span
        key={current}
        className="text-white text-4xl font-extralight leading-none"
        style={{ fontFamily: "'Cormorant Garamond', serif" }}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -20, opacity: 0 }}
        transition={{ duration: 0.4, ease: EASE_OUT }}
      >
        {String(current + 1).padStart(2, "0")}
      </motion.span>
    </AnimatePresence>
    <span className="text-white/30 text-sm mb-1 leading-none font-light">
      /{String(total).padStart(2, "0")}
    </span>
  </div>
);

const ProgressBar = ({
  current,
  total,
  onGo,
}: {
  current: number;
  total: number;
  onGo: (i: number) => void;
}) => (
  <div className="absolute bottom-8 left-8 z-30 flex gap-2 items-center">
    {Array.from({ length: total }).map((_, i) => (
      <button
        key={i}
        onClick={() => onGo(i)}
        className="relative h-0.5 overflow-hidden transition-all duration-500 cursor-pointer"
        style={{ width: i === current ? "36px" : "12px" }}
        aria-label={`Go to slide ${i + 1}`}
      >
        <span className="absolute inset-0 bg-white/20" />
        {i === current && (
          <motion.span
            className="absolute inset-y-0 left-0"
            style={{ background: SLIDES[i].accent }}
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 4.5, ease: "linear" }}
          />
        )}
      </button>
    ))}
  </div>
);

// ─── Main Component ────────────────────────────────────────────────────────────

const Hero = () => {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [direction, setDirection] = useState(1); // 1 = forward, -1 = backward
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const goTo = useCallback(
    (index: number) => {
      if (index === current) return;
      setDirection(index > current ? 1 : -1);
      setPrev(current);
      setCurrent(index);
    },
    [current],
  );

  const next = useCallback(() => {
    const n = (current + 1) % SLIDES.length;
    setDirection(1);
    setPrev(current);
    setCurrent(n);
  }, [current]);

  const prev_ = useCallback(() => {
    const n = (current - 1 + SLIDES.length) % SLIDES.length;
    setDirection(-1);
    setPrev(current);
    setCurrent(n);
  }, [current]);

  useEffect(() => {
    if (isPaused) return;
    timerRef.current = setInterval(next, 5000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [next, isPaused]);

  const slide = SLIDES[current];

  const isMobile = useIsMobile();

  const heroBgImages = {
    src:
      (isMobile ? slide.imageUrl.mobile : slide.imageUrl.default) ??
      slide.imageUrl.default ??
      slide.imageUrl.mobile,
  };
  return (
    <section
      className="relative w-full h-[calc(100svh-7rem)] overflow-hidden bg-black select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* ── Background Image Layer ─────────────────────────── */}
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={`bg-${current}`}
          className="absolute inset-0 z-0"
          custom={direction}
          variants={{
            enter: (d: number) => ({
              x: d * 60,
              scale: 1.08,
              opacity: 0,
            }),
            center: { x: 0, scale: 1.03, opacity: 1 },
            exit: (d: number) => ({
              x: d * -60,
              scale: 1,
              opacity: 0,
            }),
          }}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 1.1, ease: EASE }}
        >
          <Image
            src={heroBgImages.src}
            alt={slide.label}
            fill
            sizes="100vw"
            className={`w-full h-full object-cover ${slide.imagePos}`}
            loading="eager"
          />
          {/* Gradient overlays */}
          <div
            className={`absolute inset-0 bg-linear-to-r ${slide.bg} opacity-80`}
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-black/20" />
        </motion.div>
      </AnimatePresence>

      {/* ── Grain texture ─────────────────────────────────── */}
      <div
        className="absolute inset-0 z-10 pointer-events-none opacity-[0.035]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px 128px",
        }}
      />

      {/* ── Vertical rule accent ───────────────────────────── */}
      <div
        className="absolute left-[calc(50%-1px)] top-0 h-full w-px z-10 pointer-events-none opacity-10"
        style={{
          background: `linear-gradient(to bottom, transparent, white 30%, white 70%, transparent)`,
        }}
      />

      {/* ── Content Layer ─────────────────────────────────── */}
      <div className="absolute inset-0 z-20 flex flex-col justify-between px-8 md:px-16 py-10 max-w-360 mx-auto">
        {/* Top bar */}
        <div className="flex items-center justify-between">
          {/* Logo wordmark */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-white text-xl font-light tracking-[0.3em] uppercase"
          >
            LUMIÈRE
          </motion.div>

          {/* Category pill */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`tag-${current}`}
              initial={{ opacity: 0, scale: 0.9, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 8 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              className="hidden md:flex items-center gap-2 px-4 py-1.5 border border-white/20 backdrop-blur-sm bg-white/5"
            >
              <span
                className="w-1.5 h-1.5"
                style={{ background: slide.accent }}
              />
              <span className="text-white/70 text-xs tracking-widest uppercase font-light">
                {slide.tag}
              </span>
            </motion.div>
          </AnimatePresence>

          {/* Nav arrows */}
          <div className="flex items-center gap-3">
            <button
              onClick={prev_}
              className="w-10 h-10 border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/60 transition-all duration-300 backdrop-blur-sm bg-white/5 hover:bg-white/10"
              aria-label="Previous slide"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M9 2L4 7L9 12"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              onClick={next}
              className="w-10 h-10 border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/60 transition-all duration-300 backdrop-blur-sm bg-white/5 hover:bg-white/10"
              aria-label="Next slide"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M5 2L10 7L5 12"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Center content */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="flex flex-col gap-5 max-w-2xl">
            {/* Category label */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`cat-${current}`}
                className="flex items-center gap-3"
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 24 }}
                transition={{ duration: 0.5, ease: EASE_OUT }}
              >
                <span
                  className="w-8 h-px"
                  style={{ background: slide.accent }}
                />
                <span
                  className="text-xs tracking-[0.3em] uppercase font-light"
                  style={{ color: slide.accent }}
                >
                  {slide.category} — {slide.label}
                </span>
              </motion.div>
            </AnimatePresence>

            {/* Headline */}
            <div className="overflow-hidden flex flex-col gap-0">
              {slide.headline.map((line, i) => (
                <AnimatePresence key={`${current}-${i}`} mode="wait">
                  <motion.h1
                    key={`hl-${current}-${i}`}
                    className="text-white leading-none font-heading font-light"
                    style={{
                      fontSize: "clamp(3.5rem, 10vw, 8rem)",
                      fontWeight: 300,
                    }}
                    initial={{ y: 80, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -60, opacity: 0 }}
                    transition={{
                      duration: 0.8,
                      delay: i * 0.1,
                      ease: EASE,
                    }}
                  >
                    {line}
                  </motion.h1>
                </AnimatePresence>
              ))}
            </div>

            {/* Sub + CTA */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`sub-${current}`}
                className="flex flex-col sm:flex-row items-start sm:items-center gap-5 mt-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6, delay: 0.25, ease: EASE_OUT }}
              >
                <span className="text-white/40 text-sm tracking-widest uppercase font-light">
                  {slide.sub}
                </span>
                <span className="hidden sm:block w-px h-4 bg-white/20" />
                <Button
                  size={`lg`}
                  className="group flex items-center gap-3 px-6 py-3 text-sm tracking-wider uppercase font-light transition-all duration-300 hover:scale-105"
                  style={{
                    background: slide.accent,
                    color: "#0a0a0a",
                    boxShadow: `0 0 30px ${slide.accent}30`,
                  }}
                >
                  <span style={{ letterSpacing: "0.15em" }}>{slide.cta}</span>
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    <path
                      d="M2 6H10M7 3L10 6L7 9"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Button>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Stat card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`stat-${current}`}
              className="hidden md:flex flex-col gap-1 p-5 rounded-2xl border border-white/10 backdrop-blur-md bg-white/5 min-w-35 mb-10"
              initial={{ opacity: 0, scale: 0.85, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: -20 }}
              transition={{ duration: 0.5, delay: 0.3, ease: EASE_OUT }}
            >
              <span
                className="text-4xl font-extralight leading-none"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  color: slide.accent,
                }}
              >
                {slide.stat.value}+
              </span>
              <span className="text-white/40 text-xs tracking-widest uppercase font-light">
                {slide.stat.label}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* ── Slide thumbnails strip (desktop) ──────────────── */}
      <div className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3 max-w-360 mx-auto">
        {SLIDES.map((s, i) => (
          <button
            key={s.id}
            onClick={() => goTo(i)}
            className="group relative overflow-hidden transition-all duration-500"
            style={{
              width: i === current ? "72px" : "48px",
              height: "64px",
              opacity: i === current ? 1 : 0.4,
              outline: i === current ? `1.5px solid ${s.accent}` : "none",
              outlineOffset: "2px",
            }}
            aria-label={`Go to ${s.label}`}
          >
            <Image
              src={s.imageUrl.default}
              alt={s.label}
              fill
              sizes="(max-width: 1024px) 48px, 72px"
              className={`w-full h-full object-cover ${s.imagePos} transition-transform duration-500 group-hover:scale-110 origin-right`}
            />
            <div className="absolute inset-0 bg-black/40" />
            {i === current && (
              <span
                className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[8px] tracking-widest uppercase font-light"
                style={{ color: s.accent }}
              >
                {s.label}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* ── Bottom decorations ─────────────────────────────── */}
      <ProgressBar current={current} total={SLIDES.length} onGo={goTo} />
      <SlideCounter current={current} total={SLIDES.length} />
      <ScrollIndicator />
    </section>
  );
};

export default Hero;
