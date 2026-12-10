"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Maximize2,
  Minimize2,
  Volume2,
  VolumeX,
  ZoomIn,
  ZoomOut,
  FileText,
  X,
  Play,
  Pause,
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

interface BookSpread {
  left: BookPageItem | null;
  right: BookPageItem | null;
  title: string;
}

function buildSpreads(pages: BookPageItem[]): BookSpread[] {
  if (!pages.length) return [];
  const spreads: BookSpread[] = [
    {
      left: null,
      right: pages[0],
      title: `01 ${pages[0].label || "Cover"}`,
    },
  ];
  for (let i = 1; i < pages.length; i += 2) {
    const left = pages[i];
    const right = pages[i + 1] ?? null;
    const numLeft = String(left.number).padStart(2, "0");
    if (right) {
      const numRight = String(right.number).padStart(2, "0");
      spreads.push({
        left,
        right,
        title: `${numLeft}–${numRight} ${left.label}`,
      });
    } else {
      spreads.push({
        left,
        right: null,
        title: `${numLeft} ${left.label}`,
      });
    }
  }
  return spreads;
}

type FlipAnim = {
  direction: "next" | "prev";
  fromSpread: number;
  toSpread: number;
} | null;

const FLIP_MS = 860;
const SPIRAL_RING_COUNT = 20;

