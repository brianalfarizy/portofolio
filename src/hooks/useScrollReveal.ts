"use client";

import { useEffect, useRef } from "react";

export function useScrollReveal(options?: { delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            el.classList.add("reveal-visible");
          }, options?.delay ?? 0);
        } else {
          el.classList.remove("reveal-visible");
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [options?.delay]);

  return ref;
}
