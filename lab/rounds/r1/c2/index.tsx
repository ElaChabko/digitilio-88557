import { useState } from "react";
import {
  about,
  articles,
  benefits,
  brand,
  caseStudy,
  caseStudyHref,
  certificates,
  contact,
  cta,
  footer,
  forWhom,
  hero,
  languageLink,
  nav,
  openContact,
  photos,
  problem,
  process,
  references,
  services,
  stats,
} from "@lab/kit";
import type { CaseStudySection } from "@/content/caseStudies/types";
import { GoalArt, HeroMap, LegendSymbol, ProcessRoute, SheetArt } from "./art";
import "./style.css";

type Summary = Extract<CaseStudySection, { type: "summary" }>;
const summary = caseStudy?.sections.find((s): s is Summary => s.type === "summary");

const dateFmt = new Intl.DateTimeFormat("pl-PL", { day: "numeric", month: "long", year: "numeric" });
const idx = [0, 1, 2, 3] as const;

export default function MapaHome() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="c2">
      <a className="skip" href="#tresc">
        Przejdź do treści
      </a>

      <header className="nav">
        <div className="wrap nav-row">
          <a className="nav-logo" href="#top" aria-label="Digitilio – strona główna">
            <img src={brand.logoNav} alt="" width={40} height={40} />
            <span>{brand.name}</span>
          </a>
          <nav aria-label="Główna" id="c2-menu" className={menuOpen ? "nav-links is-open" : "nav-links"}>
            {nav.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
            <a href={languageLink.href} lang="en">
              {languageLink.label}
            </a>
          </nav>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-controls="c2-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? "Zamknij" : "Menu"}
          </button>
          <button type="button" className="btn btn-route btn-sm" onClick={openContact}>
            {cta.nav}
          </button>
        </div>
      </header>

      <main id="tresc">
        {/* ---------------- HERO ---------------- */}
        <section className="hero" id="top" aria-labelledby="c2-h1">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <h1 id="c2-h1">
                <span className="h1-lead">{hero.titleLead}</span>
                <span className="h1-main">{hero.titleAccent}</span>
              </h1>
              <p className="hero-lede">{hero.lede}</p>
              <div className="cta-row">
                <button type="button" className="btn btn-route" onClick={openContact}>
                  {hero.cta}
                </button>
                <p className="note">{hero.note}</p>
              </div>
            </div>
            <div className="hero-map">
              <HeroMap />
              <HeroMap compact />
            </div>
          </div>
        </section>

        {/* ---------------- LEGENDA: problem ---------------- */}
        <section className="legend-sec" aria-labelledby="c2-problem">
          <div className="wrap legend-grid">
            <div className="legend-head">
              <p className="eyebrow">{problem.eyebrow}</p>
              <h2 id="c2-problem" className="h2">
                {problem.title}
              </h2>
              <p className="lede">{problem.lede}</p>
            </div>
            <div className="legend-box">
              <p className="legend-title" aria-hidden="true">
                Legenda
              </p>
              <ul>
                {problem.items.map((item, i) => (
                  <li key={item.title}>
                    <LegendSymbol kind={idx[i]} />
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ---------------- USŁUGI: arkusze ---------------- */}
        <section className="services" id="uslugi" aria-labelledby="c2-services">
          <div className="wrap">
            <div className="sec-head">
              <p className="eyebrow">{services.eyebrow}</p>
              <h2 id="c2-services" className="h2">
                {services.title}
              </h2>
              <p className="lede">{services.lede}</p>
            </div>
            <ul className="sheets">
              {services.items.map((s, i) => (
                <li key={s.title} className="sheet">
                  <SheetArt kind={idx[i]} />
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </li>
              ))}
            </ul>
            <p className="aside-line">{services.closing}</p>
          </div>
        </section>

        {/* ---------------- PROCES: trasa ---------------- */}
        <section className="process" id="jak-pracuje" aria-labelledby="c2-process">
          <div className="wrap">
            <div className="sec-head">
              <p className="eyebrow">{process.eyebrow}</p>
              <h2 id="c2-process" className="h2">
                {process.title}
              </h2>
              <p className="lede">{process.lede}</p>
            </div>
            <ProcessRoute />
            <ol className="route-steps">
              {process.steps.map((step, i) => (
                <li key={step.title}>
                  <span className="route-num" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
            <p className="statement">{process.closing}</p>
          </div>
        </section>

        {/* ---------------- CASE STUDY: dziennik trasy ---------------- */}
        {caseStudy && (
          <section className="case" aria-labelledby="c2-case">
            <div className="wrap">
              <div className="case-head">
                <div>
                  <p className="eyebrow">
                    Case study <span className="eyebrow-sub">{caseStudy.period}</span>
                  </p>
                  <h2 id="c2-case" className="h2 h2-case">
                    {caseStudy.title}
                  </h2>
                </div>
                <p className="lede">{caseStudy.lead}</p>
              </div>
              <dl className="case-results">
                {caseStudy.results.map((r) => (
                  <div key={r.label}>
                    <dt>{r.label}</dt>
                    <dd>{r.value}</dd>
                  </div>
                ))}
              </dl>
              {summary && (
                <div className="trail">
                  <p className="trail-intro">{summary.intro}</p>
                  <ol className="trail-list">
                    {summary.flow.map((step) => (
                      <li key={step.label}>
                        <span>{step.label}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
              <a className="link" href={caseStudyHref}>
                Czytaj całe case study
              </a>
            </div>
          </section>
        )}

        {/* ---------------- REFERENCJE ---------------- */}
        <section className="refs" id="referencje" aria-labelledby="c2-refs">
          <div className="wrap">
            <h2 id="c2-refs" className="h2 h2-sm">
              Referencje
            </h2>
            <ul className="ref-list">
              {references.map((r) => (
                <li key={r.id}>
                  <figure>
                    <blockquote>
                      <p>{r.quote}</p>
                    </blockquote>
                    <figcaption>
                      <span className="ref-logo">
                        <img src={r.logo} alt={r.company} loading="lazy" />
                      </span>
                      <span>
                        <strong>{r.author}</strong>
                        <br />
                        {r.position}
                      </span>
                    </figcaption>
                  </figure>
                  <a className="link" href={r.letterImage} target="_blank" rel="noreferrer">
                    List referencyjny
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------------- O MNIE ---------------- */}
        <section className="about" id="o-mnie" aria-labelledby="c2-about">
          <div className="wrap about-grid">
            <figure className="about-photo">
              <img src={photos.about.src} alt={photos.about.alt} width={1080} height={1080} loading="lazy" />
              <figcaption>
                {brand.person}
                <br />
                {brand.role}
              </figcaption>
            </figure>
            <div className="about-copy">
              <p className="eyebrow">{about.eyebrow}</p>
              <h2 id="c2-about" className="h2">
                {about.title}
              </h2>
              {about.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
              <dl className="stats">
                {stats.map((s) => (
                  <div key={s.label}>
                    <dt>
                      {s.label}
                      <span>{s.hint}</span>
                    </dt>
                    <dd>{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <div className="wrap">
            <blockquote className="big-quote">
              <p>{about.statement}</p>
            </blockquote>
          </div>
        </section>

        {/* ---------------- DLA KOGO + EFEKT ---------------- */}
        <section className="who" aria-labelledby="c2-who">
          <div className="wrap">
            <div className="sec-head">
              <p className="eyebrow">{forWhom.eyebrow}</p>
              <h2 id="c2-who" className="h2">
                {forWhom.title}
              </h2>
              <p className="lede">{forWhom.lede}</p>
            </div>
            <ul className="who-list">
              {forWhom.situations.map((s) => (
                <li key={s.title}>
                  <p className="who-tag">{s.eyebrow}</p>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </li>
              ))}
            </ul>
            <div className="gains">
              <div className="gains-head">
                <h2 className="h2 h2-sm">{benefits.title}</h2>
                <p>{benefits.lede}</p>
              </div>
              <ul className="gain-list">
                {benefits.items.map((b) => (
                  <li key={b.title}>
                    <h3>{b.title}</h3>
                    <p>{b.description}</p>
                  </li>
                ))}
              </ul>
              <p className="aside-line">{benefits.closing}</p>
            </div>
          </div>
        </section>

        {/* ---------------- BAZA WIEDZY ---------------- */}
        <section className="articles" aria-labelledby="c2-articles">
          <div className="wrap">
            <div className="articles-head">
              <h2 id="c2-articles" className="h2 h2-sm">
                Baza wiedzy
              </h2>
              <a className="link" href="/baza-wiedzy">
                Wszystkie artykuły
              </a>
            </div>
            <ul className="article-list">
              {articles.slice(0, 3).map((a) => (
                <li key={a.slug}>
                  <a href={a.href} className="article">
                    <img src={a.image} alt="" loading="lazy" width={800} height={450} />
                    <span className="article-meta">
                      {a.category}, {a.readTime}, {dateFmt.format(new Date(a.date))}
                    </span>
                    <span className="article-title">{a.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------------- KONTAKT: cel ---------------- */}
        <section className="contact" aria-labelledby="c2-contact">
          <div className="wrap contact-grid">
            <div>
              <p className="eyebrow">{contact.eyebrow}</p>
              <h2 id="c2-contact" className="h2 h2-contact">
                {contact.title}
              </h2>
              <p className="lede">{contact.lede}</p>
              <div className="cta-row">
                <button type="button" className="btn btn-route" onClick={openContact}>
                  {contact.cta}
                </button>
                <p className="note">{contact.note}</p>
              </div>
            </div>
            <GoalArt />
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot-grid">
          <div className="foot-brand">
            <img src={brand.logoNav} alt="" width={48} height={48} />
            <p>
              <strong>{brand.name}</strong>
              <br />
              {brand.person}
            </p>
            <a className="link" href={brand.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
          <div>
            <h2 className="foot-h">{certificates.title}</h2>
            <ul className="foot-list">
              {certificates.items.map((c) => (
                <li key={c.label}>
                  <a href={c.href} target="_blank" rel="noreferrer">
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="badges">
              {certificates.badges.map((b) => (
                <img key={b.alt} src={b.src} alt={b.alt} width={96} height={96} loading="lazy" />
              ))}
            </div>
          </div>
          <div>
            <ul className="foot-list">
              {footer.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
            <p className="copy">{footer.copyright}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
