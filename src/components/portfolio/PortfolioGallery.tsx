"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Filter } from "lucide-react";
import {
  DEFAULT_PORTFOLIO_DATA,
  type PortfolioImageItem,
} from "@/lib/portfolio-types";
import ImageLightboxModal from "../ui/ImageLightboxModal";

interface PortfolioGalleryProps {
  categories?: string[];
  items?: PortfolioImageItem[];
}

export default function PortfolioGallery({
  categories = ["All", ...DEFAULT_PORTFOLIO_DATA.categories],
  items = DEFAULT_PORTFOLIO_DATA.items,
}: PortfolioGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedItemIndex, setSelectedItemIndex] = useState<number | null>(
    null
  );

  const filteredItems = (
    activeCategory === "All"
      ? items
      : items.filter(
          (item) => item.category.toLowerCase() === activeCategory.toLowerCase()
        )
  ).filter(
    (item, idx, arr) => arr.findIndex((other) => other.src === item.src) === idx
  );

  const closeLightbox = useCallback(() => {
    setSelectedItemIndex(null);
  }, []);

  return (
    <div className="space-y-12">
      {/* Category Filter Navigation */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 py-4">
        <div className="items-center gap-2 text-gold mr-2 hidden sm:flex">
          <Filter className="w-3.5 h-3.5" />
          <span className="font-sans text-[11px] uppercase tracking-mega">
            Categories:
          </span>
        </div>
        {categories.map((cat) => {
          const isActive = activeCategory.toLowerCase() === cat.toLowerCase();
          return (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setSelectedItemIndex(null);
              }}
              className={`px-5 sm:px-6 py-2.5 rounded-full font-sans text-xs uppercase tracking-widest transition-all duration-300 cursor-pointer ${
                isActive
                  ? "bg-gold text-obsidian font-semibold shadow-md shadow-gold/20"
                  : "bg-white/5 text-ivory/70 hover:text-ivory hover:bg-white/10"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Large Borderless Gallery Grid (2x2 card style on mobile, 3-col on desktop) */}
      <motion.div
        layout
        className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6 lg:gap-8"
      >
        <AnimatePresence>
          {filteredItems.map((item, idx) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.4, delay: (idx % 6) * 0.04 }}
              key={item.id}
              className="relative aspect-square sm:aspect-auto sm:h-[430px] lg:h-[470px] rounded-[14px] sm:rounded-[22px] overflow-hidden group cursor-pointer shadow-2xl bg-obsidian-100"
              onClick={() => setSelectedItemIndex(idx)}
            >
              <Image
                src={item.src}
                alt={item.title || "Chef Anand Kumar Culinary Creation"}
                fill
                unoptimized
                loading={idx < 6 ? "eager" : "lazy"}
                sizes="(max-width: 1024px) 48vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <ImageLightboxModal
        items={filteredItems}
        activeIndex={selectedItemIndex}
        onClose={closeLightbox}
        onChangeIndex={setSelectedItemIndex}
      />
    </div>
  );
}
