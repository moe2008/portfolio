"use client";

import Link from "next/link";
import Logo from "@/experience/Logo";
import { copy, t } from "@/experience/content";
import { useLang } from "@/experience/LanguageContext";
import { SECTION_LIST, useActiveSection } from "../sections";

export default function SiteNav() {
  const { lang, toggleLang } = useLang();
  const active = useActiveSection();

  return (
    <header className="m-bar">
      <Link href="/" className="m-brand" aria-label="modev">
        <Logo className="m-brand-logo" />
        <span>modev</span>
      </Link>
      <nav className="m-tabs" aria-label="Hauptnavigation">
        {SECTION_LIST.map((section, i) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className={i === active ? "is-on" : ""}
            title={t(section.label, lang)}
          >
            <i className={`m-ext m-ext--${section.file.split(".").pop()}`} />
            {section.file}
          </a>
        ))}
      </nav>
      <div className="m-bar-actions">
        <button type="button" className="m-lang" onClick={toggleLang} aria-label="Sprache wechseln">
          <span className={lang === "de" ? "on" : ""}>DE</span>
          <span className={lang === "en" ? "on" : ""}>EN</span>
        </button>
        <a href="#contact" className="m-btn m-btn--sm m-btn--primary">
          {t(copy.nav.consult, lang)}
        </a>
      </div>
    </header>
  );
}
