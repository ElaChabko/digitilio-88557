/**
 * f1 „Siatka priorytetów” – Minimalism & Swiss Style (katalog ui-ux-pro-max).
 * Paleta: Portfolio/Personal (#11) – monochrom + jeden akcent (pogłębiony ultramaryn).
 * Typografia: Minimalist Portfolio (#44) – Archivo (nagłówki, szeroki krój) + Space Grotesk (tekst).
 * Jeden mocny element: schemat w hero, w którym rozrzucone działania układają się
 * w trzy kolumny – teraz / może poczekać / rezygnujemy.
 */
import { useState, type CSSProperties } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import {
  about,
  benefits,
  brand,
  caseStudy,
  caseStudyHref,
  certificates,
  contact,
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
  cta,
} from "@lab/kit";
import type { CaseStudySection } from "@/content/caseStudies/types";
import "./style.css";

type Growth = Extract<CaseStudySection, { type: "growth" }>;
const growth = caseStudy?.sections.find((s): s is Growth => s.type === "growth");

/* ---------- Schemat: rozrzucone działania -> trzy kolumny ---------- */

type Chip = { col: 0 | 1 | 2; row: number; sx: number; sy: number; r: number };
// sx/sy: przesunięcie startowe (w % szerokości schematu), r: obrót startowy
const chips: Chip[] = [
  { col: 0, row: 0, sx: 38, sy: 14, r: -9 },
  { col: 0, row: 1, sx: 52, sy: -2, r: 14 },
  { col: 0, row: 2, sx: 12, sy: 4, r: -4 },
  { col: 1, row: 0, sx: -20, sy: 18, r: 11 },
  { col: 1, row: 1, sx: 24, sy: 2, r: -16 },
  { col: 1, row: 2, sx: -30, sy: -6, r: 7 },
  { col: 1, row: 3, sx: 8, sy: -12, r: -12 },
  { col: 2, row: 0, sx: -58, sy: 10, r: 18 },
  { col: 2, row: 1, sx: -34, sy: 16, r: -6 },
  { col: 2, row: 2, sx: -48, sy: -10, r: 9 },
  { col: 2, row: 3, sx: -8, sy: -14, r: -19 },
  { col: 2, row: 4, sx: -62, sy: -16, r: 5 },
];
const columns = ["Teraz", "Może poczekać", "Rezygnujemy"];

function Triage() {
  return (
    <figure className="f1-triage">
      <div
        className="f1-triage__board"
        role="img"
        aria-label="Schemat: rozproszone działania uporządkowane na to, czym warto zająć się teraz, co może poczekać i z czego lepiej świadomie zrezygnować."
      >
        {columns.map((label, i) => (
          <span key={label} className="f1-triage__head" style={{ "--c": i } as CSSProperties}>
            {label}
          </span>
        ))}
        {chips.map((chip, i) => (
          <span
            key={i}
            className={`f1-chip f1-chip--${chip.col}`}
            style={
              {
                "--c": chip.col,
                "--r": chip.row,
                "--sx": chip.sx,
                "--sy": chip.sy,
                "--rot": `${chip.r}deg`,
                "--d": `${(i % 6) * 70 + Math.floor(i / 6) * 40}ms`,
              } as CSSProperties
            }
          />
        ))}
      </div>
    </figure>
  );
}

/* ---------- Nawigacja ---------- */

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="f1-header">
      <div className="f1-wrap f1-header__bar">
        <a className="f1-brand" href="#top" aria-label={`${brand.name} – strona główna`}>
          <img src={brand.logoNav} alt="" width={40} height={40} />
          <span>{brand.name}</span>
        </a>
        <nav className="f1-nav" aria-label="Główna">
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
            <li>
              <a href={languageLink.href} lang="en" aria-label="English">
                {languageLink.label}
              </a>
            </li>
          </ul>
        </nav>
        <button type="button" className="f1-btn f1-btn--small" onClick={openContact}>
          {cta.nav}
        </button>
        <button
          type="button"
          className="f1-menu-toggle"
          aria-expanded={open}
          aria-controls="f1-mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X aria-hidden size={22} /> : <Menu aria-hidden size={22} />}
          <span className="f1-sr">Menu</span>
        </button>
      </div>
      <nav id="f1-mobile-nav" className="f1-mobile-nav" aria-label="Główna (telefon)" hidden={!open}>
        <ul className="f1-wrap">
          {nav.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a href={languageLink.href} lang="en">
              English
            </a>
          </li>
          <li>
            <button type="button" className="f1-btn" onClick={openContact}>
              {cta.nav}
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}

/* ---------- Strona ---------- */

