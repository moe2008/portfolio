"use client";

import { useEffect, useState } from "react";

export function usePinnedProgress(ref) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const measure = () => {
      const el = ref.current;
      if (!el) return;
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) {
        setProgress(0);
        return;
      }
      const top = el.getBoundingClientRect().top;
      const scrolled = Math.min(Math.max(-top, 0), scrollable);
      setProgress(scrolled / scrollable);
    };

    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [ref]);

  return progress;
}
