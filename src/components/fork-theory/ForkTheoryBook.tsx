"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Maximize2,
  Minimize2,
} from "lucide-react";

interface BookPageItem {
  number: number;
  label: string;
  src: string;
}

const PAGES: BookPageItem[] = [
  { number: 1, label: "Cover", src: "/images/fork-theory-book/page-01.jpg" },
  { number: 2, label: "About Anand", src: "/images/fork-theory-book/page-02.jpg" },
  { number: 3, label: "Brand & Position", src: "/images/fork-theory-book/page-03.jpg" },
  { number: 4, label: "Core Services", src: "/images/fork-theory-book/page-04.jpg" },
  { number: 5, label: "Concept & Dev", src: "/images/fork-theory-book/page-05.jpg" },
  { number: 6, label: "Menu Engineering", src: "/images/fork-theory-book/page-06.jpg" },
  { number: 7, label: "Kitchen Workflow", src: "/images/fork-theory-book/page-07.jpg" },
  { number: 8, label: "SOP & Audits", src: "/images/fork-theory-book/page-08.jpg" },
  { number: 9, label: "Staff Training", src: "/images/fork-theory-book/page-09.jpg" },
  { number: 10, label: "Pre-Opening", src: "/images/fork-theory-book/page-10.jpg" },
  { number: 11, label: "Turnaround", src: "/images/fork-theory-book/page-11.jpg" },
  { number: 12, label: "Multi-Unit", src: "/images/fork-theory-book/page-12.jpg" },
  { number: 13, label: "Trusted Clients", src: "/images/fork-theory-book/page-13.jpg" },
  { number: 14, label: "Get in Touch", src: "/images/fork-theory-book/page-14.jpg" },
  { number: 15, label: "Thank You", src: "/images/fork-theory-book/page-15.jpg" },
];

// Spread 0: Closed Front Cover (Left = null, Right = Page 1)
// Spreads 1..7: Open 2-Page Spreads (Pages 2-3, 4-5, 6-7, 8-9, 10-11, 12-13, 14-15)
interface BookSpread {
  left: BookPageItem | null;
  right: BookPageItem | null;
  title: string;
}

const SPREADS: BookSpread[] = [
  { left: null, right: PAGES[0], title: "01 Cover" },
  { left: PAGES[1], right: PAGES[2], title: "02–03 About & Brand" },
  { left: PAGES[3], right: PAGES[4], title: "04–05 Services & Concept" },
  { left: PAGES[5], right: PAGES[6], title: "06–07 Menu & Kitchen" },
  { left: PAGES[7], right: PAGES[8], title: "08–09 SOP & Training" },
  { left: PAGES[9], right: PAGES[10], title: "10–11 Launch & Growth" },
  { left: PAGES[11], right: PAGES[12], title: "12–13 Scale & Clients" },
  { left: PAGES[13], right: PAGES[14], title: "14–15 Contact & Closing" },
];

type FlipAnim = {
  direction: "next" | "prev";
  fromSpread: number;
  toSpread: number;
} | null;

const FLIP_MS = 820;

