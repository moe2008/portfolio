"use client";

import { useEffect, useState } from "react";
import { copy } from "@/experience/content";

export const SECTION_LIST = [
  { id: "start", file: "index.tsx", label: { de: "Intro", en: "Intro" } },
  { id: "process", file: "pipeline.yml", label: copy.nav.process },
  { id: "projects", file: "projects.json", label: copy.nav.projects },
  { id: "skills", file: "stack.ts", label: copy.nav.skills },
  { id: "agile", file: "agile-developer.md", label: copy.nav.agile },
  { id: "pricing", file: "pricing.ts", label: copy.nav.pricing },
  { id: "contact", file: "contact.sh", label: copy.nav.contact },
];

export function useActiveSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const mid = window.innerHeight * 0.5;
      let current = 0;
      SECTION_LIST.forEach((section, i) => {
        const el = document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top <= mid) current = i;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return active;
}
