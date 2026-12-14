"use client";

import { t } from "@/experience/content";
import { useLang } from "@/experience/LanguageContext";
import PageShell, { PAGES } from "./PageShell";

function anchor(index) {
  return `s${String(index + 1).padStart(2, "0")}`;
}

function LegalDoc({ page, doc }) {
  const { lang } = useLang();

  return (
    <div className="m-legal">
      <header className="m-head" data-reveal>
        <p className="m-comment m-fade">
          <span>{"// "}</span>
          {t(PAGES[page].label, lang)}
          <small>{PAGES[page].file}</small>
        </p>
        <h1 className="m-h2 m-readme">
          <span className="m-line" style={{ "--d": 1 }}>
            <b>#</b> {t(doc.title, lang)}
          </span>
        </h1>
        {doc.intro ? (
          <p className="m-lead m-fade" style={{ "--d": 2 }}>
            {t(doc.intro, lang)}
          </p>
        ) : null}
        <p className="m-legal-updated m-fade" style={{ "--d": 3 }}>
          {t(doc.updated, lang)}
        </p>
      </header>

      <div className="m-legal-grid">
        <nav className="m-toc m-fade" data-reveal aria-label={lang === "de" ? "Inhalt" : "Contents"}>
          <span>{lang === "de" ? "Inhalt" : "Contents"}</span>
          <ol>
            {doc.sections.map((section, i) => (
              <li key={anchor(i)}>
                <a href={`#${anchor(i)}`}>
                  <code>{String(i + 1).padStart(2, "0")}</code>
                  {t(section.title, lang)}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="m-legal-body">
          {doc.sections.map((section, i) => (
            <section key={anchor(i)} id={anchor(i)} className="m-legal-section m-fade" data-reveal>
              <h2>
                <b>##</b> {t(section.title, lang)}
              </h2>
              {section.text ? t(section.text, lang).map((paragraph) => <p key={paragraph}>{paragraph}</p>) : null}
              {section.address ? (
                <address>
                  {section.address.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </address>
              ) : null}
              {section.contact ? (
                <p className="m-legal-contact">
                  <span>{lang === "de" ? "E-Mail" : "Email"}</span>
                  <a href={`mailto:${section.contact}`}>{section.contact}</a>
                </p>
              ) : null}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function LegalPage({ page, doc }) {
  return (
    <PageShell current={page}>
      <LegalDoc page={page} doc={doc} />
    </PageShell>
  );
}
