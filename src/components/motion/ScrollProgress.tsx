"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 32,
    restDelta: 0.001,
  });

  const [showButton, setShowButton] = useState(false);
  const showButtonRef = useRef(false);
  const percentTextRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    return scrollYProgress.on("change", (v) => {
      const pct = Math.round(v * 100);
      if (percentTextRef.current) {
        percentTextRef.current.textContent = `${pct}%`;
      }
      const nextShow = pct > 8;
      if (nextShow !== showButtonRef.current) {
        showButtonRef.current = nextShow;
        setShowButton(nextShow);
      }
    });
  }, [scrollYProgress]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Top 2.5px Luminous Gold Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-gold-dark via-gold-light to-gold origin-left z-[60] shadow-[0_0_10px_rgba(200,167,107,0.75)] will-change-transform pointer-events-none"
      />

      {/* Floating Bottom-Right Scroll Orb */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className={`fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-obsidian/90 border border-gold/40 hover:border-gold hover:scale-110 text-gold flex flex-col items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.55)] group transition-all duration-300 cursor-pointer ${
          showButton
            ? "opacity-100 scale-100 pointer-events-auto"
            : "opacity-0 scale-75 pointer-events-none"
        }`}
      >
        <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
        <span
          ref={percentTextRef}
          className="font-sans text-[8px] tracking-widest font-semibold mt-0.5"
        >
          0%
        </span>
      </button>
    </>
  );
}
