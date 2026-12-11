"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export default function SiteIntroLoader() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 750);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {showIntro && (
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-obsidian flex flex-col items-center justify-center overflow-hidden pointer-events-none"
        >
          {/* Ambient Golden Glow (GPU radial gradient, zero heavy blur stall) */}
          <div className="absolute w-96 h-96 bg-[radial-gradient(circle,rgba(200,167,107,0.18)_0%,transparent_70%)] rounded-full pointer-events-none" />

          {/* Concentric Spinning Golden Orbit Rings */}
          <div className="relative flex items-center justify-center w-56 h-56 sm:w-72 sm:h-72">
            <div
              style={{ animationDuration: "2.4s" }}
              className="absolute inset-0 rounded-full border border-gold/45 border-t-gold border-r-transparent animate-spin will-change-transform"
            />
            <div
              style={{ animationDuration: "3.4s", animationDirection: "reverse" }}
              className="absolute inset-4 rounded-full border border-white/15 border-b-white/75 border-l-transparent animate-spin will-change-transform"
            />
            <div
              style={{ animationDuration: "5s" }}
              className="absolute inset-8 rounded-full border border-dashed border-gold/25 animate-spin will-change-transform"
            />

            {/* Bright Logo with GPU Entrance */}
            <motion.div
              initial={{ rotate: -140, scale: 0.7, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-36 h-36 sm:w-48 sm:h-48 filter drop-shadow-[0_0_24px_rgba(255,255,255,0.6)] will-change-transform"
            >
              <Image
                src="/images/logo-bright.png"
                alt="Chef Anand Kumar Official Logo"
                fill
                sizes="200px"
                priority
                unoptimized
                className="object-contain brightness-125 contrast-125"
              />
            </motion.div>
          </div>

          {/* Editorial Curtain Progress Bar */}
          <div className="mt-8 w-56 sm:w-64 space-y-2.5 text-center relative z-10">
            <div className="h-[1.5px] w-full bg-white/10 overflow-hidden rounded-full">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full origin-left bg-gradient-to-r from-gold-dark via-gold-light to-white shadow-[0_0_10px_#C8A76B] will-change-transform"
              />
            </div>
            <div className="flex items-center justify-center font-sans text-[10px] tracking-[0.32em] uppercase text-gold/90">
              <span>Culinary Excellence</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
