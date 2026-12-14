"use client";

import Link from "next/link";
import { useEffect } from "react";
import Logo from "@/experience/Logo";
import { copy, t } from "@/experience/content";
import { LanguageProvider, useLang } from "@/experience/LanguageContext";
import { useRevealAll } from "../hooks/useReveal";
import StatusBar from "./StatusBar";
import "../site.css";

export const PAGES = {
  home: { href: "/", file: "index.tsx", label: { de: "Startseite", en: "Home" } },
  blog: { href: "/blog", file: "blog/", label: { de: "Blog", en: "Blog" } },
  impressum: { href: "/impressum", file: "impressum.md", label: { de: "Impressum", en: "Legal notice" } },
  datenschutz: { href: "/datenschutz", file: "datenschutz.md", label: { de: "Datenschutz", en: "Privacy" } },
};

const TABS = ["home", "blog", "impressum", "datenschutz"];

function PageChrome({ current, children }) {
  const { lang, toggleLang } = useLang();
  useRevealAll([lang]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("site-html");
    return () => root.classList.remove("site-html");
  }, []);

  return (
    <div className="m-root m-page">
      <header className="m-bar">
        <Link href="/" className="m-brand" aria-label="modev">
          <Logo className="m-brand-logo" />
          <span>modev</span>
        </Link>
        <nav className="m-tabs" aria-label={lang === "de" ? "Seiten" : "Pages"}>
          {TABS.map((key) => (
            <Link
              key={key}
              href={PAGES[key].href}
              className={key === current ? "is-on" : ""}
              aria-current={key === current ? "page" : undefined}
              title={t(PAGES[key].label, lang)}
            >
              <i className={`m-ext m-ext--${key === "blog" ? "dir" : PAGES[key].file.split(".").pop()}`} />
              {PAGES[key].file}
            </Link>
          ))}
        </nav>
        <div className="m-bar-actions">
          <button type="button" className="m-lang" onClick={toggleLang} aria-label="Sprache wechseln">
            <span className={lang === "de" ? "on" : ""}>DE</span>
            <span className={lang === "en" ? "on" : ""}>EN</span>
          </button>
          <Link href="/#contact" className="m-btn m-btn--sm m-btn--primary">
            {t(copy.nav.consult, lang)}
          </Link>
        </div>
      </header>
      <StatusBar page={PAGES[current]} />

      <main className="m-page-main m-wrap">{children}</main>

      <footer className="m-footer m-wrap">
        <span>
          © {new Date().getFullYear()} modev <i>—</i> {t(copy.footer.tag, lang)}
        </span>
        <nav>
          <Link href="/">{t(PAGES.home.label, lang)}</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/impressum">{t(PAGES.impressum.label, lang)}</Link>
          <Link href="/datenschutz">{t(PAGES.datenschutz.label, lang)}</Link>
        </nav>
      </footer>
    </div>
  );
}

export default function PageShell(props) {
  return (
    <LanguageProvider>
      <PageChrome {...props} />
    </LanguageProvider>
  );
}
