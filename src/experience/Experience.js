"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import ExperienceNav from "./ExperienceNav";
import { LanguageProvider } from "./LanguageContext";
import Overlay from "./Overlay";
import { bindScroll } from "./scrollState";

const CanvasRoot = dynamic(() => import("./CanvasRoot"), {
  ssr: false,
});

function BootScreen() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#02040a]">
      <div className="text-center">
        <p className="font-display text-3xl tracking-[0.28em] text-emerald-300">modev</p>
        <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.28em] text-white/40">
          Moritz · Software Engineer
        </p>
        <div className="mx-auto mt-6 h-px w-40 overflow-hidden bg-white/10">
          <div className="h-full w-1/2 animate-pulse bg-emerald-300" />
        </div>
      </div>
    </div>
  );
}

function ExperienceInner() {
  const [ready, setReady] = useState(false);

  useEffect(() => bindScroll(), []);

  useEffect(() => {
    const id = setTimeout(() => setReady(true), 2400);
    return () => clearTimeout(id);
  }, []);

  return (
    <div className="experience">
      {!ready ? <BootScreen /> : null}
      <CanvasRoot onReady={() => setReady(true)} />
      <div className="vignette" />
      <ExperienceNav />
      <Overlay />
    </div>
  );
}

export default function Experience() {
  return (
    <LanguageProvider>
      <ExperienceInner />
    </LanguageProvider>
  );
}
