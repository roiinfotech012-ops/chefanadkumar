"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  DEFAULT_HOMEPAGE_DATA,
  type WorksMarqueeSectionData,
} from "@/lib/homepage-types";

interface ColumnCardConfig {
  imgIndex: number;
  heightClass: string;
}

const COLUMNS_CONFIG: {
  id: string;
  direction: "up" | "down";
  duration: string;
  cards: ColumnCardConfig[];
}[] = [
  {
    id: "col-1",
    direction: "up",
    duration: "44s",
    cards: [
      { imgIndex: 0, heightClass: "h-[380px] sm:h-[440px] lg:h-[480px]" },
      { imgIndex: 4, heightClass: "h-[400px] sm:h-[460px] lg:h-[510px]" },
      { imgIndex: 8, heightClass: "h-[380px] sm:h-[440px] lg:h-[480px]" },
      { imgIndex: 12, heightClass: "h-[400px] sm:h-[460px] lg:h-[510px]" },
    ],
  },
  {
    id: "col-2",
    direction: "down",
    duration: "48s",
    cards: [
      { imgIndex: 1, heightClass: "h-[420px] sm:h-[480px] lg:h-[530px]" },
      { imgIndex: 5, heightClass: "h-[380px] sm:h-[440px] lg:h-[480px]" },
      { imgIndex: 9, heightClass: "h-[420px] sm:h-[480px] lg:h-[530px]" },
      { imgIndex: 13, heightClass: "h-[380px] sm:h-[440px] lg:h-[480px]" },
    ],
  },
  {
    id: "col-3",
    direction: "up",
    duration: "46s",
    cards: [
      { imgIndex: 2, heightClass: "h-[420px] sm:h-[480px] lg:h-[530px]" },
      { imgIndex: 6, heightClass: "h-[380px] sm:h-[440px] lg:h-[480px]" },
      { imgIndex: 10, heightClass: "h-[420px] sm:h-[480px] lg:h-[530px]" },
      { imgIndex: 14, heightClass: "h-[380px] sm:h-[440px] lg:h-[480px]" },
    ],
  },
  {
    id: "col-4",
    direction: "down",
    duration: "45s",
    cards: [
      { imgIndex: 3, heightClass: "h-[400px] sm:h-[460px] lg:h-[510px]" },
      { imgIndex: 7, heightClass: "h-[370px] sm:h-[430px] lg:h-[470px]" },
      { imgIndex: 11, heightClass: "h-[400px] sm:h-[460px] lg:h-[510px]" },
      { imgIndex: 15, heightClass: "h-[370px] sm:h-[430px] lg:h-[470px]" },
    ],
  },
];

interface WorksMarqueeProps {
  data?: WorksMarqueeSectionData;
}

export default function WorksMarquee({
  data = DEFAULT_HOMEPAGE_DATA.worksMarquee,
}: WorksMarqueeProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "250px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const images =
    data.images.length > 0
      ? data.images
      : DEFAULT_HOMEPAGE_DATA.worksMarquee.images;
  const getImg = (idx: number) => images[idx % images.length];

  return (
    <section
      ref={sectionRef}
      style={{ contain: "layout paint" }}
      className="relative w-full bg-white pt-12 sm:pt-16 pb-16 sm:pb-20 overflow-hidden select-none"
      aria-label="Works Gallery Showcase"
    >
      <div className="absolute inset-0 pointer-events-none z-0 flex flex-col">
        <div className="h-[64%] w-full bg-white" />
        <div className="h-[36%] w-full bg-[#F2F2F2]" />
      </div>

      <div className="relative z-10 w-full max-w-[1740px] mx-auto px-3 sm:px-5 lg:px-7">
        <div className="mb-10 sm:mb-14 flex flex-col items-center justify-center">
          <h2 className="text-center font-sans text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#141414] uppercase tracking-[0.22em]">
            {data.heading}
          </h2>
          <div className="h-[3px] w-24 sm:w-28 bg-[#DCA54C] mt-3 rounded-full" />
        </div>

        <div className="relative w-full h-[720px] sm:h-[840px] lg:h-[940px] overflow-hidden rounded-[22px]">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-7 h-full w-full">
            {COLUMNS_CONFIG.map((col) => (
              <div
                key={col.id}
                className="relative w-full h-full overflow-hidden"
              >
                <div
                  style={{
                    animationDuration: col.duration,
                    animationPlayState: inView ? "running" : "paused",
                  }}
                  className={`flex flex-col w-full ${
                    col.direction === "up"
                      ? "animate-works-col-up"
                      : "animate-works-col-down"
                  } hover:[animation-play-state:paused]`}
                >
                  {[0, 1].map((setIdx) => (
                    <div
                      key={`${col.id}-set-${setIdx}`}
                      className="flex flex-col gap-5 sm:gap-6 lg:gap-7 pb-5 sm:pb-6 lg:pb-7 w-full shrink-0"
                    >
                      {col.cards.map((card, cardIdx) => {
                        const item = getImg(card.imgIndex);
                        return (
                          <div
                            key={`${col.id}-${setIdx}-${cardIdx}`}
                            className={`relative w-full ${card.heightClass} rounded-[20px] sm:rounded-[24px] overflow-hidden shadow-[0_14px_34px_rgba(0,0,0,0.12)] bg-neutral-100 group shrink-0`}
                          >
                            <Image
                              src={item.src}
                              alt={item.alt}
                              fill
                              unoptimized
                              loading="lazy"
                              decoding="async"
                              sizes="(max-width: 1024px) 50vw, 25vw"
                              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes worksColumnSlideUp {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(0, -50%, 0);
          }
        }
        @keyframes worksColumnSlideDown {
          0% {
            transform: translate3d(0, -50%, 0);
          }
          100% {
            transform: translate3d(0, 0, 0);
          }
        }
        .animate-works-col-up {
          animation: worksColumnSlideUp 45s linear infinite;
          will-change: transform;
        }
        .animate-works-col-down {
          animation: worksColumnSlideDown 47s linear infinite;
          will-change: transform;
        }
      `}</style>
    </section>
  );
}
