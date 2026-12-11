"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Tracks whether a DOM section is near/inside the viewport and the page is visible,
 * allowing carousels and animations to pause automatically when off-screen.
 */
export function useInView(
  ref: RefObject<Element | null>,
  rootMargin = "150px 0px"
): boolean {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    let isIntersecting = false;
    const sync = () => {
      const visible = typeof document === "undefined" ? true : !document.hidden;
      setInView(isIntersecting && visible);
    };

    const obs = new IntersectionObserver(
      ([entry]) => {
        isIntersecting = entry.isIntersecting;
        sync();
      },
      { rootMargin }
    );
    obs.observe(el);

    const handleVisibility = () => sync();
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      obs.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [ref, rootMargin]);

  return inView;
}
