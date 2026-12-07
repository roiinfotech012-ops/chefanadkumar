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

const FORK_THEORY_PAGES: BookPageItem[] = [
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

type FlipState = {
  direction: "next" | "prev";
  fromIndex: number;
  toIndex: number;
} | null;

const FLIP_DURATION_MS = 760;

export default function ForkTheoryBook() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipState, setFlipState] = useState<FlipState>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const total = FORK_THEORY_PAGES.length;

  // Preload adjacent pages for instant, zero-flicker page turns
  useEffect(() => {
    [currentIndex - 1, currentIndex + 1, currentIndex + 2].forEach((idx) => {
      if (idx >= 0 && idx < total) {
        const img = new window.Image();
        img.src = FORK_THEORY_PAGES[idx].src;
      }
    });
  }, [currentIndex, total]);

  const flipTo = useCallback(
    (targetIdx: number) => {
      if (flipState) return;
      if (targetIdx < 0 || targetIdx >= total || targetIdx === currentIndex) {
        return;
      }
      const direction = targetIdx > currentIndex ? "next" : "prev";
      setFlipState({
        direction,
        fromIndex: currentIndex,
        toIndex: targetIdx,
      });

      setTimeout(() => {
        setCurrentIndex(targetIdx);
        setFlipState(null);
      }, FLIP_DURATION_MS);
    },
    [currentIndex, flipState, total]
  );

  const handleNext = useCallback(() => {
    flipTo(currentIndex + 1);
  }, [currentIndex, flipTo]);

  const handlePrev = useCallback(() => {
    flipTo(currentIndex - 1);
  }, [currentIndex, flipTo]);

  // Keyboard navigation (Left / Right arrow keys)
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

  const displayIndex = flipState ? flipState.toIndex : currentIndex;
  const activePage = FORK_THEORY_PAGES[displayIndex];

  // Determine static base page shown underneath the flipping leaf
  const basePageIndex = flipState
    ? flipState.direction === "next"
      ? flipState.toIndex
      : flipState.fromIndex
    : currentIndex;

  // Determine the leaf that is actively turning in 3D space
  const turningLeafIndex = flipState
    ? flipState.direction === "next"
      ? flipState.fromIndex
      : flipState.toIndex
    : null;

  const remainingRightPages = Math.min(6, total - 1 - displayIndex);
  const turnedLeftPages = Math.min(6, displayIndex);

  return (
    <div
      ref={containerRef}
      className={`w-full flex flex-col items-center justify-center ${
        isFullscreen
          ? "min-h-screen bg-[#070B0E] p-4 sm:p-8"
          : "space-y-8"
      }`}
    >
      {/* Top Book Status & Fullscreen Bar */}
      <div className="w-full max-w-[1160px] flex flex-wrap items-center justify-between gap-3 px-1">
        <div className="flex items-center gap-2.5 text-xs font-sans uppercase tracking-[0.2em] text-[#DCA54C]">
          <BookOpen className="w-4 h-4" />
          <span>
            Page {String(displayIndex + 1).padStart(2, "0")} / {total}
          </span>
          <span className="text-white/35">•</span>
          <span className="text-white/85">{activePage.label}</span>
        </div>

        <div className="flex items-center gap-2">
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
      </div>

      {/* 3D Luxury Hardcover Menu Book Stage */}
      <div
        className="relative w-full max-w-[1160px] select-none"
        style={{ perspective: "2400px" }}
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
        {/* Hardcover Leather Outer Frame & Book Drop Shadow */}
        <div className="relative rounded-[18px] sm:rounded-[24px] p-2 sm:p-3 bg-gradient-to-br from-[#1B2228] via-[#0E1317] to-[#090C0F] border border-[#DCA54C]/35 shadow-[0_35px_90px_rgba(0,0,0,0.85),0_0_50px_rgba(220,165,76,0.08)]">
          {/* Left Spine Binding Strip */}
          <div className="absolute left-0 top-2 bottom-2 w-4 sm:w-6 rounded-l-[16px] bg-gradient-to-r from-[#080A0C] via-[#262E35] to-transparent z-30 pointer-events-none border-r border-[#DCA54C]/20" />

          {/* Stacked Paper Edges (Left — Already Turned Pages) */}
          {turnedLeftPages > 0 && (
            <div
              className="hidden sm:block absolute left-1 top-4 bottom-4 rounded-l-md bg-gradient-to-r from-[#2A2620] via-[#CBB896]/35 to-transparent pointer-events-none z-20"
              style={{ width: `${turnedLeftPages * 2}px` }}
            />
          )}

          {/* Stacked Paper Edges (Right — Remaining Pages Thickness) */}
          {remainingRightPages > 0 && (
            <div
              className="hidden sm:block absolute right-1 top-4 bottom-4 rounded-r-md pointer-events-none z-20"
              style={{
                width: `${remainingRightPages * 2.5}px`,
                backgroundImage:
                  "repeating-linear-gradient(to right, rgba(220,165,76,0.35) 0px, rgba(20,24,28,0.9) 1.5px, rgba(246,241,232,0.22) 2.5px)",
              }}
            />
          )}

          {/* Book Viewport (Exact 16:9 PDF Aspect Ratio) */}
          <div
            className="relative w-full aspect-[16/9] rounded-[12px] sm:rounded-[16px] overflow-hidden bg-[#0B1014]"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Base Page Layer (Underneath the Turning Leaf) */}
            <div className="absolute inset-0 z-10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={FORK_THEORY_PAGES[basePageIndex].src}
                alt={`Fork Theory — Page ${basePageIndex + 1}`}
                className="w-full h-full object-cover"
              />
              {/* Subtle Spine Inner Crease Shadow */}
              <div className="absolute inset-y-0 left-0 w-10 sm:w-16 bg-gradient-to-r from-black/55 via-black/15 to-transparent pointer-events-none" />
            </div>

            {/* Active 3D Flipping Page Leaf (Rotates Around Left Book Spine!) */}
            {flipState && turningLeafIndex !== null && (
              <motion.div
                key={`leaf-${flipState.direction}-${turningLeafIndex}`}
                initial={{
                  rotateY: flipState.direction === "next" ? 0 : -172,
                  boxShadow:
                    flipState.direction === "next"
                      ? "0px 0px 0px rgba(0,0,0,0)"
                      : "-25px 0px 60px rgba(0,0,0,0.75)",
                }}
                animate={{
                  rotateY: flipState.direction === "next" ? -172 : 0,
                  boxShadow:
                    flipState.direction === "next"
                      ? "-28px 0px 65px rgba(0,0,0,0.8)"
                      : "0px 0px 0px rgba(0,0,0,0)",
                }}
                transition={{
                  duration: FLIP_DURATION_MS / 1000,
                  ease: [0.38, 0.04, 0.22, 1],
                }}
                style={{
                  transformOrigin: "left center",
                  transformStyle: "preserve-3d",
                  backfaceVisibility: "hidden",
                }}
                className="absolute inset-0 z-30 will-change-transform rounded-r-[12px] overflow-hidden"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={FORK_THEORY_PAGES[turningLeafIndex].src}
                  alt={`Turning Page ${turningLeafIndex + 1}`}
                  className="w-full h-full object-cover"
                />

                {/* Realistic Page-Turn Lighting Sheen & Fold Gradient */}
                <motion.div
                  initial={{ opacity: flipState.direction === "next" ? 0 : 0.55 }}
                  animate={{ opacity: flipState.direction === "next" ? 0.65 : 0 }}
                  transition={{ duration: FLIP_DURATION_MS / 1000, ease: "easeInOut" }}
                  className="absolute inset-0 bg-gradient-to-r from-black/60 via-white/10 to-black/55 pointer-events-none"
                />
              </motion.div>
            )}

            {/* Dynamic Cast Shadow On Base Page During Flip */}
            {flipState && (
              <motion.div
                initial={{ opacity: flipState.direction === "next" ? 0.6 : 0 }}
                animate={{ opacity: flipState.direction === "next" ? 0 : 0.6 }}
                transition={{ duration: FLIP_DURATION_MS / 1000, ease: "easeOut" }}
                className="absolute inset-0 z-20 bg-gradient-to-r from-black/75 via-black/30 to-transparent pointer-events-none"
              />
            )}

            {/* Invisible Left / Right Half Click Zones for Natural Book Turning */}
            {displayIndex > 0 && (
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous page"
                className="group absolute inset-y-0 left-0 w-[22%] z-40 flex items-center justify-start pl-3 sm:pl-5 bg-gradient-to-r from-black/35 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 cursor-pointer focus:outline-none"
              >
                <span className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/75 border border-[#DCA54C]/60 text-[#DCA54C] flex items-center justify-center shadow-xl">
                  <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                </span>
              </button>
            )}

            {displayIndex < total - 1 && (
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next page"
                className="group absolute inset-y-0 right-0 w-[22%] z-40 flex items-center justify-end pr-3 sm:pr-5 bg-gradient-to-l from-black/35 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 cursor-pointer focus:outline-none"
              >
                <span className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/75 border border-[#DCA54C]/60 text-[#DCA54C] flex items-center justify-center shadow-xl">
                  <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                </span>
              </button>
            )}

            {/* Subtle Folded Page Corner Hint on Bottom-Right */}
            {displayIndex < total - 1 && !flipState && (
              <button
                type="button"
                onClick={handleNext}
                aria-label="Turn to next page"
                className="absolute bottom-0 right-0 z-40 w-12 h-12 sm:w-16 sm:h-16 cursor-pointer group focus:outline-none"
              >
                <span className="block w-full h-full bg-gradient-to-tl from-[#DCA54C]/40 via-[#DCA54C]/15 to-transparent group-hover:from-[#DCA54C]/70 transition-all duration-300 rounded-tl-2xl" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Primary Previous / Next Controls */}
      <div className="w-full max-w-[1160px] flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={handlePrev}
          disabled={displayIndex === 0 || Boolean(flipState)}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#DCA54C]/50 bg-[#141413] hover:bg-[#DCA54C] text-white hover:text-[#0B0B0A] font-sans text-xs font-bold uppercase tracking-[0.2em] transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous Page</span>
        </button>

        <div className="text-center hidden sm:block">
          <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-ivory/50">
            Click Next, Tap Page Edge, or Use Arrow Keys to Flip Pages
          </p>
        </div>

        <button
          type="button"
          onClick={handleNext}
          disabled={displayIndex === total - 1 || Boolean(flipState)}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#DCA54C] hover:bg-[#ebba63] text-[#0B0B0A] font-sans text-xs font-bold uppercase tracking-[0.2em] shadow-[0_8px_28px_rgba(220,165,76,0.28)] transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <span>{displayIndex === 0 ? "Open Book" : "Next Page"}</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Chapter / Page Quick-Jump Strip */}
      <div className="w-full max-w-[1160px] flex flex-wrap items-center justify-center gap-2 pt-2">
        {FORK_THEORY_PAGES.map((page, idx) => {
          const isActive = idx === displayIndex;
          return (
            <button
              key={page.number}
              type="button"
              onClick={() => flipTo(idx)}
              className={`px-3 py-1.5 rounded-full text-[11px] font-sans uppercase tracking-wider transition-all cursor-pointer ${
                isActive
                  ? "bg-[#DCA54C] text-[#0B0B0A] font-bold shadow-md shadow-gold/20"
                  : "bg-white/5 text-white/65 hover:bg-white/10 hover:text-white border border-white/10"
              }`}
            >
              {String(page.number).padStart(2, "0")} {page.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
