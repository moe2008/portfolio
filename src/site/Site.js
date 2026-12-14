"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { Clock, Coins, Footprints, House, MessageSquareHeart, Share2 } from "lucide-react";
import { Fragment, useEffect, useRef } from "react";
import ContactForm from "@/experience/ContactForm";
import { copy, t } from "@/experience/content";
import { LanguageProvider, useLang } from "@/experience/LanguageContext";
import StatusBar from "./components/StatusBar";
import SiteNav from "./components/SiteNav";
import { useLenis } from "./hooks/useLenis";
import { usePinnedProgress } from "./hooks/usePinnedProgress";
import { useRevealAll } from "./hooks/useReveal";
import { SECTION_LIST } from "./sections";
import { bindStage, stage } from "./stage";
import "./site.css";

const SiteCanvas = dynamic(() => import("./SiteCanvas"), { ssr: false });

const PROJECT_ICONS = {
  refer: Share2,
  feedback: MessageSquareHeart,
  house: House,
  shoe: Footprints,
  clock: Clock,
  coin: Coins,
};

function ProjectIcon({ name }) {
  const Icon = PROJECT_ICONS[name] ?? Share2;
  return <Icon strokeWidth={1.25} aria-hidden="true" />;
}

function Lines({ lines, base = 0 }) {
  return lines.map((line, i) => (
    <span key={i} className="m-line" style={{ "--d": i + base }}>
      {line}
    </span>
  ));
}

function Comment({ index, children }) {
  const section = SECTION_LIST[index];
  return (
    <p className="m-comment m-fade">
      <span>{"// "}</span>
      {String(index + 1).padStart(2, "0")} · {children}
      <small>{section.file}</small>
    </p>
  );
}

function CodeLine({ n, children }) {
  return (
    <li>
      <span className="m-ln">{n}</span>
      <code>{children}</code>
    </li>
  );
}

const K = ({ children }) => <span className="tk-kw">{children}</span>;
const S = ({ children }) => <span className="tk-str">&quot;{children}&quot;</span>;
const P = ({ children }) => <span className="tk-key">{children}</span>;
const C = ({ children }) => <span className="tk-com">{children}</span>;

function StrList({ items }) {
  return (
    <>
      [
      {items.map((item, i) => (
        <span key={item}>
          <S>{item}</S>
          {i < items.length - 1 ? ", " : ""}
        </span>
      ))}
      ]
    </>
  );
}