export default function ForkTheoryBook() {
  const [spreadIndex, setSpreadIndex] = useState(0);
  const [flip, setFlip] = useState<FlipAnim>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const totalSpreads = SPREADS.length;

  // Preload all 15 pages smoothly so every 2-sided sheet turn is instant
  useEffect(() => {
    PAGES.forEach((p) => {
      const img = new window.Image();
      img.src = p.src;
    });
  }, []);

  const flipToSpread = useCallback(
    (target: number) => {
      if (flip) return;
      if (target < 0 || target >= totalSpreads || target === spreadIndex) return;

      const direction = target > spreadIndex ? "next" : "prev";
      setFlip({
        direction,
        fromSpread: spreadIndex,
        toSpread: target,
      });

      setTimeout(() => {
        setSpreadIndex(target);
        setFlip(null);
      }, FLIP_MS);
    },
    [flip, spreadIndex, totalSpreads]
  );

  const handleNext = useCallback(() => {
    flipToSpread(spreadIndex + 1);
  }, [spreadIndex, flipToSpread]);

  const handlePrev = useCallback(() => {
    flipToSpread(spreadIndex - 1);
  }, [spreadIndex, flipToSpread]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        handleNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleNext, handlePrev]);

  const toggleFullscreen = async () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      await containerRef.current.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      await document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const activeSpreadIdx = flip ? flip.toSpread : spreadIndex;
  const activeSpread = SPREADS[activeSpreadIdx];

  // Static left & right pages resting underneath the flipping double-sided sheet:
  // - Turning NEXT (from -> to):
  //     Left static = from.left
  //     Right static = to.right
  //     Turning sheet (anchored at center spine, rotates 0deg -> -180deg):
  //       Front face = from.right
  //       Back face  = to.left
  // - Turning PREV (from -> to):
  //     Left static = to.left
  //     Right static = from.right
  //     Turning sheet (anchored at center spine, rotates -180deg -> 0deg):
  //       Front face = to.right
  //       Back face  = from.left
  const leftStaticPage = flip
    ? flip.direction === "next"
      ? SPREADS[flip.fromSpread].left
      : SPREADS[flip.toSpread].left
    : SPREADS[spreadIndex].left;

  const rightStaticPage = flip
    ? flip.direction === "next"
      ? SPREADS[flip.toSpread].right
      : SPREADS[flip.fromSpread].right
    : SPREADS[spreadIndex].right;

  const sheetFrontPage = flip
    ? flip.direction === "next"
      ? SPREADS[flip.fromSpread].right
      : SPREADS[flip.toSpread].right
    : null;

  const sheetBackPage = flip
    ? flip.direction === "next"
      ? SPREADS[flip.toSpread].left
      : SPREADS[flip.fromSpread].left
    : null;

  const isClosedCover = !flip && spreadIndex === 0;
  const leftEdgeThickness = Math.min(7, activeSpreadIdx);
  const rightEdgeThickness = Math.min(7, totalSpreads - 1 - activeSpreadIdx);

  return (
    <div
      ref={containerRef}
      className={`w-full flex flex-col items-center justify-center ${
        isFullscreen
          ? "min-h-screen bg-[#06090C] p-4 sm:p-6"
          : "space-y-7"
      }`}
    >
      {/* Top Status & Fullscreen Bar */}
      <div className="w-full max-w-[1400px] flex flex-wrap items-center justify-between gap-3 px-1">
        <div className="flex items-center gap-2.5 text-xs font-sans uppercase tracking-[0.2em] text-[#DCA54C]">
          <BookOpen className="w-4 h-4" />
          <span>{activeSpread.title}</span>
          <span className="text-white/35">•</span>
          <span className="text-white/75">
            Spread {activeSpreadIdx + 1} / {totalSpreads} (15 Pages)
          </span>
        </div>

        <button
          type="button"
          onClick={toggleFullscreen}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-sans text-white/80 hover:text-gold transition-colors cursor-pointer"
        >
          {isFullscreen ? (
            <>
              <Minimize2 className="w-3.5 h-3.5" />
              <span>Exit Fullscreen</span>
            </>
          ) : (
            <>
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Fullscreen Book</span>
            </>
          )}
        </button>
      </div>

      {/* 3D Open 2-Side Menu Book Stage */}
      <div
        className="relative w-full max-w-[1400px] select-none flex items-center justify-center"
        style={{ perspective: "2600px" }}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchStartX.current;
          if (dx < -45) handleNext();
          if (dx > 45) handlePrev();
          touchStartX.current = null;
        }}
      >
        {/* Hardcover Leather Outer Book Cover */}
        <motion.div
          animate={{
            x: isClosedCover ? "-18%" : "0%",
          }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full rounded-[16px] sm:rounded-[22px] p-1.5 sm:p-2.5 bg-gradient-to-br from-[#1C2329] via-[#0E1318] to-[#080B0E] border border-[#DCA54C]/40 shadow-[0_38px_95px_rgba(0,0,0,0.88),0_0_55px_rgba(220,165,76,0.08)]"
        >
          {/* Stacked Paper Edges (Far Left) */}
          {leftEdgeThickness > 0 && (
            <div
              className="hidden sm:block absolute left-0.5 top-3 bottom-3 rounded-l-md pointer-events-none z-20"
              style={{
                width: `${leftEdgeThickness * 2}px`,
                backgroundImage:
                  "repeating-linear-gradient(to right, rgba(220,165,76,0.35) 0px, rgba(16,20,24,0.92) 1.5px, rgba(246,241,232,0.22) 2.5px)",
              }}
            />
          )}

          {/* Stacked Paper Edges (Far Right) */}
          {rightEdgeThickness > 0 && (
            <div
              className="hidden sm:block absolute right-0.5 top-3 bottom-3 rounded-r-md pointer-events-none z-20"
              style={{
                width: `${rightEdgeThickness * 2}px`,
                backgroundImage:
                  "repeating-linear-gradient(to right, rgba(220,165,76,0.35) 0px, rgba(16,20,24,0.92) 1.5px, rgba(246,241,232,0.22) 2.5px)",
              }}
            />
          )}

          {/* Open 2-Side Spread Container (Two 16:9 Sheets Side-by-Side = 32:9, min readable height) */}
          <div
            className="relative w-full aspect-[32/10] sm:aspect-[32/9.5] rounded-[10px] sm:rounded-[14px] overflow-visible bg-[#090D11]"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* LEFT SIDE PAGE (Static Base) */}
            <div className="absolute inset-y-0 left-0 w-1/2 rounded-l-[10px] sm:rounded-l-[14px] overflow-hidden bg-[#0A0E12] z-10 border-r border-black/70">
              {leftStaticPage ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={leftStaticPage.src}
                    alt={`Fork Theory — Page ${leftStaticPage.number}`}
                    className="w-full h-full object-contain bg-[#0D1318]"
                  />
                  {/* Center Spine Gutter Shadow on Right Edge of Left Page */}
                  <div className="absolute inset-y-0 right-0 w-10 sm:w-16 bg-gradient-to-l from-black/70 via-black/25 to-transparent pointer-events-none" />
                  {/* Page Number Pill */}
                  <span className="absolute bottom-2.5 left-3 px-2 py-0.5 rounded bg-black/65 text-[10px] font-sans text-[#DCA54C] tracking-widest">
                    {String(leftStaticPage.number).padStart(2, "0")}
                  </span>
                </>
              ) : (
                /* Inside Hardcover Velvet / Leather Left Board When Cover Is Closed */
                <div className="w-full h-full bg-gradient-to-br from-[#0B0F13] via-[#0F151B] to-[#080B0E] flex flex-col items-center justify-center p-6 text-center border-r border-[#DCA54C]/20">
                  <span className="font-serif text-lg sm:text-2xl text-[#DCA54C]/80 tracking-[0.25em] uppercase">
                    FORK THEORY
                  </span>
                  <span className="mt-2 font-sans text-[10px] sm:text-xs text-white/40 uppercase tracking-[0.22em]">
                    Click &ldquo;Open Book&rdquo; or Right Page to Flip
                  </span>
                </div>
              )}
            </div>

            {/* RIGHT SIDE PAGE (Static Base) */}
            <div className="absolute inset-y-0 right-0 w-1/2 rounded-r-[10px] sm:rounded-r-[14px] overflow-hidden bg-[#0A0E12] z-10 border-l border-black/70">
              {rightStaticPage && (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={rightStaticPage.src}
                    alt={`Fork Theory — Page ${rightStaticPage.number}`}
                    className="w-full h-full object-contain bg-[#0D1318]"
                  />
                  {/* Center Spine Gutter Shadow on Left Edge of Right Page */}
                  <div className="absolute inset-y-0 left-0 w-10 sm:w-16 bg-gradient-to-r from-black/70 via-black/25 to-transparent pointer-events-none" />
                  {/* Page Number Pill */}
                  <span className="absolute bottom-2.5 right-3 px-2 py-0.5 rounded bg-black/65 text-[10px] font-sans text-[#DCA54C] tracking-widest">
                    {String(rightStaticPage.number).padStart(2, "0")}
                  </span>
                </>
              )}
            </div>

            {/* Center Gold Book Spine Crease Line */}
            <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[3px] bg-gradient-to-b from-[#DCA54C]/40 via-black/90 to-[#DCA54C]/40 z-20 pointer-events-none shadow-[0_0_16px_rgba(0,0,0,0.95)]" />

            {/* REAL DOUBLE-SIDED 3D FLIPPING SHEET (Anchored at Center Spine!) */}
            {flip && sheetFrontPage && sheetBackPage && (
              <motion.div
                key={`sheet-${flip.direction}-${flip.fromSpread}-${flip.toSpread}`}
                initial={{
                  rotateY: flip.direction === "next" ? 0 : -180,
                }}
                animate={{
                  rotateY: flip.direction === "next" ? -180 : 0,
                }}
                transition={{
                  duration: FLIP_MS / 1000,
                  ease: [0.42, 0.04, 0.22, 1],
                }}
                style={{
                  transformOrigin: "left center",
                  transformStyle: "preserve-3d",
                }}
                className="absolute inset-y-0 left-1/2 w-1/2 z-30 will-change-transform"
              >
                {/* FRONT SIDE OF SHEET (Visible from 0deg -> -90deg) */}
                <div
                  style={{ backfaceVisibility: "hidden" }}
                  className="absolute inset-0 rounded-r-[10px] sm:rounded-r-[14px] overflow-hidden bg-[#0D1318] shadow-[14px_0_40px_rgba(0,0,0,0.65)]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={sheetFrontPage.src}
                    alt={`Sheet Front — Page ${sheetFrontPage.number}`}
                    className="w-full h-full object-contain bg-[#0D1318]"
                  />
                  {/* Spine Shadow + Turning Sheen */}
                  <div className="absolute inset-y-0 left-0 w-10 sm:w-14 bg-gradient-to-r from-black/65 to-transparent pointer-events-none" />
                  <motion.div
                    initial={{ opacity: flip.direction === "next" ? 0 : 0.45 }}
                    animate={{ opacity: flip.direction === "next" ? 0.45 : 0 }}
                    transition={{ duration: FLIP_MS / 1000 }}
                    className="absolute inset-0 bg-gradient-to-l from-black/45 via-white/10 to-black/35 pointer-events-none"
                  />
                </div>

                {/* BACK SIDE OF SHEET (Visible from -90deg -> -180deg, lands on Left!) */}
                <div
                  style={{
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                  className="absolute inset-0 rounded-l-[10px] sm:rounded-l-[14px] overflow-hidden bg-[#0D1318] shadow-[-14px_0_40px_rgba(0,0,0,0.65)]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={sheetBackPage.src}
                    alt={`Sheet Back — Page ${sheetBackPage.number}`}
                    className="w-full h-full object-contain bg-[#0D1318]"
                  />
                  {/* Spine Shadow + Landing Sheen */}
                  <div className="absolute inset-y-0 right-0 w-10 sm:w-14 bg-gradient-to-l from-black/65 to-transparent pointer-events-none" />
                  <motion.div
                    initial={{ opacity: flip.direction === "next" ? 0.45 : 0 }}
                    animate={{ opacity: flip.direction === "next" ? 0 : 0.45 }}
                    transition={{ duration: FLIP_MS / 1000 }}
                    className="absolute inset-0 bg-gradient-to-r from-black/45 via-white/10 to-black/35 pointer-events-none"
                  />
                </div>
              </motion.div>
            )}

            {/* Clickable Left Half (Flip Back) */}
            {activeSpreadIdx > 0 && (
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Turn to previous spread"
                className="group absolute inset-y-0 left-0 w-1/2 z-40 flex items-center justify-start pl-3 sm:pl-5 opacity-0 hover:opacity-100 transition-opacity duration-300 cursor-pointer focus:outline-none"
              >
                <span className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/75 border border-[#DCA54C]/60 text-[#DCA54C] flex items-center justify-center shadow-xl">
                  <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                </span>
              </button>
            )}

            {/* Clickable Right Half (Flip Forward) */}
            {activeSpreadIdx < totalSpreads - 1 && (
              <button
                type="button"
                onClick={handleNext}
                aria-label="Turn to next spread"
                className="group absolute inset-y-0 right-0 w-1/2 z-40 flex items-center justify-end pr-3 sm:pr-5 opacity-0 hover:opacity-100 transition-opacity duration-300 cursor-pointer focus:outline-none"
              >
                <span className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/75 border border-[#DCA54C]/60 text-[#DCA54C] flex items-center justify-center shadow-xl">
                  <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                </span>
              </button>
            )}

            {/* Subtle Folded Page Corner Cue on Bottom-Right */}
            {activeSpreadIdx < totalSpreads - 1 && !flip && (
              <div className="pointer-events-none absolute bottom-0 right-0 z-30 w-10 h-10 sm:w-14 sm:h-14 bg-gradient-to-tl from-[#DCA54C]/35 via-[#DCA54C]/10 to-transparent rounded-tl-2xl" />
            )}
          </div>
        </motion.div>
      </div>

      {/* Previous / Next Controls */}
      <div className="w-full max-w-[1400px] flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={handlePrev}
          disabled={activeSpreadIdx === 0 || Boolean(flip)}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#DCA54C]/50 bg-[#141413] hover:bg-[#DCA54C] text-white hover:text-[#0B0B0A] font-sans text-xs font-bold uppercase tracking-[0.2em] transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous Sheet</span>
        </button>

        <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-ivory/50 hidden sm:block">
          Click Left / Right Page or Use Arrow Keys to Flip Sheets
        </p>

        <button
          type="button"
          onClick={handleNext}
          disabled={activeSpreadIdx === totalSpreads - 1 || Boolean(flip)}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#DCA54C] hover:bg-[#ebba63] text-[#0B0B0A] font-sans text-xs font-bold uppercase tracking-[0.2em] shadow-[0_8px_28px_rgba(220,165,76,0.28)] transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <span>{activeSpreadIdx === 0 ? "Open Book" : "Next Sheet"}</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Quick-Jump Spread Pills */}
      <div className="w-full max-w-[1400px] flex flex-wrap items-center justify-center gap-2 pt-1">
        {SPREADS.map((spread, idx) => {
          const isActive = idx === activeSpreadIdx;
          return (
            <button
              key={spread.title}
              type="button"
              onClick={() => flipToSpread(idx)}
              className={`px-3.5 py-1.5 rounded-full text-[11px] font-sans uppercase tracking-wider transition-all cursor-pointer ${
                isActive
                  ? "bg-[#DCA54C] text-[#0B0B0A] font-bold shadow-md shadow-gold/20"
                  : "bg-white/5 text-white/65 hover:bg-white/10 hover:text-white border border-white/10"
              }`}
            >
              {spread.title}
            </button>
          );
        })}
      </div>
    </div>
  );
}
