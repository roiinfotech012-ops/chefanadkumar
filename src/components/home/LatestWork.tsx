"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "@/lib/use-in-view";
import {
  DEFAULT_HOMEPAGE_DATA,
  type LatestWorkSectionData,
} from "@/lib/homepage-types";
import ImageLightboxModal from "../ui/ImageLightboxModal";

interface LatestWorkProps {
  data?: LatestWorkSectionData;
}

export default function LatestWork({
  data = DEFAULT_HOMEPAGE_DATA.latestWork,
}: LatestWorkProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef);
  const items =
    data.items.length > 0 ? data.items : DEFAULT_HOMEPAGE_DATA.latestWork.items;
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isHovering, setIsHovering] = useState(false);
  const total = items.length;

  useEffect(() => {
    if (!inView || isHovering || lightboxIndex !== null) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 2000);
    return () => clearInterval(timer);
  }, [total, isHovering, lightboxIndex, inView]);

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const handleChangeLightboxIndex = useCallback((nextIdx: number) => {
    setLightboxIndex(nextIdx);
    setActiveIndex(nextIdx);
  }, []);

  const getSignedOffset = (index: number) => {
    let diff = (index - (activeIndex % total)) % total;
    if (diff < -Math.floor(total / 2)) diff += total;
    if (diff > Math.floor(total / 2)) diff -= total;
    return diff;
  };

  return (
    <section
      id="latest-work"
      className="relative w-full pt-8 sm:pt-12 pb-24 sm:pb-32 bg-white text-[#141414] overflow-hidden select-none"
    >
      <div className="max-w-[1480px] mx-auto px-4 sm:px-8 relative z-10">
        <div className="mb-12 sm:mb-16 flex flex-col items-center justify-center">
          <h2 className="text-center font-sans text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#141414] uppercase tracking-[0.22em]">
            {data.heading}
          </h2>
          <div className="h-[3px] w-24 sm:w-28 bg-[#DCA54C] mt-3 rounded-full" />
        </div>

        <div
          className="relative h-[400px] sm:h-[470px] lg:h-[500px] flex items-center justify-center"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          {items.map((item, idx) => {
            const offset = getSignedOffset(idx);
            const isCenter = offset === 0;
            const isVisible = Math.abs(offset) <= 2;

            let xPos = "0%";
            let scale = 1;
            let zIndex = 30;

            if (offset === -1) {
              xPos = "-62%";
              scale = 0.86;
              zIndex = 20;
            } else if (offset === 1) {
              xPos = "62%";
              scale = 0.86;
              zIndex = 20;
            } else if (offset <= -2) {
              xPos = "-114%";
              scale = 0.72;
              zIndex = 10;
            } else if (offset >= 2) {
              xPos = "114%";
              scale = 0.72;
              zIndex = 10;
            }

            return (
              <motion.div
                key={item.id}
                onClick={() => {
                  setActiveIndex(idx);
                  setLightboxIndex(idx);
                }}
                animate={{
                  x: xPos,
                  scale,
                  zIndex,
                  opacity: isVisible ? 1 : 0,
                }}
                transition={{
                  type: "spring",
                  stiffness: 180,
                  damping: 24,
                }}
                data-cursor="VIEW"
                className={`absolute w-[290px] sm:w-[390px] lg:w-[435px] h-[365px] sm:h-[435px] lg:h-[465px] rounded-[22px] overflow-hidden cursor-pointer bg-white transition-shadow duration-500 ${
                  isCenter
                    ? "shadow-[0_28px_65px_rgba(0,0,0,0.22)]"
                    : "shadow-[0_16px_40px_rgba(0,0,0,0.14)]"
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  loading={idx === 0 ? "eager" : "lazy"}
                  unoptimized
                  sizes="(max-width: 640px) 90vw, 530px"
                  className="object-cover brightness-100"
                />
              </motion.div>
            );
          })}
        </div>
      </div>

      <ImageLightboxModal
        items={items}
        activeIndex={lightboxIndex}
        onClose={handleCloseLightbox}
        onChangeIndex={handleChangeLightboxIndex}
      />
    </section>
  );
}