function SiteContent() {
  const { lang } = useLang();
  useLenis(true);

  const heroRef = useRef(null);
  const processRef = useRef(null);
  const glyphsRef = useRef(null);
  const projectsRef = useRef(null);
  const heroP = usePinnedProgress(heroRef);
  const processP = usePinnedProgress(processRef);
  const projectsP = usePinnedProgress(projectsRef);

  useRevealAll([lang]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("site-html");
    const unbind = bindStage();
    const raf = requestAnimationFrame(() => root.classList.add("is-loaded"));
    return () => {
      unbind();
      cancelAnimationFrame(raf);
      root.classList.remove("site-html", "is-loaded");
    };
  }, []);

  const { hero, process, projects, skills, agile, pricing, contact } = copy;
  const steps = process.steps;
  // The line finishes slightly before the pin ends; the last step must be allowed to
  // reach "done" on the same curve, otherwise its circle stays empty forever.
  const pipelineFill = Math.min(1, processP * 1.08);
  const processStep = Math.min(steps.length, Math.floor(pipelineFill * steps.length));
  const items = projects.items;
  const projectIndex = Math.min(items.length - 1, Math.floor(projectsP * items.length));
  const activeProject = items[projectIndex];

  useEffect(() => {
    stage.processStep = Math.min(processStep, steps.length - 1);
  }, [processStep, steps.length]);

  useEffect(() => {
    stage.projectIndex = projectIndex;
    stage.projectColor = activeProject.color;
  }, [projectIndex, activeProject.color]);

  useEffect(() => {
    const clamp = (v) => Math.min(1, Math.max(0, v));
    const ease = (v) => v * v * (3 - 2 * v);
    const apply = () => {
      const el = projectsRef.current;
      const root = glyphsRef.current;
      if (!el || !root) return;
      const vh = window.innerHeight;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const local = window.scrollY + vh * 0.5 - top;
      const rawIn = clamp(local / (vh * 0.5));
      const iconIn = ease(rawIn);
      const leaveSpan = vh * 0.72;
      const leaveStart = el.offsetHeight - vh * 0.5 - leaveSpan;
      const iconOut = ease(clamp((local - leaveStart) / leaveSpan));
      const reveal = ease(clamp((rawIn - 0.2) / 0.65));
      const svg = root.querySelector(".m-project-glyph.is-on svg") || root.querySelector(".m-project-glyph.is-first svg");
      if (svg) {
        const r = svg.getBoundingClientRect();
        if (r.width > 0) {
          const cy = r.top + r.height / 2;
          stage.iconNx = ((r.left + r.width / 2) / window.innerWidth) * 2 - 1;
          stage.iconNy = 1 - (cy / vh) * 2;
          stage.iconSpan = r.width / window.innerWidth;
          if (cy > vh * 0.32 && cy < vh * 0.68) {
            stage.holdNx = stage.iconNx;
            stage.holdNy = stage.iconNy;
            stage.holdSpan = stage.iconSpan;
          }
        }
      }
      const head = document.querySelector("#skills .m-h2");
      if (head) {
        const headTop = head.getBoundingClientRect().top;
        const enter = vh * 0.92;
        const settle = vh * 0.3;
        stage.stackIn = ease(clamp((enter - headTop) / (enter - settle)));
      }
      stage.iconIn = iconIn;
      stage.iconOut = iconOut;
      root.style.setProperty("--icon-in", reveal.toFixed(4));
      root.style.setProperty("--icon-out", iconOut.toFixed(4));
      root.dataset.edge = iconOut > 0.004 ? "out" : iconIn < 0.996 ? "in" : "";
    };
    apply();
    window.addEventListener("scroll", apply, { passive: true });
    window.addEventListener("resize", apply);
    return () => {
      window.removeEventListener("scroll", apply);
      window.removeEventListener("resize", apply);
    };
  }, []);

  const heroShift = Math.min(1, heroP * 1.4);
  const spec = hero.spec;

  return (
    <div className="m-root">
      <SiteCanvas />
      <div className="m-shade" aria-hidden="true" />
      <SiteNav />
      <StatusBar />

      <main className="m-main">
        <section id="start" ref={heroRef} data-stage className="m-hero">
          <div className="m-sticky">
            <div
              className="m-hero-inner m-wrap"
              style={{ transform: `translate3d(0, ${heroShift * -60}px, 0)`, opacity: 1 - heroShift }}
            >
              <div className="m-hero-copy" data-reveal>
                <p className="m-comment m-fade">
                  <span>{"// "}</span>
                  {t(hero.kicker, lang)}
                </p>
                <h1 className="m-display">
                  <Lines lines={t(hero.headline, lang).slice(0, -1)} base={1} />
                  <span className="m-line m-accent" style={{ "--d": 3 }}>
                    {t(hero.headline, lang).slice(-1)[0]}
                    <i className="m-caret" />
                  </span>
                </h1>
                <p className="m-lead m-fade" style={{ "--d": 5 }}>
                  {t(hero.subtitle, lang)}
                </p>
                <div className="m-actions m-fade" style={{ "--d": 6 }}>
                  <a href="#contact" className="m-btn m-btn--primary">
                    {t(hero.cta, lang)} <kbd>↵</kbd>
                  </a>
                  <a href="#projects" className="m-btn">
                    {t(hero.secondary, lang)}
                  </a>
                </div>
              </div>

              <figure className="m-panel m-spec m-fade" data-reveal style={{ "--d": 7 }}>
                <figcaption className="m-panel-head">
                  <span>moritz.ts</span>
                  <small>TypeScript</small>
                </figcaption>
                <ol className="m-code">
                  <CodeLine n={1}>
                    <K>export const</K> moritz = {"{"}
                  </CodeLine>
                  <CodeLine n={2}>
                    {"  "}
                    <P>role</P>: <S>{spec.role}</S>,
                  </CodeLine>
                  <CodeLine n={3}>
                    {"  "}
                    <P>stack</P>: <StrList items={spec.stack} />,
                  </CodeLine>
                  <CodeLine n={4}>
                    {"  "}
                    <P>experience</P>: <S>{t(spec.experience, lang)}</S>,
                  </CodeLine>
                  <CodeLine n={5}>
                    {"  "}
                    <P>shipped</P>: <S>{t(spec.shipped, lang)}</S>,
                  </CodeLine>
                  <CodeLine n={6}>
                    {"  "}
                    <P>status</P>: <S>{t(spec.status, lang)}</S>, <C>{"// "}{t(spec.statusNote, lang)}</C>
                  </CodeLine>
                  <CodeLine n={7}>{"};"}</CodeLine>
                </ol>
              </figure>
            </div>
          </div>
        </section>

        <section id="process" ref={processRef} data-stage className="m-process">
          <div className="m-sticky">
            <div className="m-process-inner m-wrap">
              <header className="m-head" data-reveal>
                <Comment index={1}>{t(process.kicker, lang)}</Comment>
                <h2 className="m-h2">
                  <Lines lines={[t(process.title, lang)]} base={1} />
                </h2>
              </header>

              <ol className="m-pipeline" style={{ "--fill": pipelineFill }}>
                {steps.map((step, i) => {
                  const state = i < processStep ? "done" : i === processStep ? "run" : "wait";
                  return (
                    <li key={step.number} className={`m-job is-${state}`}>
                      <span className="m-job-icon" aria-hidden="true" />
                      <div className="m-job-body">
                        <div className="m-job-head">
                          <strong>{t(step.title, lang)}</strong>
                          <span className="m-job-state">{t(process.states[state], lang)}</span>
                        </div>
                        <p className="m-job-hl">{t(step.highlight, lang)}</p>
                        <div className="m-job-more">
                          <p>{t(step.desc, lang)}</p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>

              <ul className="m-checks">
                {t(process.benefits, lang).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="projects" ref={projectsRef} data-stage className="m-projects">
          <div className="m-sticky">
            <div className="m-projects-inner m-wrap">
              <header className="m-head" data-reveal>
                <Comment index={2}>{t(projects.kicker, lang)}</Comment>
                <h2 className="m-h2">
                  <Lines lines={[t(projects.title, lang)]} base={1} />
                </h2>
              </header>

              <div className="m-project-glyphs" ref={glyphsRef} aria-hidden="true">
                {items.map((item, i) => (
                  <div
                    key={item.name}
                    className={`m-project-glyph ${i === projectIndex ? "is-on" : ""} ${i === 0 ? "is-first" : ""} ${i === items.length - 1 ? "is-last" : ""}`}
                    style={{ color: item.color }}
                  >
                    <i className="m-project-glow" />
                    <ProjectIcon name={item.icon} />
                    <span>{item.name}</span>
                  </div>
                ))}
              </div>

              <ol className="m-log">
                {items.map((item, i) => (
                  <li key={item.name} className={i === projectIndex ? "is-on" : ""} style={{ "--accent": item.color }}>
                    <ProjectIcon name={item.icon} />
                    <strong>{item.name}</strong>
                    <span>{t(item.category, lang)}</span>
                  </li>
                ))}
              </ol>

              <div className="m-project-detail">
                {items.map((item, i) => (
                  <article
                    key={item.name}
                    className={`m-project ${i === projectIndex ? "is-on" : ""}`}
                    style={{ "--accent": item.color }}
                  >
                    <p className="m-project-desc">{t(item.description, lang)}</p>
                    <ul className="m-features">
                      {t(item.features, lang).map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                    <ul className="m-tags">
                      {item.tech.map((tech) => (
                        <li key={tech}>{tech}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="skills" data-stage className="m-skills">
          <div className="m-wrap m-col">
            <header className="m-head" data-reveal>
              <Comment index={3}>{t(skills.kicker, lang)}</Comment>
              <h2 className="m-h2">
                <Lines lines={[t(skills.title, lang)]} base={1} />
              </h2>
              <p className="m-lead m-fade" style={{ "--d": 2 }}>
                {t(skills.body, lang)}
              </p>
            </header>

            <figure className="m-panel m-fade" data-reveal>
              <figcaption className="m-panel-head">
                <span>stack.ts</span>
                <small>{skills.layers.length} layers</small>
              </figcaption>
              <ol className="m-code m-code--wrap">
                <CodeLine n={1}>
                  <K>export const</K> stack = {"{"}
                </CodeLine>
                {skills.layers.map((layer, i) => (
                  <Fragment key={layer.key}>
                    <CodeLine n={i * 2 + 2}>
                      {"  "}
                      <C>
                        {"// "}
                        {t(layer.level, lang)} · {t(layer.hint, lang)}
                      </C>
                    </CodeLine>
                    <CodeLine n={i * 2 + 3}>
                      {"  "}
                      <P>{layer.key}</P>: <StrList items={layer.items} />,
                    </CodeLine>
                  </Fragment>
                ))}
                <CodeLine n={skills.layers.length * 2 + 2}>{"};"}</CodeLine>
              </ol>
            </figure>

            <div className="m-packages" data-reveal>
              {skills.sides.map((side, i) => (
                <article key={side.name} className="m-package m-fade" style={{ "--d": i }}>
                  <header>
                    <code>@modev/{side.name.toLowerCase().replace(/\s+/g, "-")}</code>
                    <span>{side.status}</span>
                  </header>
                  <p>{t(side.desc, lang)}</p>
                </article>
              ))}
            </div>

            <p className="m-deps m-fade" data-reveal>
              <span>{lang === "de" ? "Außerdem im Einsatz" : "Also in use"}</span>
              {skills.integrations.join("  ·  ")}
            </p>
          </div>
        </section>

        <section id="agile" data-stage className="m-agile">
          <div className="m-wrap m-col">
            <header className="m-head" data-reveal>
              <Comment index={4}>{t(agile.kicker, lang)}</Comment>
              <h2 className="m-h2 m-readme">
                <span className="m-line" style={{ "--d": 1 }}>
                  <b>#</b> {agile.title}
                </span>
              </h2>
              <p className="m-lead m-fade" style={{ "--d": 2 }}>
                {t(agile.lead, lang)}
              </p>
              <p className="m-body m-fade" style={{ "--d": 3 }}>
                {t(agile.body, lang)}
              </p>
            </header>

            <ul className="m-badges" data-reveal>
              {agile.facts.map((fact, i) => (
                <li key={fact.value} className="m-fade" style={{ "--d": i }}>
                  <span>{t(fact, lang)}</span>
                  <b>{fact.value}</b>
                </li>
              ))}
            </ul>

            <ul className="m-tasks" data-reveal>
              {agile.products.map((product, i) => (
                <li key={product.name} className="m-fade" style={{ "--d": i * 0.4 }}>
                  <i aria-hidden="true">✓</i>
                  <strong>{product.name}</strong>
                  <span>{t(product, lang)}</span>
                </li>
              ))}
            </ul>

            <div className="m-actions m-fade" data-reveal>
              <a href="https://agiledeveloper.de" target="_blank" rel="noopener noreferrer" className="m-btn m-btn--primary">
                {t(agile.links.site, lang)} <span>↗</span>
              </a>
              <a href="https://agiledeveloper.de/produkte" target="_blank" rel="noopener noreferrer" className="m-btn">
                {t(agile.links.products, lang)} <span>↗</span>
              </a>
            </div>
          </div>
        </section>

        <section id="pricing" data-stage className="m-pricing">
          <div className="m-wrap">
            <header className="m-head" data-reveal>
              <Comment index={5}>{t(pricing.kicker, lang)}</Comment>
              <h2 className="m-h2">
                <Lines lines={[t(pricing.title, lang)]} base={1} />
              </h2>
            </header>
            <div className="m-plans" data-reveal>
              {pricing.tiers.map((tier, i) => (
                <article key={tier.key} className={`m-plan m-fade ${tier.featured ? "is-featured" : ""}`} style={{ "--d": i + 1 }}>
                  <header>
                    <code>plan.{tier.key}</code>
                    {tier.featured ? <span>{t(pricing.featured, lang)}</span> : null}
                  </header>
                  <h3>{tier.name}</h3>
                  <p className="m-plan-desc">{t(tier.desc, lang)}</p>
                  <p className="m-plan-price">{t(tier.price, lang)}</p>
                  <ul>
                    {t(tier.features, lang).map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  <a href="#contact" className={`m-btn m-btn--block ${tier.featured ? "m-btn--primary" : ""}`}>
                    {t(hero.cta, lang)}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" data-stage className="m-contact">
          <div className="m-wrap m-contact-grid">
            <header className="m-head" data-reveal>
              <Comment index={6}>{t(contact.kicker, lang)}</Comment>
              <h2 className="m-h2 m-contact-title">
                <span className="m-line" style={{ "--d": 1 }}>
                  {t(contact.title, lang)}
                  <i className="m-caret" />
                </span>
              </h2>
              <p className="m-lead m-fade" style={{ "--d": 2 }}>
                {t(contact.lead, lang)}
              </p>
              <ul className="m-prompts">
                {contact.cards.map((card, i) => (
                  <li key={card.desc.de} className="m-fade" style={{ "--d": i + 3 }}>
                    <b>$</b>
                    <strong>{t(card.title, lang)}</strong>
                    <span>{t(card.desc, lang)}</span>
                  </li>
                ))}
              </ul>
            </header>

            <div className="m-panel m-terminal m-fade" data-reveal>
              <div className="m-panel-head">
                <span>contact.sh</span>
                <small>bash</small>
              </div>
              <div className="m-terminal-body">
                <ContactForm theme="modev" />
              </div>
            </div>
          </div>

          <footer className="m-footer m-wrap">
            <span>
              © {new Date().getFullYear()} modev <i>—</i> {t(copy.footer.tag, lang)}
            </span>
            <nav>
              <Link href="/blog">Blog</Link>
              <Link href="/impressum">Impressum</Link>
              <Link href="/datenschutz">{lang === "de" ? "Datenschutz" : "Privacy"}</Link>
            </nav>
          </footer>
        </section>
      </main>
    </div>
  );
}

export default function Site() {
  return (
    <LanguageProvider>
      <SiteContent />
    </LanguageProvider>
  );
}
