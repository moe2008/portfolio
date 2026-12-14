"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { copy, t } from "@/experience/content";
import { useLang } from "@/experience/LanguageContext";
import PageShell from "@/site/components/PageShell";
import { useRevealAll } from "@/site/hooks/useReveal";
import { posts } from "@/site/blog/posts";

const ALL = "all";

const text = {
  kicker: { de: "Blog · Notizen", en: "Blog · Notes" },
  title: { de: "Notizen aus der Praxis.", en: "Notes from practice." },
  lead: {
    de: "KI im Produkt, Architektur und Betrieb – kurz und aus der Praxis.",
    en: "AI in the product, architecture and operations, short and practical.",
  },
  posts: { de: "Beiträge", en: "posts" },
  all: { de: "alle", en: "all" },
  back: { de: "Alle Beiträge", en: "All posts" },
  minutes: { de: "Min. Lesezeit", en: "min read" },
  ctaTitle: { de: "Sie planen ein ähnliches Vorhaben?", en: "Planning something similar?" },
  ctaBody: {
    de: "Schreiben Sie mir – Sie erhalten innerhalb von 24 Stunden eine fundierte Rückmeldung.",
    en: "Get in touch — you'll receive a considered reply within 24 hours.",
  },
  prev: { de: "Älter", en: "Older" },
  next: { de: "Neuer", en: "Newer" },
};

function useHashSlug() {
  const [slug, setSlug] = useState(null);

  useEffect(() => {
    const sync = () => setSlug(window.location.hash.slice(1) || null);
    sync();
    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hashchange", sync);
    };
  }, []);

  const open = (next) => {
    window.history.pushState(null, "", next ? `#${next}` : window.location.pathname);
    setSlug(next);
    window.scrollTo(0, 0);
  };

  return [slug, open];
}

function PostLink({ post, onOpen, className, children }) {
  return (
    <a
      href={`#${post.slug}`}
      className={className}
      onClick={(event) => {
        event.preventDefault();
        onOpen(post.slug);
      }}
    >
      {children}
    </a>
  );
}

function PostList({ onOpen }) {
  const { lang } = useLang();
  const [filter, setFilter] = useState(ALL);
  const categories = useMemo(() => [ALL, ...new Set(posts.map((post) => post.category))], []);
  const visible = filter === ALL ? posts : posts.filter((post) => post.category === filter);
  useRevealAll([lang, filter]);

  return (
    <>
      <header className="m-head" data-reveal>
        <p className="m-comment m-fade">
          <span>{"// "}</span>
          {t(text.kicker, lang)}
          <small>
            {posts.length} {t(text.posts, lang)}
          </small>
        </p>
        <h1 className="m-h2">
          <span className="m-line" style={{ "--d": 1 }}>
            {t(text.title, lang)}
            <i className="m-caret" />
          </span>
        </h1>
        <p className="m-lead m-fade" style={{ "--d": 2 }}>
          {t(text.lead, lang)}
        </p>
      </header>

      <div className="m-filter m-fade" data-reveal role="group" aria-label="Kategorie">
        <span>$ ls posts/ --category=</span>
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={category === filter ? "is-on" : ""}
            aria-pressed={category === filter}
            onClick={() => setFilter(category)}
          >
            {category === ALL ? t(text.all, lang) : category.toLowerCase()}
          </button>
        ))}
      </div>

      <ol className="m-posts" key={filter} data-reveal>
        {visible.map((post, i) => (
          <li key={post.slug} className="m-fade" style={{ "--d": i * 0.6 }}>
            <PostLink post={post} onOpen={onOpen}>
              <time dateTime={post.date}>{post.date}</time>
              <div>
                <strong>{t(post.title, lang)}</strong>
                <p>{t(post.excerpt, lang)}</p>
              </div>
              <span>
                {post.category}
                <small>
                  {post.readTime} {t(text.minutes, lang)}
                </small>
              </span>
            </PostLink>
          </li>
        ))}
      </ol>
    </>
  );
}

function PostView({ post, onOpen }) {
  const { lang } = useLang();
  const index = posts.indexOf(post);
  const older = posts[index + 1];
  const newer = posts[index - 1];
  useRevealAll([lang, post.slug]);

  return (
    <article className="m-article" key={post.slug}>
      <button type="button" className="m-back" onClick={() => onOpen(null)}>
        <span>←</span> cd .. <small>{t(text.back, lang)}</small>
      </button>

      <header className="m-head" data-reveal>
        <p className="m-comment m-fade">
          <span>{"// "}</span>
          <time dateTime={post.date}>{post.date}</time> · {post.category} · {post.readTime} {t(text.minutes, lang)}
        </p>
        <h1 className="m-h2 m-article-title">
          <span className="m-line" style={{ "--d": 1 }}>
            {t(post.title, lang)}
          </span>
        </h1>
        <p className="m-lead m-fade" style={{ "--d": 2 }}>
          {t(post.excerpt, lang)}
        </p>
        <ul className="m-tags m-fade" style={{ "--d": 3 }}>
          {post.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </header>

      <div className="m-panel m-fade" data-reveal>
        <div className="m-panel-head">
          <span>{post.slug}.md</span>
          <small>Markdown</small>
        </div>
        {lang === "en" ? <p className="m-note">This article is currently available in German only.</p> : null}
        <div className="m-prose" lang="de" dangerouslySetInnerHTML={{ __html: post.body }} />
      </div>

      <aside className="m-cta m-fade" data-reveal>
        <div>
          <strong>{t(text.ctaTitle, lang)}</strong>
          <p>{t(text.ctaBody, lang)}</p>
        </div>
        <Link href="/#contact" className="m-btn m-btn--primary">
          {t(copy.hero.cta, lang)} <kbd>↵</kbd>
        </Link>
      </aside>

      <nav className="m-pager" aria-label={lang === "de" ? "Weitere Beiträge" : "More posts"}>
        {older ? (
          <PostLink post={older} onOpen={onOpen}>
            <small>← {t(text.prev, lang)}</small>
            {t(older.title, lang)}
          </PostLink>
        ) : (
          <span />
        )}
        {newer ? (
          <PostLink post={newer} onOpen={onOpen} className="is-next">
            <small>{t(text.next, lang)} →</small>
            {t(newer.title, lang)}
          </PostLink>
        ) : null}
      </nav>
    </article>
  );
}

function Blog() {
  const [slug, open] = useHashSlug();
  const post = posts.find((item) => item.slug === slug);
  return post ? <PostView post={post} onOpen={open} /> : <PostList onOpen={open} />;
}

export default function BlogClientPage() {
  return (
    <PageShell current="blog">
      <Blog />
    </PageShell>
  );
}
