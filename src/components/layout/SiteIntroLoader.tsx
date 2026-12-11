"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const INTRO_SEEN_KEY = "chefanand_intro_seen";

export default function SiteIntroLoader() {
  const [showIntro, setShowIntro] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(INTRO_SEEN_KEY)) {
        return;
      }
      window.sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    } catch {
      return;
    }

    setShowIntro(true);
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 520);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {showIntro && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="fixed inset-0 z-[100] bg-obsidian flex flex-col items-center justify-center overflow-hidden pointer-events-none"
        >
          <div className="relative flex items-center justify-center w-48 h-48 sm:w-64 sm:h-64">
            <div
              style={{ animationDuration: "2.4s" }}
              className="absolute inset-0 rounded-full border border-gold/40 border-t-gold border-r-transparent animate-spin will-change-transform"
            />
            <div className="relative w-32 h-32 sm:w-44 sm:h-44 filter drop-shadow-[0_0_20px_rgba(255,255,255,0.5)]">
              <Image
                src="/images/logo-bright.png"
                alt="Chef Anand Kumar Official Logo"
                fill
                sizes="180px"
                priority
                unoptimized
                className="object-contain brightness-125 contrast-125"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
