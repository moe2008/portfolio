"use client";

import { useEffect, useState } from "react";
import { scrollState } from "./scrollState";

export default function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const tick = () => {
      setProgress((prev) => {
        const next = scrollState.progress;
        return Math.abs(next - prev) > 0.0005 ? next : prev;
      });
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return progress;
}
