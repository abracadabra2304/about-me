"use client";

import { useState } from "react";
import { content, links, type Lang } from "../content";

function SectionTitle({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <h2 className="mb-8 flex items-baseline gap-4 text-2xl font-semibold tracking-tight sm:text-3xl">
      <span className="font-mono text-sm text-accent">{n}</span>
      {children}
    </h2>
  );
}

export default function Profile() {
  const [lang, setLang] = useState<Lang>("ru");
  const t = content[lang];

  const navItems = [
    ["about", t.nav.about],
    ["interests", t.nav.interests],
    ["projects", t.nav.projects],
    ["ai", t.nav.ai],
    ["learn", t.nav.learn],
  ] as const;

  const contactLinks = [
    ["GitHub", links.github],
    ["LinkedIn", links.linkedin],
    ["Telegram", links.telegram],
    ["Email", links.email],
  ] as const;

  return (
    <div className="mx-auto max-w-4xl px-5 sm:px-8">
      {/* Верхняя панель */}
      <header className="sticky top-0 z-10 -mx-5 flex items-center justify-between border-b border-line bg-bg/85 px-5 py-4 backdrop-blur sm:-mx-8 sm:px-8">
        <a href="#top" className="font-mono text-sm text-muted hover:text-ink">
          <span className="text-accent">~/</span>madiyar
        </a>
        <nav className="hidden gap-6 text-sm text-muted md:flex">
          {navItems.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="transition-colors hover:text-ink">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex rounded-full border border-line p-0.5 font-mono text-xs">
          {(["ru", "en"] as const).map((l) => (
            <button
              key={l}
              onClick={() => {
                setLang(l);
                document.documentElement.lang = l;
              }}
              className={`rounded-full px-3 py-1 uppercase transition-colors ${
                lang === l ? "bg-accent text-bg" : "text-muted hover:text-ink"
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </header>

      {/* Первый экран */}
      <section id="top" className="pt-20 pb-24 sm:pt-28">
        <p className="mb-6 font-mono text-sm text-muted">
          <span className="text-accent">$</span> whoami
        </p>
        <h1 className="text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl">
          Madiyar
          <br />
          Yeskendirov<span className="text-accent">.</span>
        </h1>
        <p className="mt-6 font-mono text-sm text-accent">{t.hero.role}</p>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{t.hero.intro}</p>
        <p className="mt-4 text-sm text-muted">📍 {t.hero.location}</p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href={links.cv}
            target="_blank"
            className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-bg transition-opacity hover:opacity-90"
          >
            {t.hero.cv} ↓
          </a>
          {contactLinks.map(([label, href]) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-line px-5 py-2.5 text-sm transition-colors hover:border-accent hover:text-accent"
            >
              {label}
            </a>
          ))}
        </div>
      </section>

      <main className="space-y-28 pb-24">
        {/* Обо мне */}
        <section id="about" className="scroll-mt-24">
          <SectionTitle n="01">{t.about.title}</SectionTitle>
          <div className="space-y-4 text-lg leading-relaxed text-muted">
            {t.about.text.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        {/* Интересы */}
        <section id="interests" className="scroll-mt-24">
          <SectionTitle n="02">{t.interests.title}</SectionTitle>
          <div className="grid gap-4 sm:grid-cols-2">
            {t.interests.items.map((item) => (
              <div key={item.name} className="rounded-2xl border border-line bg-panel p-6">
                <h3 className="mb-2 font-semibold">{item.name}</h3>
                <p className="text-sm leading-relaxed text-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Проекты */}
        <section id="projects" className="scroll-mt-24">
          <SectionTitle n="03">{t.projects.title}</SectionTitle>
          <p className="mb-8 max-w-2xl text-muted">{t.projects.note}</p>
          <div className="space-y-5">
            {t.projects.items.map((p) => (
              <article key={p.name} className="rounded-2xl border border-line bg-panel p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="text-xl font-semibold">
                    {p.name}
                    <span className="ml-3 font-mono text-xs font-normal text-accent">{p.tag}</span>
                  </h3>
                  {p.repo &&
                    (p.published ? (
                      <a
                        href={p.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs text-muted hover:text-accent"
                      >
                        {t.projects.repoLabel} ↗
                      </a>
                    ) : (
                      <span className="font-mono text-xs text-muted/60">{t.projects.soon}</span>
                    ))}
                </div>
                <p className="mt-3 leading-relaxed text-muted">{p.summary}</p>
                <ul className="mt-4 space-y-1.5 text-sm text-muted">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3">
                      <span className="shrink-0 text-accent">›</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span key={s} className="rounded-md border border-line px-2 py-1 font-mono text-xs text-muted">
                      {s}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Как я работаю с AI */}
        <section id="ai" className="scroll-mt-24">
          <SectionTitle n="04">{t.ai.title}</SectionTitle>
          <ol className="grid gap-4 sm:grid-cols-4">
            {t.ai.steps.map((s, i) => (
              <li key={s.name} className="rounded-2xl border border-line bg-panel p-5">
                <span className="font-mono text-xs text-accent">0{i + 1}</span>
                <h3 className="mt-2 mb-1 font-semibold">{s.name}</h3>
                <p className="text-sm leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-2xl leading-relaxed text-muted">{t.ai.outro}</p>
        </section>

        {/* Чему хочу научиться */}
        <section id="learn" className="scroll-mt-24">
          <SectionTitle n="05">{t.learn.title}</SectionTitle>
          <p className="mb-6 max-w-2xl text-lg leading-relaxed text-muted">{t.learn.intro}</p>
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {t.learn.items.map((item) => (
              <li key={item} className="flex gap-3 border-b border-line pb-3 text-sm">
                <span className="shrink-0 whitespace-nowrap font-mono text-accent">[ ]</span>
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-8 font-mono text-sm text-accent">→ {t.learn.goal}</p>
        </section>
      </main>

      <footer className="border-t border-line py-8 font-mono text-xs text-muted">
        {t.footer} · 2026
      </footer>
    </div>
  );
}
