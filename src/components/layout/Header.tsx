"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import SiteIntroLoader from "./SiteIntroLoader";

const EditorialMenu = dynamic(() => import("./EditorialMenu"), { ssr: false });

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuMounted, setMenuMounted] = useState(false);

  useEffect(() => {
    let lastScrolled = window.scrollY > 40;
    setScrolled(lastScrolled);
    const handleScroll = () => {
      const next = window.scrollY > 40;
      if (next !== lastScrolled) {
        lastScrolled = next;
        setScrolled(next);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    const idleTimer = setTimeout(() => setMenuMounted(true), 700);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(idleTimer);
    };
  }, []);

  return (
    <>
      <SiteIntroLoader />

      <header
        className={`fixed top-0 left-0 right-0 z-40 bg-transparent py-2 sm:py-3 pointer-events-none transition-opacity duration-300 ${
          menuOpen ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="w-full px-4 sm:px-7 lg:px-10 flex items-center justify-between">
          {/* Top-Left Corner: Floating Logo Only (No Navbar Bar) */}
          <Link
            href="/"
            className={`pointer-events-auto group relative flex items-center justify-center rounded-full transition-colors duration-200 focus:outline-none ${
              scrolled ? "bg-black/80 shadow-lg" : ""
            }`}
            aria-label="Chef Anand Kumar Home"
          >
            {/* Subtle Spinning Golden Halo Ring around Logo (pure CSS GPU spin) */}
            <div
              style={{ animationDuration: "14s" }}
              className="absolute inset-0 rounded-full border border-gold/30 border-t-gold/85 pointer-events-none animate-spin will-change-transform"
            />

            {/* Bright Logo Image (GPU-only transform on hover/scroll, zero load delay) */}
            <motion.div
              initial={false}
              whileHover={{ rotate: 360, scale: 1.08 }}
              transition={{
                duration: 0.9,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`relative transition-transform duration-300 p-1 w-20 h-20 sm:w-28 sm:h-28 lg:w-32 lg:h-32 will-change-transform ${
                scrolled ? "scale-75 origin-center" : "scale-100 origin-center"
              }`}
            >
              <Image
                src="/images/logo-bright.png"
                alt="Chef Anand Kumar Official Logo"
                fill
                sizes="140px"
                priority
                unoptimized
                className="object-contain brightness-125 contrast-125 filter drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]"
              />
            </motion.div>
          </Link>

          {/* Top-Right Corner: Floating 3-Line Menu Button Only (No Navbar Bar) */}
          <button
            onMouseEnter={() => setMenuMounted(true)}
            onClick={() => {
              setMenuMounted(true);
              setMenuOpen(true);
            }}
            data-cursor="MENU"
            className={`pointer-events-auto group flex items-center justify-center p-3 rounded-xl transition-colors duration-200 focus:outline-none cursor-pointer ${
              scrolled
                ? "bg-black/80 shadow-lg hover:bg-black/90"
                : "hover:bg-white/5"
            }`}
            aria-label="Open navigation menu"
          >
            <div className="flex flex-col items-end justify-center gap-2 w-8 sm:w-9">
              <span className="w-full h-[2.5px] bg-white group-hover:bg-gold rounded-full transition-all duration-300 shadow-[0_1px_6px_rgba(0,0,0,0.8)]" />
              <span className="w-full h-[2.5px] bg-white group-hover:bg-gold rounded-full transition-all duration-300 shadow-[0_1px_6px_rgba(0,0,0,0.8)]" />
              <span className="w-full h-[2.5px] bg-white group-hover:bg-gold rounded-full transition-all duration-300 shadow-[0_1px_6px_rgba(0,0,0,0.8)]" />
            </div>
          </button>
        </div>
      </header>

      {/* Full-Screen Animated Editorial Menu Overlay (loaded post-first-paint) */}
      {menuMounted && (
        <EditorialMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      )}
    </>
  );
}