function SpiralBinding({ mode }: { mode: "cover" | "spread" }) {
  const rings = Array.from({ length: SPIRAL_RING_COUNT }, (_, i) => i);

  if (mode === "cover") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-1.5 sm:-left-2 top-3 bottom-3 w-7 sm:w-9 z-30 flex flex-col justify-between py-2"
      >
        {rings.map((idx) => (
          <svg
            key={idx}
            viewBox="0 0 44 18"
            className="w-full h-3 sm:h-3.5 overflow-visible"
            fill="none"
          >
            <defs>
              <linearGradient id={`coverWire-${idx}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="48%" stopColor="#E6E9EE" />
                <stop offset="100%" stopColor="#7C8590" />
              </linearGradient>
            </defs>
            {/* Small punched hole on cover edge */}
            <circle cx="34" cy="11" r="2.6" fill="#050709" />
            <circle cx="34" cy="11" r="2.6" stroke="rgba(255,255,255,0.14)" strokeWidth="0.6" />
            {/* Cast shadow */}
            <path
              d="M 4 12 C 10 3, 27 3, 34 11"
              stroke="rgba(0,0,0,0.65)"
              strokeWidth="3.2"
              strokeLinecap="round"
              transform="translate(0, 2)"
            />
            {/* Thin curved white spiral wire */}
            <path
              d="M 4 12 C 10 3, 27 3, 34 11"
              stroke={`url(#coverWire-${idx})`}
              strokeWidth="2.3"
              strokeLinecap="round"
            />
            {/* Thin specular highlight */}
            <path
              d="M 8 8.2 C 14 3.8, 24 3.8, 30 8.2"
              stroke="#FFFFFF"
              strokeWidth="0.7"
              strokeLinecap="round"
              opacity="0.9"
            />
          </svg>
        ))}
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-3 bottom-3 w-7 sm:w-9 z-40 flex flex-col justify-between py-2"
    >
      {rings.map((idx) => (
        <svg
          key={idx}
          viewBox="0 0 44 16"
          className="w-full h-2.5 sm:h-3 overflow-visible"
          fill="none"
        >
          <defs>
            <linearGradient id={`spreadWire-${idx}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="45%" stopColor="#ECEFF4" />
              <stop offset="82%" stopColor="#A6B0BC" />
              <stop offset="100%" stopColor="#69737F" />
            </linearGradient>
          </defs>

          {/* Small die-cut punched holes sitting inside the dedicated binding margin */}
          <ellipse cx="6" cy="9.5" rx="2.1" ry="1.9" fill="#030507" />
          <ellipse cx="6" cy="9.5" rx="2.1" ry="1.9" stroke="rgba(255,255,255,0.14)" strokeWidth="0.5" />
          <ellipse cx="38" cy="9.5" rx="2.1" ry="1.9" fill="#030507" />
          <ellipse cx="38" cy="9.5" rx="2.1" ry="1.9" stroke="rgba(255,255,255,0.14)" strokeWidth="0.5" />

          {/* Soft curved shadow */}
          <path
            d="M 6 9.5 C 12 2.2, 32 2.2, 38 9.5"
            stroke="rgba(0,0,0,0.72)"
            strokeWidth="2.6"
            strokeLinecap="round"
            transform="translate(0, 1.8)"
          />

          {/* Thin arched white spiral wire */}
          <path
            d="M 6 9.5 C 12 2.2, 32 2.2, 38 9.5"
            stroke={`url(#spreadWire-${idx})`}
            strokeWidth="1.75"
            strokeLinecap="round"
          />

          {/* Fine glossy specular highlight */}
          <path
            d="M 11 5.9 C 16 2.9, 28 2.9, 33 5.9"
            stroke="#FFFFFF"
            strokeWidth="0.6"
            strokeLinecap="round"
            opacity="0.95"
          />
        </svg>
      ))}
    </div>
  );
}

// Soft synthesized paper-turn swoosh via Web Audio API (no external files)
function playPaperFlipSound() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const duration = 0.24;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const env = Math.sin((i / bufferSize) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env * 0.12;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1100, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(
      420,
      ctx.currentTime + duration
    );
    filter.Q.value = 1.2;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.01, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.28, ctx.currentTime + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start();
    noise.onended = () => {
      void ctx.close();
    };
  } catch {
    // Ignore audio context restrictions
  }
}

function MobileSpiralBinding() {
  const rings = Array.from({ length: 10 }, (_, i) => i);
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-0.5 top-2 bottom-2 w-5 z-30 flex flex-col justify-between py-1 overflow-hidden"
    >
      {rings.map((idx) => (
        <svg
          key={idx}
          viewBox="0 0 36 16"
          className="w-full h-2.5 shrink-0"
          fill="none"
        >
          <defs>
            <linearGradient id={`mobWire-${idx}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="50%" stopColor="#E6E9EE" />
              <stop offset="100%" stopColor="#7C8590" />
            </linearGradient>
          </defs>
          <circle cx="28" cy="9.5" r="2.2" fill="#050709" />
          <path
            d="M 3 10.5 C 9 2.5, 22 2.5, 28 9.5"
            stroke="rgba(0,0,0,0.65)"
            strokeWidth="2.8"
            strokeLinecap="round"
            transform="translate(0, 1.5)"
          />
          <path
            d="M 3 10.5 C 9 2.5, 22 2.5, 28 9.5"
            stroke={`url(#mobWire-${idx})`}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M 7 6.8 C 12 3.2, 19 3.2, 24 6.8"
            stroke="#FFFFFF"
            strokeWidth="0.65"
            strokeLinecap="round"
            opacity="0.9"
          />
        </svg>
      ))}
    </div>
  );
}

function MobileSinglePageBook({
  pages,
  soundEnabled,
  setSoundEnabled,
  onZoom,
}: {
  pages: BookPageItem[];
  soundEnabled: boolean;
  setSoundEnabled: React.Dispatch<React.SetStateAction<boolean>>;
  onZoom: (page: BookPageItem) => void;
}) {
  const [pageIdx, setPageIdx] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [autoPlay, setAutoPlay] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const totalPages = pages.length;
  const safeIdx = Math.min(pageIdx, Math.max(0, totalPages - 1));
  const currentPage = pages[safeIdx];

  const goToPage = useCallback(
    (nextIdx: number) => {
      if (nextIdx < 0 || nextIdx >= totalPages || nextIdx === pageIdx) return;
      setDirection(nextIdx > pageIdx ? 1 : -1);
      if (soundEnabled) playPaperFlipSound();
      setPageIdx(nextIdx);
    },
    [pageIdx, totalPages, soundEnabled]
  );

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setPageIdx((prev) => {
        if (prev < totalPages - 1) {
          setDirection(1);
          if (soundEnabled) playPaperFlipSound();
          return prev + 1;
        }
        setAutoPlay(false);
        return prev;
      });
    }, 4000);
    return () => clearInterval(timer);
  }, [autoPlay, totalPages, soundEnabled]);

  return (
    <div className="w-full space-y-4">
      {/* Compact Mobile Top Bar */}
      <div className="flex items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2 text-[11px] font-sans uppercase tracking-[0.16em] text-[#DCA54C] min-w-0">
          <BookOpen className="w-3.5 h-3.5 shrink-0" />
          <span className="font-semibold truncate">
            {String(currentPage.number).padStart(2, "0")} / {totalPages} • {currentPage.label}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setAutoPlay((v) => !v)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-[11px] font-sans transition-colors cursor-pointer ${
              autoPlay
                ? "bg-[#DCA54C] border-[#DCA54C] text-[#0B0B0A] font-semibold"
                : "bg-white/5 border-white/15 text-white/80"
            }`}
          >
            {autoPlay ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            <span>{autoPlay ? "Pause" : "Auto"}</span>
          </button>
          <button
            type="button"
            onClick={() => setSoundEnabled((v) => !v)}
            aria-label={soundEnabled ? "Mute flip sound" : "Unmute flip sound"}
            className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white/5 border border-white/15 text-white/80 cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-[#DCA54C]" /> : <VolumeX className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Single-Page 3D Flip Book Container */}
      <div
        className="relative w-full"
        style={{ perspective: "1400px" }}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchStartX.current;
          touchStartX.current = null;
          if (dx < -40) goToPage(pageIdx + 1);
          else if (dx > 40) goToPage(pageIdx - 1);
        }}
      >
        <div className="relative w-full aspect-[16/9] rounded-xl p-1.5 bg-gradient-to-br from-[#23272D] via-[#13171B] to-[#080A0C] border border-[#DCA54C]/35 shadow-[0_18px_40px_rgba(0,0,0,0.75)] overflow-hidden">
          <MobileSpiralBinding />

          <div className="relative w-full h-full pl-4 rounded-lg overflow-hidden bg-[#0D1418]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={currentPage.number}
                initial={{
                  rotateY: direction > 0 ? 55 : -55,
                  opacity: 0,
                  scale: 0.97,
                }}
                animate={{
                  rotateY: 0,
                  opacity: 1,
                  scale: 1,
                }}
                exit={{
                  rotateY: direction > 0 ? -65 : 65,
                  opacity: 0,
                  scale: 0.97,
                }}
                transition={{
                  duration: 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformOrigin: "0% 50%" }}
                className="relative w-full h-full bg-[#0D1418]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={currentPage.src}
                  alt={`Fork Theory Page ${currentPage.number} — ${currentPage.label}`}
                  className="w-full h-full object-contain bg-[#0D1418] select-none"
                  draggable={false}
                />

                {/* Tap left/right halves to flip */}
                <button
                  type="button"
                  onClick={() => goToPage(pageIdx - 1)}
                  disabled={pageIdx === 0}
                  aria-label="Previous page"
                  className="absolute inset-y-0 left-0 w-1/3 z-10 cursor-pointer disabled:cursor-default focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => goToPage(pageIdx + 1)}
                  disabled={pageIdx === totalPages - 1}
                  aria-label="Next page"
                  className="absolute inset-y-0 right-0 w-2/3 z-10 cursor-pointer disabled:cursor-default focus:outline-none"
                />

                {/* Page number & Zoom badge */}
                <div className="absolute bottom-2 right-2 z-20 flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded bg-black/75 border border-gold/30 text-[10px] font-sans font-semibold text-[#DCA54C]">
                    {String(currentPage.number).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onZoom(currentPage);
                    }}
                    aria-label="Zoom page"
                    className="p-1.5 rounded-full bg-black/75 border border-gold/40 text-[#DCA54C] cursor-pointer"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1 rounded-full bg-white/10 overflow-hidden">
        <div
          className="h-full bg-[#DCA54C] rounded-full transition-all duration-300"
          style={{ width: `${((pageIdx + 1) / totalPages) * 100}%` }}
        />
      </div>

      {/* Prev / Next Buttons */}
      <div className="grid grid-cols-2 gap-3 w-full">
        <button
          type="button"
          onClick={() => goToPage(pageIdx - 1)}
          disabled={pageIdx === 0}
          className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full border border-[#DCA54C]/50 bg-[#141413] text-white font-sans text-xs font-bold uppercase tracking-[0.16em] disabled:opacity-30 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Prev Page</span>
        </button>

        <button
          type="button"
          onClick={() => goToPage(pageIdx + 1)}
          disabled={pageIdx === totalPages - 1}
          className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-[#DCA54C] text-[#0B0B0A] font-sans text-xs font-bold uppercase tracking-[0.16em] shadow-[0_6px_20px_rgba(220,165,76,0.28)] disabled:opacity-30 cursor-pointer"
        >
          <span>Next Page</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Quick Page Jump Strip */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
        {pages.map((p, idx) => {
          const isActive = idx === safeIdx;
          return (
            <button
              key={p.number}
              type="button"
              onClick={() => goToPage(idx)}
              className={`min-w-[32px] px-2 py-1 rounded-full text-[11px] font-sans font-semibold transition-all cursor-pointer ${
                isActive
                  ? "bg-[#DCA54C] text-[#0B0B0A] shadow-sm shadow-gold/30"
                  : "bg-white/5 text-white/65 border border-white/10"
              }`}
            >
              {String(p.number).padStart(2, "0")}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function ForkTheoryBook({
  pages: incomingPages,
}: {
  pages?: BookPageItem[];
}) {
  const activePages =
    incomingPages && incomingPages.length > 0 ? incomingPages : PAGES;
  const spreads = buildSpreads(activePages);
  const [spreadIndex, setSpreadIndex] = useState(0);
  const [flip, setFlip] = useState<FlipAnim>(null);
  const [hoverCorner, setHoverCorner] = useState<"right" | "left" | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [autoPlay, setAutoPlay] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [desktopViewMode, setDesktopViewMode] = useState<"spread" | "single">("spread");
  const [zoomedPage, setZoomedPage] = useState<BookPageItem | null>(null);
  const [zoomLarge, setZoomLarge] = useState(false);
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!zoomedPage) {
      setZoomLarge(false);
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onZoomKey = (e: KeyboardEvent) => {
      const idx = activePages.findIndex((p) => p.number === zoomedPage.number);
      if (e.key === "Escape") setZoomedPage(null);
      if (e.key === "ArrowRight" && idx < activePages.length - 1) setZoomedPage(activePages[idx + 1]);
      if (e.key === "ArrowLeft" && idx > 0) setZoomedPage(activePages[idx - 1]);
    };
    window.addEventListener("keydown", onZoomKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onZoomKey);
    };
  }, [zoomedPage]);

  const totalSpreads = spreads.length;

  // Preload all 15 HD pages immediately
  useEffect(() => {
    activePages.forEach((p) => {
      const img = new window.Image();
      img.src = p.src;
    });
  }, []);

  const flipToSpread = useCallback(
    (target: number) => {
      if (flip) return;
      if (target < 0 || target >= totalSpreads || target === spreadIndex) return;

      if (soundEnabled) {
        playPaperFlipSound();
      }

      const direction = target > spreadIndex ? "next" : "prev";
      setHoverCorner(null);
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
    [flip, spreadIndex, totalSpreads, soundEnabled]
  );

  const handleNext = useCallback(() => {
    flipToSpread(spreadIndex + 1);
  }, [spreadIndex, flipToSpread]);

  const handlePrev = useCallback(() => {
    flipToSpread(spreadIndex - 1);
  }, [spreadIndex, flipToSpread]);

  // Auto-Flip Presentation Mode
  useEffect(() => {
    if (!autoPlay || zoomedPage) return;
    const timer = setInterval(() => {
      if (spreadIndex < totalSpreads - 1) {
        flipToSpread(spreadIndex + 1);
      } else {
        setAutoPlay(false);
      }
    }, 4500);
    return () => clearInterval(timer);
  }, [autoPlay, spreadIndex, totalSpreads, flipToSpread, zoomedPage]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (zoomedPage) {
        if (e.key === "Escape") setZoomedPage(null);
        return;
      }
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
  }, [handleNext, handlePrev, zoomedPage]);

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
  const activeSpread = spreads[activeSpreadIdx];
  const isClosedCover = spreadIndex === 0 && !flip;

  // Static left & right pages resting underneath the flipping double-sided sheet
  const leftStaticPage = flip
    ? flip.direction === "next"
      ? spreads[flip.fromSpread].left
      : spreads[flip.toSpread].left
    : spreads[spreadIndex].left;

  const rightStaticPage = flip
    ? flip.direction === "next"
      ? spreads[flip.toSpread].right
      : spreads[flip.fromSpread].right
    : spreads[spreadIndex].right;

  const sheetFrontPage = flip
    ? flip.direction === "next"
      ? spreads[flip.fromSpread].right
      : spreads[flip.toSpread].right
    : null;

  const sheetBackPage = flip
    ? flip.direction === "next"
      ? spreads[flip.toSpread].left
      : spreads[flip.fromSpread].left
    : null;

  const leftEdgeThickness = Math.min(8, activeSpreadIdx);
  const rightEdgeThickness = Math.min(8, totalSpreads - 1 - activeSpreadIdx);

  return (
    <div
      ref={containerRef}
      className={`w-full flex flex-col items-center justify-center ${
        isFullscreen
          ? "min-h-screen bg-[#06090C] p-4 sm:p-6"
          : "space-y-6"
      }`}
    >
      {/* Mobile Single-Page 3D Flip Book (< 768px) */}
      <div className="w-full md:hidden">
        <MobileSinglePageBook
            pages={activePages}
          soundEnabled={soundEnabled}
          setSoundEnabled={setSoundEnabled}
          onZoom={setZoomedPage}
        />
      </div>

      {/* Desktop / Tablet View (>= 768px): Supports 2-Page Spiral Book OR Large Single-Page Reader */}
      <div className="hidden md:flex w-full flex-col items-center justify-center space-y-5">
      {/* Luxury Top Toolbar */}
      <div className="w-full max-w-[1680px] flex flex-wrap items-center justify-between gap-3 px-1">
        <div className="flex items-center gap-2.5 text-xs font-sans uppercase tracking-[0.2em] text-[#DCA54C]">
          <BookOpen className="w-4 h-4" />
          <span className="font-semibold">
            {desktopViewMode === "single" ? "Single-Page Reader Mode" : activeSpread.title}
          </span>
          {desktopViewMode === "spread" && (
            <>
              <span className="text-white/30">|</span>
              <span className="text-white/70">
                Spread {activeSpreadIdx + 1} of {totalSpreads}
              </span>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setDesktopViewMode((m) => (m === "spread" ? "single" : "spread"))
            }
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-sans font-semibold transition-colors cursor-pointer ${
              desktopViewMode === "single"
                ? "bg-[#DCA54C] border-[#DCA54C] text-[#0B0B0A]"
                : "bg-[#DCA54C]/15 hover:bg-[#DCA54C] border-[#DCA54C]/60 text-[#DCA54C] hover:text-[#0B0B0A]"
            }`}
          >
            {desktopViewMode === "single" ? (
              <>
                <BookOpen className="w-3.5 h-3.5" />
                <span>2-Page Book</span>
              </>
            ) : (
              <>
                <FileText className="w-3.5 h-3.5" />
                <span>Single Page (Large Text)</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => setAutoPlay((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-sans transition-colors cursor-pointer ${
              autoPlay
                ? "bg-[#DCA54C] border-[#DCA54C] text-[#0B0B0A] font-semibold"
                : "bg-white/5 hover:bg-white/10 border-white/15 text-white/80 hover:text-gold"
            }`}
          >
            {autoPlay ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>Pause Tour</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                <span>Auto Flip</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setSoundEnabled((s) => !s)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-sans text-white/80 hover:text-gold transition-colors cursor-pointer"
            aria-label="Toggle page flip sound"
          >
            {soundEnabled ? (
              <Volume2 className="w-3.5 h-3.5 text-[#DCA54C]" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-white/45" />
            )}
            <span className="hidden sm:inline">
              {soundEnabled ? "Sound On" : "Muted"}
            </span>
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-sans text-white/80 hover:text-gold transition-colors cursor-pointer"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="w-3.5 h-3.5" />
                <span>Exit</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Fullscreen</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Large Single-Page Reader Mode on Desktop */}
      {desktopViewMode === "single" ? (
        <div className="w-full max-w-[1160px] mx-auto">
          <MobileSinglePageBook
            pages={activePages}
            soundEnabled={soundEnabled}
            setSoundEnabled={setSoundEnabled}
            onZoom={setZoomedPage}
          />
        </div>
      ) : (
      <>
      {/* Book Presentation Table & 3D Perspective Stage */}
      <div
        className="relative w-full max-w-[1680px] select-none flex flex-col items-center justify-center py-2 sm:py-4"
        style={{ perspective: "2800px" }}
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
        {/* Warm Ambient Table Spotlight Underneath Book */}
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[85%] h-14 bg-black/85 blur-2xl rounded-full pointer-events-none" />

        {isClosedCover ? (
          /* STATE A: CLOSED HARDCOVER FRONT COVER (Centered Like a Real Menu Book on a Table) */
          <motion.div
            key="closed-cover"
            initial={{ opacity: 0.85, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={handleNext}
            className="group relative w-full max-w-[820px] cursor-pointer rounded-r-[20px] rounded-l-[8px] p-2 sm:p-3 bg-gradient-to-br from-[#202930] via-[#10161B] to-[#080B0E] border border-[#DCA54C]/45 shadow-[0_40px_90px_rgba(0,0,0,0.9),0_0_60px_rgba(220,165,76,0.12)]"
          >
            {/* Embossed Gold Left Spine Binding + Realistic White Spiral Rings */}
            <div className="absolute left-0 top-0 bottom-0 w-5 sm:w-7 rounded-l-[8px] bg-gradient-to-r from-[#07090B] via-[#2B333B] to-[#12181E] border-r border-[#DCA54C]/35 z-20 pointer-events-none" />
            <SpiralBinding mode="cover" />

            {/* Stacked Paper-Block Thickness on Right Edge */}
            <div
              className="hidden sm:block absolute -right-2 top-3 bottom-3 w-2.5 rounded-r-md pointer-events-none z-10 shadow-md"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(to right, #DCA54C 0px, #1B2025 1.5px, #E9DFCC 3px)",
              }}
            />

            {/* Cover Image (Exact 16:9) */}
            <div className="relative w-full aspect-[16/9] rounded-r-[14px] rounded-l-[4px] overflow-hidden bg-[#0B1014] ml-2 sm:ml-3 w-[calc(100%-0.5rem)] sm:w-[calc(100%-0.75rem)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activePages[0].src}
                alt="Fork Theory Cover"
                className="w-full h-full object-cover group-hover:scale-[1.015] transition-transform duration-700 ease-out"
              />

              {/* Subtle Gold Shimmer Border */}
              <div className="absolute inset-3 border border-[#DCA54C]/25 rounded-lg pointer-events-none" />

              {/* Bottom-Right Interactive Open Book Prompt */}
              <div className="absolute bottom-5 right-5 z-20 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/75 backdrop-blur-md border border-[#DCA54C]/60 text-[#DCA54C] group-hover:bg-[#DCA54C] group-hover:text-[#0B0B0A] font-sans text-xs font-bold uppercase tracking-[0.2em] shadow-xl transition-all duration-300">
                <span>Open Book</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>
          </motion.div>
        ) : (
          /* STATE B: OPEN 2-SIDE HARDCOVER BOOK SPREAD (Left Sheet + Center Gold Spine + Right Sheet) */
          <div className="relative w-full rounded-[16px] sm:rounded-[22px] p-2 sm:p-3 bg-gradient-to-br from-[#1F272E] via-[#10161B] to-[#080B0E] border border-[#DCA54C]/40 shadow-[0_42px_100px_rgba(0,0,0,0.92),0_0_65px_rgba(220,165,76,0.1)]">
            {/* Inner Gold Foil Decorative Hardcover Trim */}
            <div className="absolute inset-1 rounded-[14px] sm:rounded-[19px] border border-[#DCA54C]/20 pointer-events-none z-20" />

            {/* Stacked Paper-Edge Thickness (Far Left) */}
            {leftEdgeThickness > 0 && (
              <div
                className="hidden sm:block absolute left-1 top-3.5 bottom-3.5 rounded-l-md pointer-events-none z-20"
                style={{
                  width: `${leftEdgeThickness * 2}px`,
                  backgroundImage:
                    "repeating-linear-gradient(to right, rgba(220,165,76,0.45) 0px, rgba(16,20,24,0.95) 1.5px, rgba(246,241,232,0.28) 2.5px)",
                }}
              />
            )}

            {/* Stacked Paper-Edge Thickness (Far Right) */}
            {rightEdgeThickness > 0 && (
              <div
                className="hidden sm:block absolute right-1 top-3.5 bottom-3.5 rounded-r-md pointer-events-none z-20"
                style={{
                  width: `${rightEdgeThickness * 2}px`,
                  backgroundImage:
                    "repeating-linear-gradient(to right, rgba(220,165,76,0.45) 0px, rgba(16,20,24,0.95) 1.5px, rgba(246,241,232,0.28) 2.5px)",
                }}
              />
            )}

            {/* Exact 32:9 Two-Page Spread Stage (Two Full 16:9 Pages Side by Side — Zero Cropping!) */}
            <div
              className="relative w-full aspect-[32/9] rounded-[10px] sm:rounded-[14px] overflow-visible bg-[#0B1014]"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* LEFT PAGE (Static Base — Dedicated Right Spiral Margin So Logo/Text Are Never Covered) */}
              <div className="absolute inset-y-0 left-0 w-1/2 rounded-l-[10px] sm:rounded-l-[14px] overflow-hidden bg-[#0D1318] z-10 border-r border-black/80 pr-4 sm:pr-5">
                {leftStaticPage ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={leftStaticPage.src}
                      alt={`Fork Theory — Page ${leftStaticPage.number}`}
                      className="w-full h-full object-contain bg-[#0D1318]"
                    />
                    {/* Realistic Curved Page Inner Gutter Shadow */}
                    <div className="absolute inset-y-0 right-0 w-12 sm:w-20 bg-gradient-to-l from-black/75 via-black/25 to-transparent pointer-events-none" />
                    {/* Subtle Paper Edge Highlight */}
                    <div className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-white/10 to-transparent pointer-events-none" />
                    {/* Page Number + Zoom Button */}
                    <div className="absolute bottom-2.5 left-3 z-40 flex items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded bg-black/70 border border-white/10 text-[10px] font-sans text-[#DCA54C] tracking-widest">
                        {String(leftStaticPage.number).padStart(2, "0")}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setZoomedPage(leftStaticPage);
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/80 hover:bg-[#DCA54C] text-[#DCA54C] hover:text-[#0B0B0A] border border-[#DCA54C]/50 text-[10px] font-sans font-semibold uppercase tracking-wider transition-colors cursor-pointer shadow-lg"
                        aria-label={`Read page ${leftStaticPage.number} full screen`}
                        title="Read page full screen"
                      >
                        <ZoomIn className="w-3 h-3" />
                        <span>Read Page</span>
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#0B0F13] via-[#11171D] to-[#080B0E]" />
                )}
              </div>

              {/* RIGHT PAGE (Static Base — Dedicated Left Spiral Margin So Text/Art Are Never Covered) */}
              <motion.div
                animate={{
                  rotateY:
                    !flip && hoverCorner === "right" && activeSpreadIdx < totalSpreads - 1
                      ? -9
                      : 0,
                }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                style={{ transformOrigin: "left center" }}
                className="absolute inset-y-0 right-0 w-1/2 rounded-r-[10px] sm:rounded-r-[14px] overflow-hidden bg-[#0D1318] z-10 border-l border-black/80 pl-4 sm:pl-5"
              >
                {rightStaticPage && (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={rightStaticPage.src}
                      alt={`Fork Theory — Page ${rightStaticPage.number}`}
                      className="w-full h-full object-contain bg-[#0D1318]"
                    />
                    {/* Realistic Curved Page Inner Gutter Shadow */}
                    <div className="absolute inset-y-0 left-0 w-12 sm:w-20 bg-gradient-to-r from-black/75 via-black/25 to-transparent pointer-events-none" />
                    {/* Subtle Paper Edge Highlight */}
                    <div className="absolute inset-y-0 right-0 w-3 bg-gradient-to-l from-white/10 to-transparent pointer-events-none" />
                    {/* Page Number + Zoom Button */}
                    <div className="absolute bottom-2.5 right-3 z-40 flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setZoomedPage(rightStaticPage);
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/80 hover:bg-[#DCA54C] text-[#DCA54C] hover:text-[#0B0B0A] border border-[#DCA54C]/50 text-[10px] font-sans font-semibold uppercase tracking-wider transition-colors cursor-pointer shadow-lg"
                        aria-label={`Read page ${rightStaticPage.number} full screen`}
                        title="Read page full screen"
                      >
                        <ZoomIn className="w-3 h-3" />
                        <span>Read Page</span>
                      </button>
                      <span className="px-2 py-0.5 rounded bg-black/70 border border-white/10 text-[10px] font-sans text-[#DCA54C] tracking-widest">
                        {String(rightStaticPage.number).padStart(2, "0")}
                      </span>
                    </div>
                  </>
                )}
              </motion.div>

              {/* Center Book Spine Binding Valley & Realistic White Spiral Rings */}
              <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[5px] bg-gradient-to-r from-black/80 via-[#DCA54C]/45 to-black/80 z-20 pointer-events-none shadow-[0_0_24px_rgba(0,0,0,0.95)]" />
              <SpiralBinding mode="spread" />

              {/* REAL DOUBLE-SIDED 3D FLIPPING SHEET */}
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
                    ease: [0.45, 0.03, 0.22, 1],
                  }}
                  style={{
                    transformOrigin: "left center",
                    transformStyle: "preserve-3d",
                  }}
                  className="absolute inset-y-0 left-1/2 w-1/2 z-30 will-change-transform"
                >
                  {/* FRONT SIDE OF SHEET (0deg -> -90deg) */}
                  <div
                    style={{ backfaceVisibility: "hidden" }}
                    className="absolute inset-0 rounded-r-[10px] sm:rounded-r-[14px] overflow-hidden bg-[#0D1318] pl-4 sm:pl-5 shadow-[18px_0_45px_rgba(0,0,0,0.72)]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={sheetFrontPage.src}
                      alt={`Sheet Front — Page ${sheetFrontPage.number}`}
                      className="w-full h-full object-contain bg-[#0D1318]"
                    />
                    <div className="absolute inset-y-0 left-0 w-12 sm:w-16 bg-gradient-to-r from-black/70 to-transparent pointer-events-none" />
                    {/* Dynamic Bending Paper Specular Highlight */}
                    <motion.div
                      initial={{ opacity: flip.direction === "next" ? 0 : 0.55 }}
                      animate={{ opacity: flip.direction === "next" ? 0.55 : 0 }}
                      transition={{ duration: FLIP_MS / 1000 }}
                      className="absolute inset-0 bg-gradient-to-l from-black/50 via-white/15 to-black/40 pointer-events-none"
                    />
                  </div>

                  {/* BACK SIDE OF SHEET (-90deg -> -180deg) */}
                  <div
                    style={{
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                    }}
                    className="absolute inset-0 rounded-l-[10px] sm:rounded-l-[14px] overflow-hidden bg-[#0D1318] pr-4 sm:pr-5 shadow-[-18px_0_45px_rgba(0,0,0,0.72)]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={sheetBackPage.src}
                      alt={`Sheet Back — Page ${sheetBackPage.number}`}
                      className="w-full h-full object-contain bg-[#0D1318]"
                    />
                    <div className="absolute inset-y-0 right-0 w-12 sm:w-16 bg-gradient-to-l from-black/70 to-transparent pointer-events-none" />
                    {/* Dynamic Landing Sheen */}
                    <motion.div
                      initial={{ opacity: flip.direction === "next" ? 0.55 : 0 }}
                      animate={{ opacity: flip.direction === "next" ? 0 : 0.55 }}
                      transition={{ duration: FLIP_MS / 1000 }}
                      className="absolute inset-0 bg-gradient-to-r from-black/50 via-white/15 to-black/40 pointer-events-none"
                    />
                  </div>
                </motion.div>
              )}

              {/* Clickable Left Zone (Flip Back) */}
              {activeSpreadIdx > 0 && (
                <button
                  type="button"
                  onClick={handlePrev}
                  onMouseEnter={() => setHoverCorner("left")}
                  onMouseLeave={() => setHoverCorner(null)}
                  aria-label="Turn to previous sheet"
                  className="group absolute inset-y-0 left-0 w-[35%] z-30 flex items-center justify-start pl-3 sm:pl-5 opacity-0 hover:opacity-100 transition-opacity duration-300 cursor-pointer focus:outline-none"
                >
                  <span className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/80 border border-[#DCA54C]/65 text-[#DCA54C] flex items-center justify-center shadow-2xl">
                    <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                  </span>
                </button>
              )}

              {/* Clickable Right Zone (Flip Forward) */}
              {activeSpreadIdx < totalSpreads - 1 && (
                <button
                  type="button"
                  onClick={handleNext}
                  onMouseEnter={() => setHoverCorner("right")}
                  onMouseLeave={() => setHoverCorner(null)}
                  aria-label="Turn to next sheet"
                  className="group absolute inset-y-0 right-0 w-[35%] z-30 flex items-center justify-end pr-3 sm:pr-5 opacity-0 hover:opacity-100 transition-opacity duration-300 cursor-pointer focus:outline-none"
                >
                  <span className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/80 border border-[#DCA54C]/65 text-[#DCA54C] flex items-center justify-center shadow-2xl">
                    <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                  </span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Controls Bar */}
      <div className="w-full max-w-[1680px] flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={handlePrev}
          disabled={activeSpreadIdx === 0 || Boolean(flip)}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#DCA54C]/50 bg-[#141413] hover:bg-[#DCA54C] text-white hover:text-[#0B0B0A] font-sans text-xs font-bold uppercase tracking-[0.2em] transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>{activeSpreadIdx === 1 ? "Close Cover" : "Previous Sheet"}</span>
        </button>

        {/* Progress Bar + Hint */}
        <div className="hidden md:flex flex-col items-center gap-1.5 flex-1 max-w-md mx-4">
          <div className="w-full h-1 rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full bg-[#DCA54C] rounded-full transition-all duration-500"
              style={{
                width: `${((activeSpreadIdx + 1) / totalSpreads) * 100}%`,
              }}
            />
          </div>
          <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-ivory/45">
            Click Page Edges, Swipe, Use Arrow Keys, or Tap Zoom Icon
          </p>
        </div>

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

      {/* Chapter / Spread Quick-Jump Strip */}
      <div className="w-full max-w-[1680px] flex flex-wrap items-center justify-center gap-2 pt-1">
        {spreads.map((spread, idx) => {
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
      </>
      )}
      </div>

      {/* Full-HD Single-Page Reader Lightbox (Portaled to document.body so it covers full viewport cleanly) */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {zoomedPage && (() => {
              const currentZoomIdx = activePages.findIndex(
                (p) => p.number === zoomedPage.number
              );
              const hasPrevZoom = currentZoomIdx > 0;
              const hasNextZoom = currentZoomIdx < activePages.length - 1;

              return (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setZoomedPage(null)}
                  className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-md flex flex-col items-center justify-between p-3 sm:p-6 overflow-auto"
                >
                  {/* Top Reader Controls Bar */}
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="w-full max-w-6xl flex items-center justify-between gap-3 shrink-0 pb-3"
                  >
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-sans uppercase tracking-widest text-[#DCA54C]">
                      <BookOpen className="w-4 h-4 shrink-0" />
                      <span className="font-semibold">
                        Page {String(zoomedPage.number).padStart(2, "0")} / {activePages.length} — {zoomedPage.label}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setZoomLarge((z) => !z)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-[#DCA54C] text-white hover:text-[#0B0B0A] border border-white/15 text-xs font-sans font-semibold transition-colors cursor-pointer"
                      >
                        {zoomLarge ? (
                          <>
                            <ZoomOut className="w-3.5 h-3.5" />
                            <span>Fit Screen</span>
                          </>
                        ) : (
                          <>
                            <ZoomIn className="w-3.5 h-3.5" />
                            <span>Zoom 145%</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => setZoomedPage(null)}
                        className="p-2 rounded-full bg-white/10 hover:bg-[#DCA54C] text-white hover:text-[#0B0B0A] border border-white/15 transition-colors cursor-pointer"
                        aria-label="Close zoom view"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {/* Prev / Next Floating Arrows */}
                  {hasPrevZoom && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setZoomedPage(activePages[currentZoomIdx - 1]);
                      }}
                      className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 p-2.5 sm:p-3.5 rounded-full bg-black/80 hover:bg-[#DCA54C] text-white hover:text-[#0B0B0A] border border-[#DCA54C]/50 transition-colors z-[10000] cursor-pointer shadow-xl"
                      aria-label="Previous page"
                    >
                      <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                    </button>
                  )}

                  {hasNextZoom && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setZoomedPage(activePages[currentZoomIdx + 1]);
                      }}
                      className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 p-2.5 sm:p-3.5 rounded-full bg-black/80 hover:bg-[#DCA54C] text-white hover:text-[#0B0B0A] border border-[#DCA54C]/50 transition-colors z-[10000] cursor-pointer shadow-xl"
                      aria-label="Next page"
                    >
                      <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                    </button>
                  )}

                  {/* Centered HD Readable Page */}
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className={`flex-1 w-full flex items-center justify-center ${
                      zoomLarge ? "overflow-auto" : "overflow-hidden"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={zoomedPage.src}
                      alt={`Fork Theory — Page ${zoomedPage.number}`}
                      className={
                        zoomLarge
                          ? "w-[145%] max-w-none h-auto rounded-xl border border-[#DCA54C]/40 shadow-2xl"
                          : "max-h-[82vh] max-w-[92vw] w-auto h-auto object-contain rounded-xl border border-[#DCA54C]/40 shadow-2xl"
                      }
                    />
                  </div>

                  <p className="pt-3 text-[11px] font-sans uppercase tracking-widest text-white/45 shrink-0">
                    Use Left / Right arrows to read next page • Press ESC to close
                  </p>
                </motion.div>
              );
            })()}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
