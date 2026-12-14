"use client";

import Link from "next/link";
import { Github, Linkedin, Twitter } from "lucide-react";
import { copy, RANGES, t } from "./content";
import ContactForm from "./ContactForm";
import { useLang } from "./LanguageContext";
import { clamp, inverseLerp, sectionAlpha } from "./math";
import useScrollProgress from "./useScrollProgress";

function Stage({ id, pages, children, className = "", pin = true }) {
  return (
    <section
      id={id}
      style={{ height: pin ? `${pages * 100}vh` : undefined, minHeight: `${pages * 100}vh` }}
      className="relative"
    >
      <div
        className={`stage ${
          pin ? "sticky top-0 flex h-screen items-end md:items-center" : "relative flex min-h-screen items-center py-24"
        } ${className}`}
      >
        {children}
      </div>
    </section>
  );
}

function Fade({ alpha, children, className = "" }) {
  return (
    <div
      className={className}
      style={{
        opacity: alpha,
        transform: `translateY(${(1 - alpha) * 18}px)`,
        pointerEvents: alpha > 0.2 ? "auto" : "none",
      }}
    >
      {children}
    </div>
  );
}

export default function Overlay() {
  const { lang } = useLang();
  const progress = useScrollProgress();

  const hero = sectionAlpha(progress, RANGES.hero.start, RANGES.hero.end, 0.01, 0.06);
  const process = sectionAlpha(progress, RANGES.process.start, RANGES.process.end, 0.04, 0.05);
  const projects = sectionAlpha(progress, RANGES.projects.start, RANGES.projects.end, 0.04, 0.05);
  const skills = sectionAlpha(progress, RANGES.skills.start, RANGES.skills.end, 0.04, 0.05);
  const pricing = sectionAlpha(progress, RANGES.pricing.start, RANGES.pricing.end, 0.04, 0.05);
  const contact = sectionAlpha(progress, RANGES.contact.start, 1, 0.04, 0.01);

  const processLocal = inverseLerp(RANGES.process.start, RANGES.process.end, progress);
  const processIndex = Math.min(2, Math.floor(clamp(processLocal) * 3));
  const step = copy.process.steps[processIndex];

  const projectLocal = inverseLerp(RANGES.projects.start, RANGES.projects.end, progress);
  const nProjects = copy.projects.items.length;
  const projectIndex = Math.min(nProjects - 1, Math.floor(clamp(projectLocal) * nProjects));
  const project = copy.projects.items[projectIndex];

  return (
    <div className="relative z-10">
      <Stage id="hero" pages={RANGES.hero.pages} className="!items-stretch justify-center">
        <Fade
          alpha={hero}
          className="mx-auto flex h-full w-full max-w-5xl flex-col justify-end px-6 pb-10 text-center"
        >
          <div>
            <h1 className="sr-only">modev</h1>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.38em] text-emerald-300/75">
              {t(copy.hero.kicker, lang)}
            </p>
            <p className="mx-auto max-w-xl text-sm text-white/58 md:text-base">
              {t(copy.hero.subtitle, lang)}
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href="#contact" className="btn-primary">
                {t(copy.hero.cta, lang)}
              </a>
              <a href="#projects" className="btn-ghost">
                {t(copy.hero.secondary, lang)}
              </a>
            </div>
            <div className="mx-auto mt-7 grid max-w-xl grid-cols-3 gap-4 text-center">
              {copy.hero.stats.map((stat) => (
                <div key={stat.value}>
                  <div className="font-display text-2xl text-emerald-300">{stat.value}</div>
                  <div className="text-[11px] uppercase tracking-widest text-white/40">
                    {t(stat, lang)}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.32em] text-white/35">
              {t(copy.hero.scroll, lang)}
            </p>
          </div>
        </Fade>
      </Stage>

      <Stage id="process" pages={RANGES.process.pages}>
        <Fade alpha={process} className="panel-left">
          <p className="kicker">{t(copy.process.kicker, lang)}</p>
          <h2 className="section-title">{t(copy.process.title, lang)}</h2>
          <div className="glass mt-6 p-6">
            <div className="mb-3 flex items-center gap-3">
              <span className="font-display text-3xl text-emerald-300">{step.number}</span>
              <div>
                <h3 className="text-xl text-white">{t(step.title, lang)}</h3>
                <p className="text-sm text-emerald-300/80">{t(step.highlight, lang)}</p>
              </div>
            </div>
            <p className="text-white/65">{t(step.desc, lang)}</p>
          </div>
          <div className="mt-5 flex gap-4 text-xs uppercase tracking-[0.2em] text-white/40">
            {copy.process.benefits[lang].map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </Fade>
      </Stage>

      <Stage id="projects" pages={RANGES.projects.pages}>
        <Fade alpha={projects} className="panel-left">
          <p className="kicker">{t(copy.projects.kicker, lang)}</p>
          <h2 className="section-title">{t(copy.projects.title, lang)}</h2>
          <div className="glass mt-6 p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-white/40">
              0{projectIndex + 1} / 04
            </p>
            <h3 className="mt-2 font-display text-3xl text-white">{project.name}</h3>
            <p className="mt-1 text-sm text-emerald-300/80">{t(project.category, lang)}</p>
            <p className="mt-4 text-white/65">{t(project.description, lang)}</p>
            <ul className="mt-5 space-y-1 text-sm text-white/60">
              {t(project.features, lang).map((feature) => (
                <li key={feature}>+ {feature}</li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span key={tech} className="chip">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </Fade>
      </Stage>

      <Stage id="skills" pages={RANGES.skills.pages} className="!items-end justify-center">
        <Fade alpha={skills} className="mx-auto w-full max-w-5xl px-6 pb-8">
          <p className="kicker text-center">{t(copy.skills.kicker, lang)}</p>
          <h2 className="section-title text-center">{t(copy.skills.title, lang)}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-white/60">
            {t(copy.skills.body, lang)}
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {copy.skills.layers.map((layer) => (
              <div key={layer.name} className="glass p-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-white">{layer.name}</h3>
                  <span className="text-xs text-emerald-300">{t(layer.level, lang)}</span>
                </div>
                <p className="mt-1 text-sm text-white/45">{t(layer.hint, lang)}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {layer.items.map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {copy.skills.integrations.map((name) => (
              <span key={name} className="chip">
                {name}
              </span>
            ))}
          </div>
          <div className="mt-8 grid gap-3 md:grid-cols-2">
            {copy.skills.sides.map((side) => (
              <div key={side.name} className="glass p-4 text-left">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-sm text-white">{side.name}</h3>
                  <span className="chip">{side.status}</span>
                </div>
                <p className="mt-2 text-sm text-white/50">{t(side.desc, lang)}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-emerald-200/70">{t(copy.skills.exploring, lang)}</p>
          <p className="mx-auto mt-4 hidden max-w-2xl text-center text-sm italic text-white/40 md:block">
            “{t(copy.skills.reviews[0].text, lang)}” — {copy.skills.reviews[0].author}, {copy.skills.reviews[0].company}
          </p>
        </Fade>
      </Stage>

      <Stage id="pricing" pages={RANGES.pricing.pages} className="!items-end justify-center">
        <Fade alpha={pricing} className="mx-auto w-full max-w-5xl px-6 pb-8">
          <p className="kicker text-center">{t(copy.pricing.kicker, lang)}</p>
          <h2 className="section-title text-center">{t(copy.pricing.title, lang)}</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {copy.pricing.tiers.map((tier) => (
              <div
                key={tier.name}
                className={`glass p-6 ${tier.featured ? "border-emerald-400/40 bg-emerald-400/8" : ""}`}
              >
                <h3 className="font-display text-2xl text-white">{tier.name}</h3>
                <p className="text-sm text-white/45">{t(tier.desc, lang)}</p>
                <p className="mt-4 font-display text-3xl text-emerald-300">{t(tier.price, lang)}</p>
                <ul className="mt-5 space-y-2 text-sm text-white/65">
                  {tier.features[lang].map((feature) => (
                    <li key={feature}>↳ {feature}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Fade>
      </Stage>

      <Stage id="contact" pages={RANGES.contact.pages} pin={false}>
        <Fade alpha={contact} className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 pb-8 md:flex-row md:items-center md:pb-0">
          <div className="md:w-[46%]">
            <p className="kicker">{t(copy.contact.kicker, lang)}</p>
            <h2 className="section-title">{t(copy.contact.title, lang)}</h2>
            <p className="mt-4 text-white/60">{t(copy.contact.lead, lang)}</p>
            <div className="mt-6 space-y-3">
              {copy.contact.cards.map((card) => (
                <div key={card.title.de} className="glass px-4 py-3">
                  <p className="text-sm text-emerald-300">{t(card.title, lang)}</p>
                  <p className="text-xs text-white/45">{t(card.desc, lang)}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex gap-3">
              <a
                href="https://github.com/moe2008"
                target="_blank"
                rel="noreferrer"
                className="social"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
              <a href="#" className="social" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
              <a
                href="https://x.com/mooodykrs"
                target="_blank"
                rel="noreferrer"
                className="social"
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
            </div>
          </div>
          <div className="glass p-5 md:w-[48%]">
            <ContactForm />
          </div>
        </Fade>
      </Stage>

      <footer className="relative z-10 border-t border-white/10 bg-[#02040a]/80 px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 md:flex-row">
          <div>
            <p className="font-display text-xl text-white">modev</p>
            <p className="text-sm text-white/40">{t(copy.footer.tag, lang)}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-5 text-sm text-white/45">
            <Link href="/blog" className="hover:text-emerald-300">
              Blog
            </Link>
            <Link href="/impressum" className="hover:text-emerald-300">
              Impressum
            </Link>
            <Link href="/datenschutz" className="hover:text-emerald-300">
              {lang === "de" ? "Datenschutz" : "Privacy"}
            </Link>
          </div>
        </div>
        <p className="mt-6 text-center text-xs text-white/30">
          © 2026 modev. {t(copy.footer.rights, lang)}
        </p>
      </footer>
    </div>
  );
}