export default function SwissGrid() {
  const fb = growth?.items[0];
  const ig = growth?.items[1];
  const max = Math.max(...(growth?.items.map((g) => Number(g.to)) ?? [1]));

  return (
    <div className="f1" id="top">
      <a className="f1-skip" href="#main">
        Przejdź do treści
      </a>
      <div className="f1-guides" aria-hidden>
        <div className="f1-wrap f1-grid">
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} />
          ))}
        </div>
      </div>
      <Header />

      <main id="main">
        {/* HERO */}
        <section className="f1-hero" aria-labelledby="f1-hero-title">
          <div className="f1-wrap f1-grid">
            <ol className="f1-ruler" aria-hidden>
              {Array.from({ length: 12 }, (_, i) => (
                <li key={i}>{String(i + 1).padStart(2, "0")}</li>
              ))}
            </ol>
            <h1 id="f1-hero-title" className="f1-hero__title">
              <span>{hero.titleLead}</span> <span>{hero.titleAccent}</span>
            </h1>
            <div className="f1-hero__side">
              <p className="f1-hero__lede">{hero.lede}</p>
              <div className="f1-cta-row">
                <button type="button" className="f1-btn f1-btn--large" onClick={openContact}>
                  {hero.cta}
                </button>
                <p className="f1-note">{hero.note}</p>
              </div>
            </div>
            <div className="f1-hero__figure">
              <Triage />
            </div>
          </div>
        </section>

        {/* DOWODY: logotypy */}
        <section className="f1-proof" aria-labelledby="f1-logos-label">
          <div className="f1-wrap f1-grid">
            <p id="f1-logos-label" className="f1-rail">
              Referencje
            </p>
            <ul className="f1-logos">
              {references.map((r) => (
                <li key={r.id}>
                  <a href="#referencje">
                    <img src={r.logo} alt={r.company} loading="lazy" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* PROBLEM */}
        <section className="f1-section" aria-labelledby="f1-problem">
          <div className="f1-wrap f1-grid">
            <header className="f1-section__head">
              <p className="f1-kicker">{problem.eyebrow}</p>
              <h2 id="f1-problem" className="f1-h2">
                {problem.title}
              </h2>
              <p className="f1-lede">{problem.lede}</p>
            </header>
            <ul className="f1-pairs">
              {problem.items.map((item) => (
                <li key={item.title}>
                  <h3 className="f1-h3">{item.title}</h3>
                  <p>{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* USŁUGI */}
        <section className="f1-section f1-section--rule" id="uslugi" aria-labelledby="f1-services">
          <div className="f1-wrap f1-grid">
            <header className="f1-section__head">
              <p className="f1-kicker">{services.eyebrow}</p>
              <h2 id="f1-services" className="f1-h2">
                {services.title}
              </h2>
              <p className="f1-lede">{services.lede}</p>
            </header>
            <ul className="f1-rows">
              {services.items.map((item) => (
                <li key={item.title} className="f1-row">
                  <h3 className="f1-row__title">{item.title}</h3>
                  <p className="f1-row__text">{item.description}</p>
                </li>
              ))}
            </ul>
            <div className="f1-closing">
              <p>{services.closing}</p>
              <button type="button" className="f1-btn f1-btn--ghost" onClick={openContact}>
                {cta.primaryAlt}
              </button>
            </div>
          </div>
        </section>

        {/* PROCES */}
        <section className="f1-section f1-section--rule" id="jak-pracuje" aria-labelledby="f1-process">
          <div className="f1-wrap f1-grid">
            <header className="f1-section__head">
              <p className="f1-kicker">{process.eyebrow}</p>
              <h2 id="f1-process" className="f1-h2">
                {process.title}
              </h2>
              <p className="f1-lede">{process.lede}</p>
            </header>
            <ol className="f1-steps">
              {process.steps.map((step, i) => (
                <li key={step.title} className="f1-step">
                  <span className="f1-step__n" aria-hidden>
                    {i + 1}
                  </span>
                  <h3 className="f1-h3">{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
            <p className="f1-statement">{process.closing}</p>
          </div>
        </section>

        {/* CASE STUDY */}
        {caseStudy && (
          <section className="f1-section f1-case" aria-labelledby="f1-case">
            <div className="f1-wrap f1-grid">
              <header className="f1-case__head">
                <p className="f1-kicker">Case study, {caseStudy.period}</p>
                <h2 id="f1-case" className="f1-h2 f1-h2--case">
                  {caseStudy.title}
                </h2>
                <p className="f1-case__lead">{caseStudy.lead}</p>
                <a className="f1-link" href={caseStudyHref}>
                  Czytaj case study <ArrowUpRight aria-hidden size={18} />
                </a>
              </header>
              {fb && ig && (
                <figure className="f1-growth">
                  <figcaption>Obserwujący: {fb.period}</figcaption>
                  {[fb, ig].map((g) => (
                    <div key={g.name} className="f1-growth__row">
                      <p className="f1-growth__name">{g.name}</p>
                      <div className="f1-growth__bars" aria-hidden>
                        <span className="f1-bar f1-bar--from" style={{ width: `${(Number(g.from) / max) * 100}%` }} />
                        <span className="f1-bar f1-bar--to" style={{ width: `${(Number(g.to) / max) * 100}%` }} />
                      </div>
                      <p className="f1-growth__nums">
                        {g.from} <span aria-label="do">→</span> <strong>{g.to}</strong>
                      </p>
                    </div>
                  ))}
                </figure>
              )}
              <dl className="f1-results">
                {caseStudy.results.slice(1).map((r) => (
                  <div key={r.label}>
                    <dt>{r.label}</dt>
                    <dd>{r.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        )}

        {/* LICZBY */}
        <section className="f1-numbers" aria-label="W liczbach">
          <div className="f1-wrap f1-grid">
            <dl className="f1-stats">
              {stats.map((s) => (
                <div key={s.label} className="f1-stat">
                  <dt>
                    {s.label}
                    <span>{s.hint}</span>
                  </dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* REFERENCJE */}
        <section className="f1-section f1-section--rule" id="referencje" aria-labelledby="f1-refs">
          <div className="f1-wrap f1-grid">
            <h2 id="f1-refs" className="f1-h2 f1-h2--small">
              Referencje
            </h2>
            <ul className="f1-quotes">
              {references.map((r) => (
                <li key={r.id}>
                  <figure>
                    <span className="f1-quotes__logo">
                      <img src={r.logo} alt={r.company} loading="lazy" />
                    </span>
                    <blockquote>
                      <p>{r.quote}</p>
                    </blockquote>
                    <figcaption>
                      <strong>{r.author}</strong>
                      <span>{r.position}</span>
                    </figcaption>
                    <a className="f1-link f1-link--small" href={r.letterPdf}>
                      List referencyjny (PDF) <ArrowUpRight aria-hidden size={16} />
                    </a>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* O MNIE */}
        <section className="f1-section f1-about" id="o-mnie" aria-labelledby="f1-about">
          <div className="f1-wrap f1-grid">
            <div className="f1-about__photo">
              <img
                src={photos.about.src}
                alt={photos.about.alt}
                width={photos.about.width}
                height={photos.about.height}
                loading="lazy"
              />
            </div>
            <div className="f1-about__text">
              <p className="f1-kicker">{about.eyebrow}</p>
              <h2 id="f1-about" className="f1-h2">
                {about.title}
              </h2>
              {about.paragraphs.map((p, i) =>
                i === 0 ? (
                  <p key={i}>
                    Nazywam się <strong>{brand.person}</strong>
                    {p.replace(`Nazywam się ${brand.person}`, "")}
                  </p>
                ) : (
                  <p key={i}>{p}</p>
                ),
              )}
              <p className="f1-statement f1-statement--inline">{about.statement}</p>
              <button type="button" className="f1-btn" onClick={openContact}>
                {about.cta}
              </button>
            </div>
          </div>
        </section>

        {/* DLA KOGO + CO ZYSKUJESZ */}
        <section className="f1-section f1-section--rule" aria-labelledby="f1-forwhom">
          <div className="f1-wrap f1-grid">
            <header className="f1-section__head">
              <p className="f1-kicker">{forWhom.eyebrow}</p>
              <h2 id="f1-forwhom" className="f1-h2">
                {forWhom.title}
              </h2>
              <p className="f1-lede">{forWhom.lede}</p>
            </header>
            <ul className="f1-situations">
              {forWhom.situations.map((s) => (
                <li key={s.title}>
                  <p className="f1-tag">{s.eyebrow}</p>
                  <h3 className="f1-h3">{s.title}</h3>
                  <p>{s.description}</p>
                </li>
              ))}
            </ul>
            <div className="f1-benefits">
              <h3 className="f1-h2 f1-h2--small">{benefits.title}</h3>
              <dl>
                {benefits.items.map((b) => (
                  <div key={b.title}>
                    <dt>{b.title}</dt>
                    <dd>{b.description}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* KONTAKT */}
        <section className="f1-contact" aria-labelledby="f1-contact">
          <div className="f1-wrap f1-grid">
            <p className="f1-contact__pre">{benefits.closing}</p>
            <h2 id="f1-contact" className="f1-contact__title">
              {contact.title}
            </h2>
            <div className="f1-contact__side">
              <p>{contact.lede}</p>
              <button type="button" className="f1-btn f1-btn--invert f1-btn--large" onClick={openContact}>
                {contact.cta}
              </button>
              <p className="f1-note">{contact.note}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="f1-footer">
        <div className="f1-wrap f1-grid">
          <div className="f1-footer__brand">
            <img src={brand.logo} alt="" width={72} height={72} loading="lazy" />
            <p>
              <strong>{brand.name}</strong>
              <br />
              {brand.person}, {brand.role}
            </p>
            <a className="f1-link f1-link--small" href={brand.linkedin}>
              LinkedIn <ArrowUpRight aria-hidden size={16} />
            </a>
          </div>
          <div className="f1-footer__certs">
            <h2 className="f1-footer__h">{certificates.title}</h2>
            <ul>
              {certificates.items.map((c) => (
                <li key={c.label}>
                  <a href={c.href}>{c.label}</a>
                </li>
              ))}
            </ul>
            <ul className="f1-badges">
              {certificates.badges.map((b) => (
                <li key={b.alt}>
                  <img src={b.src} alt={b.alt} width={88} height={88} loading="lazy" />
                </li>
              ))}
            </ul>
          </div>
          <div className="f1-footer__legal">
            <ul>
              {footer.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
            <p>{footer.copyright}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
