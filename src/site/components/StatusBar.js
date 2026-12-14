"use client";

import { useEffect, useRef } from "react";
import { t } from "@/experience/content";
import { useLang } from "@/experience/LanguageContext";
import { SECTION_LIST, useActiveSection } from "../sections";

const LINE = 24;

export default function StatusBar({ page }) {
  const { lang } = useLang();
  const active = useActiveSection();
  const lineRef = useRef(null);
  const pctRef = useRef(null);
  const gutterRef = useRef(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (lineRef.current) lineRef.current.textContent = String(Math.floor(y / LINE) + 1);
      if (pctRef.current) pctRef.current.textContent = `${Math.round(max > 0 ? (y / max) * 100 : 0)}%`;
      const gutter = gutterRef.current;
      if (gutter) {
        const first = Math.floor(y / LINE);
        gutter.style.transform = `translate3d(0, ${-(y % LINE)}px, 0)`;
        const cells = gutter.children;
        for (let i = 0; i < cells.length; i++) cells[i].textContent = String(first + i + 1);
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const section = page ?? SECTION_LIST[active];

  return (
    <>
      <div className="m-gutter" aria-hidden="true">
        <div ref={gutterRef}>
          {Array.from({ length: 64 }, (_, i) => (
            <span key={i}>{i + 1}</span>
          ))}
        </div>
      </div>
      <footer className="m-status" aria-hidden="true">
        <span className="m-status-branch">⎇ main</span>
        <span className="m-status-file">{section.file}</span>
        <span className="m-status-label">{t(section.label, lang)}</span>
        <span className="m-status-spacer" />
        <span>
          Ln <b ref={lineRef}>1</b>, Col 1
        </span>
        <span ref={pctRef}>0%</span>
        <span className="m-status-hide">UTF-8</span>
        <span>{lang.toUpperCase()}</span>
        <span className="m-status-ok">● {lang === "de" ? "verfügbar" : "available"}</span>
      </footer>
    </>
  );
}
