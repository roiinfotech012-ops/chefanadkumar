"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export interface LightboxSlideItem {
  id: string;
  src: string;
  title?: string;
}

interface ImageLightboxModalProps {
  items: LightboxSlideItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export default function ImageLightboxModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: ImageLightboxModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isOpen =
    activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const currentItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        onChangeIndex((activeIndex + 1) % items.length);
      }
      if (e.key === "ArrowLeft") {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {currentItem && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-10"
          onClick={onClose}
        >
          {/* Top bar: Counter + Close Button */}
          <div className="fixed top-4 sm:top-6 left-4 sm:left-8 right-4 sm:right-8 flex items-center justify-between pointer-events-none z-[10000]">
            <span className="pointer-events-auto px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 font-sans text-xs tracking-widest text-ivory/90">
              {activeIndex + 1} / {items.length}
            </span>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
              className="pointer-events-auto p-2.5 sm:p-3 rounded-full bg-white/10 hover:bg-gold hover:text-obsidian border border-white/15 text-ivory transition-colors focus:outline-none cursor-pointer"
              aria-label="Close lightbox"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>

          {/* Previous Button */}
          {items.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onChangeIndex((activeIndex - 1 + items.length) % items.length);
              }}
              className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 p-2.5 sm:p-3.5 rounded-full bg-white/10 hover:bg-gold hover:text-obsidian border border-white/15 text-ivory transition-colors z-[10000] cursor-pointer"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          )}

          {/* Next Button */}
          {items.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onChangeIndex((activeIndex + 1) % items.length);
              }}
              className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 p-2.5 sm:p-3.5 rounded-full bg-white/10 hover:bg-gold hover:text-obsidian border border-white/15 text-ivory transition-colors z-[10000] cursor-pointer"
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          )}

          {/* Centered Enlarged Image */}
          <motion.div
            key={currentItem.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.22 }}
            className="relative w-full max-w-5xl flex flex-col items-center justify-center px-10 sm:px-16"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={currentItem.src}
              alt={currentItem.title || "Chef Anand Kumar Culinary Creation"}
              className="max-h-[82vh] max-w-full w-auto h-auto object-contain rounded-2xl border border-gold/25 shadow-[0_25px_80px_rgba(0,0,0,0.85)]"
            />
            {currentItem.title && (
              <p className="mt-4 font-serif text-sm sm:text-base tracking-wider text-ivory/90 text-center">
                {currentItem.title}
              </p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
