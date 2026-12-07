"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [cursorLabel, setCursorLabel] = useState("");

  const isVisibleRef = useRef(false);
  const isHoveredRef = useRef(false);
  const cursorLabelRef = useRef("");
  const lastTargetRef = useRef<EventTarget | null>(null);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 360, mass: 0.35 };
  const ringX = useSpring(mouseX, springConfig);
  const ringY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      if (!isVisibleRef.current) {
        isVisibleRef.current = true;
        setIsVisible(true);
      }

      if (e.target === lastTargetRef.current) return;
      lastTargetRef.current = e.target;

      const target = e.target as HTMLElement | null;
      if (!target || typeof target.closest !== "function") return;

      const interactive = target.closest(
        "a, button, [role='button'], input, textarea, select, [data-cursor]"
      ) as HTMLElement | null;

      const nextHovered = Boolean(interactive);
      const nextLabel = interactive?.getAttribute("data-cursor") || "";

      if (nextHovered !== isHoveredRef.current) {
        isHoveredRef.current = nextHovered;
        setIsHovered(nextHovered);
      }
      if (nextLabel !== cursorLabelRef.current) {
        cursorLabelRef.current = nextLabel;
        setCursorLabel(nextLabel);
      }
    };

    const handleMouseLeave = () => {
      if (isVisibleRef.current) {
        isVisibleRef.current = false;
        setIsVisible(false);
      }
    };

    const handleMouseEnter = () => {
      if (!isVisibleRef.current) {
        isVisibleRef.current = true;
        setIsVisible(true);
      }
    };

    window.addEventListener("mousemove", moveCursor, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [mouseX, mouseY]);

  if (!isVisible) return null;

  const ringScale = cursorLabel ? 2.45 : isHovered ? 1.58 : 1;

  return (
    <div className="hidden lg:block pointer-events-none fixed inset-0 z-[90] overflow-hidden">
      {/* Outer Spring Ring (GPU-only transform scaling, no backdrop-blur) */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: ringScale,
          backgroundColor: cursorLabel
            ? "rgba(200, 167, 107, 0.92)"
            : isHovered
            ? "rgba(200, 167, 107, 0.14)"
            : "rgba(200, 167, 107, 0)",
          borderColor: isHovered
            ? "rgba(223, 191, 136, 0.9)"
            : "rgba(200, 167, 107, 0.45)",
        }}
        transition={{ type: "spring", stiffness: 320, damping: 26 }}
        className="fixed top-0 left-0 w-[34px] h-[34px] rounded-full border flex items-center justify-center will-change-transform"
      >
        {cursorLabel && (
          <span
            style={{ transform: `scale(${1 / ringScale})` }}
            className="font-sans text-[9px] font-bold uppercase tracking-[0.2em] text-obsidian whitespace-nowrap"
          >
            {cursorLabel}
          </span>
        )}
      </motion.div>

      {/* Inner Precision Gold Dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: cursorLabel ? 0 : isHovered ? 0.5 : 1,
        }}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-gold shadow-[0_0_8px_#C8A76B] will-change-transform"
      />
    </div>
  );
}
