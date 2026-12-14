"use client";

import { useState } from "react";
import Link from "next/link";
import { copy, RANGES, t } from "./content";
import Logo from "./Logo";
import { useLang } from "./LanguageContext";
import useScrollProgress from "./useScrollProgress";

const LINKS = [
  { id: "process", href: "#process" },
  { id: "projects", href: "#projects" },
  { id: "skills", href: "#skills" },
  { id: "pricing", href: "#pricing" },
  { id: "contact", href: "#contact" },
];

function activeSection(progress) {
  if (progress >= RANGES.contact.start) return "contact";
  if (progress >= RANGES.pricing.start) return "pricing";
  if (progress >= RANGES.skills.start) return "skills";
  if (progress >= RANGES.projects.start) return "projects";
  if (progress >= RANGES.process.start) return "process";
  return "hero";
}

export default function ExperienceNav() {
  const { lang, toggleLang } = useLang();
  const progress = useScrollProgress();
  const current = activeSection(progress);
  const [open, setOpen] = useState(false);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40">
      <div className="pointer-events-auto mx-auto mt-4 flex max-w-6xl items-center justify-between rounded-2xl border border-white/10 bg-[#02040a]/55 px-4 py-3 backdrop-blur-xl md:px-6">
        <a href="#hero" className="flex items-center gap-2 text-emerald-300">
          <Logo />
          <span className="font-display text-sm tracking-[0.22em] text-white/90">modev</span>
        </a>

        <nav className="hidden items-center gap-6 text-sm text-white/60 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`transition hover:text-emerald-300 ${
                current === link.id ? "text-emerald-300" : ""
              }`}
            >
              {t(copy.nav[link.id], lang)}
            </a>
          ))}
          <Link href="/blog" className="transition hover:text-emerald-300">
            Blog
          </Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            onClick={toggleLang}
            className="rounded-lg border border-emerald-400/30 px-2.5 py-1 text-[11px] tracking-widest text-emerald-200"
          >
            {lang === "de" ? "EN" : "DE"}
          </button>
          <a
            href="#contact"
            className="rounded-lg bg-emerald-400/15 px-3 py-1.5 text-sm text-emerald-200 hover:bg-emerald-400/25"
          >
            {t(copy.nav.consult, lang)}
          </a>
        </div>

        <button
          className="md:hidden text-white/80"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          <span className="block h-0.5 w-6 bg-current mb-1.5" />
          <span className="block h-0.5 w-6 bg-current mb-1.5" />
          <span className="block h-0.5 w-6 bg-current" />
        </button>
      </div>

      {open ? (
        <div className="pointer-events-auto mx-4 mt-2 rounded-2xl border border-white/10 bg-[#02040a]/90 p-5 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-4 text-white/80">
            {LINKS.map((link) => (
              <a key={link.id} href={link.href} onClick={() => setOpen(false)}>
                {t(copy.nav[link.id], lang)}
              </a>
            ))}
            <Link href="/blog" onClick={() => setOpen(false)}>
              Blog
            </Link>
            <button onClick={toggleLang} className="text-left text-emerald-300">
              {lang === "de" ? "EN" : "DE"}
            </button>
          </div>
        </div>
      ) : null}

      <div className="pointer-events-none fixed left-4 top-1/2 hidden h-40 w-px -translate-y-1/2 bg-white/10 md:block">
        <div
          className="w-px bg-gradient-to-b from-emerald-300 to-cyan-300"
          style={{ height: `${Math.round(progress * 100)}%` }}
        />
      </div>
    </header>
  );
}
