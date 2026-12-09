import { useRef, useState } from "react";
import {
  about,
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
import { GrowthSketch, LoopSketch, ProblemSketch, QuoteSketch, SieveSketch, SketchDefs, Underline } from "./art";
import { StickyCta, useReveal } from "./lib";
import "./style.css";

type Sec<T extends CaseStudySection["type"]> = Extract<CaseStudySection, { type: T }>;
const sections = caseStudy?.sections ?? [];
const growth = sections.find((s): s is Sec<"growth"> => s.type === "growth");
const firstDecision = sections.find((s): s is Sec<"decision"> => s.type === "decision");
const comparison = sections.find((s): s is Sec<"comparison"> => s.type === "comparison");
const toNum = (v: string) => Number(v.replace(/\s/g, ""));
const fbResult = caseStudy?.results.find((r) => r.value.includes("443"));
const cost = caseStudy?.results.find((r) => r.value.includes("zł"));

/** Słowa do szkicu – kanały i narzędzia wymienione w treściach kitu (problem 01, usługa 03). */
const sketchWords = ["social media", "reklamy", "strona", "content", "kampanie", "AI"];
const outcomes: [string, string, string] = ["teraz", "może poczekać", "świadomie zrezygnować"];

const idx = [0, 1, 2, 3] as const;

export default function Szkicownik() {
  const [menuOpen, setMenuOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  useReveal(root);

  return (
    <div className="c5s" ref={root}>
      <SketchDefs />
      <a className="skip" href="#tresc">
        Przejdź do treści
      </a>

      <header className="nav">
        <div className="wrap nav-row">
          <a className="nav-logo" href="#top" aria-label="Digitilio – strona główna">
            <img src={brand.logoNav} alt="" width={40} height={40} />
            <span>{brand.name}</span>
          </a>
          <nav aria-label="Główna" className={menuOpen ? "nav-links is-open" : "nav-links"} id="c5-menu">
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
            aria-controls="c5-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? "Zamknij" : "Menu"}
          </button>
          <button type="button" className="btn btn-vio nav-cta" onClick={openContact}>
            {cta.nav}
          </button>
        </div>
      </header>

      <main id="tresc">
        {/* ---------- HERO: strona szkicownika ---------- */}
        <section className="hero" id="top" aria-labelledby="c5-h1">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <h1 id="c5-h1">
                <span className="h1-lead">{hero.titleLead}</span>
                <span className="h1-main">{hero.titleAccent}</span>
              </h1>
              <div className="cta-row">
                <button type="button" className="btn btn-vio btn-lg" onClick={openContact} data-cta-start>
                  {hero.cta}
                </button>
                <p className="note">{hero.note}</p>
              </div>
            </div>
            <figure className="hero-sketch">
              <SieveSketch words={sketchWords} outcomes={outcomes} />
            </figure>
          </div>
        </section>

        {/* ---------- REFERENCJE ---------- */}
        <section className="refs page-wash" aria-labelledby="c5-refs">
          <span className="wash wash-lav" aria-hidden="true" />
          <div className="wrap">
            <h2 id="c5-refs" className="hand-label">
              Referencje
            </h2>
            <ul className="ref-list">
              {references.map((r, i) => (
                <li key={r.id} className="ref" data-reveal>
                  <QuoteSketch seed={i * 7 + 1} />
                  <blockquote>
                    <p>{r.quote}</p>
                  </blockquote>
                  <div className="ref-who">
                    <img src={r.logo} alt={r.company} loading="lazy" />
                    <p>
                      <strong>{r.author}</strong>
                      <span>{r.position}</span>
                    </p>
                  </div>
                  <a className="link" href={r.letterImage} target="_blank" rel="noreferrer">
                    Zobacz list referencyjny
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- CASE STUDY: szkic wykresu z dopiskami ---------- */}
        {caseStudy && growth && (
          <section className="case" aria-labelledby="c5-case">
            <div className="wrap case-grid">
              <div className="case-copy">
                <p className="hand-label">Case study</p>
                <h2 id="c5-case" className="h2">
                  {caseStudy.title}
                </h2>
                <p className="case-meta">
                  {caseStudy.industry}, {caseStudy.period}
                </p>
                <p className="case-lead">{caseStudy.lead}</p>
                <a className="link" href={caseStudyHref}>
                  Czytaj case study
                </a>
              </div>
              <figure className="case-fig" data-reveal>
                <GrowthSketch
                  bars={growth.items.flatMap((g) => {
                    const [start, end] = g.period.split("→").map((p) => p.trim().split(" ")[0]);
                    return [
                      { label: start, group: g.name, value: toNum(g.from), text: g.from, tone: "pencil" as const },
                      {
                        label: end,
                        group: g.name,
                        value: toNum(g.to),
                        text: g.to,
                        tone: g.name === "Facebook" ? ("vio" as const) : ("red" as const),
                      },
                    ];
                  })}
                />
                <figcaption>
                  Obserwujący, {growth.items[0].period}. Wysokości słupków proporcjonalne do liczb.
                </figcaption>
                {fbResult?.description && <p className="margin-note margin-note--a">{fbResult.description}</p>}
              </figure>
            </div>
            <div className="wrap notes">
              {cost && (
                <div className="note-item" data-reveal>
                  <p className="circled">{cost.value}</p>
                  <p>{cost.label}</p>
                </div>
              )}
              {firstDecision?.statement && (
                <div className="note-item" data-reveal>
                  <p className="hand-big">{firstDecision.statement}</p>
                </div>
              )}
              {comparison?.statement && (
                <div className="note-item" data-reveal>
                  <p className="hand-big">{comparison.statement}</p>
                </div>
              )}
            </div>
          </section>
        )}

        {/* ---------- PROBLEM ---------- */}
        <section className="problem" aria-labelledby="c5-problem">
          <div className="wrap">
            <div className="head">
              <p className="hand-label">{problem.eyebrow}</p>
              <h2 id="c5-problem" className="h2">
                {problem.title}
              </h2>
              <Underline tone="red" />
            </div>
            <ul className="problem-grid">
              {problem.items.map((p, i) => (
                <li key={p.title} data-reveal>
                  <ProblemSketch kind={idx[i]} />
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- USŁUGI ---------- */}
        <section className="services page-wash" id="uslugi" aria-labelledby="c5-services">
          <span className="wash wash-vio" aria-hidden="true" />
          <div className="wrap">
            <div className="head">
              <p className="hand-label hand-label--light">{services.eyebrow}</p>
              <h2 id="c5-services" className="h2">
                {services.title}
              </h2>
              <p className="lede">{services.lede}</p>
            </div>
            <ol className="svc">
              {services.items.map((s, i) => (
                <li key={s.title} data-reveal>
                  <span className="svc-no" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.description}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="hand-big hand-big--light">{services.closing}</p>
          </div>
        </section>

        {/* ---------- PROCES ---------- */}
        <section className="process" id="jak-pracuje" aria-labelledby="c5-process">
          <div className="wrap process-grid">
            <div className="head">
              <p className="hand-label">{process.eyebrow}</p>
              <h2 id="c5-process" className="h2">
                {process.title}
              </h2>
              <p className="lede">{process.lede}</p>
            </div>
            <figure className="loop-fig" data-reveal>
              <LoopSketch titles={process.steps.map((s) => s.title)} />
            </figure>
          </div>
          <div className="wrap">
            <ol className="steps">
              {process.steps.map((s, i) => (
                <li key={s.title}>
                  <h3>
                    <span className="step-no">{i + 1}.</span> {s.title}
                  </h3>
                  <p>{s.description}</p>
                </li>
              ))}
            </ol>
            <p className="hand-big">{process.closing}</p>
          </div>
        </section>

        {/* ---------- O MNIE ---------- */}
        <section className="about page-wash" id="o-mnie" aria-labelledby="c5-about">
          <span className="wash wash-lav" aria-hidden="true" />
          <div className="wrap about-grid">
            <div className="about-photo">
              <span className="blob" aria-hidden="true" />
              <img src={photos.portrait.src} alt={photos.portrait.alt} width={1080} height={1350} loading="lazy" />
            </div>
            <div className="about-copy">
              <p className="hand-label">{about.eyebrow}</p>
              <h2 id="c5-about" className="h2">
                {about.title}
              </h2>
              <p>
                <strong>Nazywam się Ela Chabko.</strong> {about.paragraphs[0].replace("Nazywam się Ela Chabko. ", "")}
              </p>
              <p>{about.paragraphs[1]}</p>
              <dl className="stats">
                {stats.map((s) => (
                  <div key={s.label}>
                    <dd className="circled">{s.value}</dd>
                    <dt>
                      {s.label}
                      <span>{s.hint}</span>
                    </dt>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <div className="wrap">
            <p className="hand-big">{about.statement}</p>
          </div>
        </section>

        {/* ---------- DLA KOGO + CO ZYSKUJESZ ---------- */}
        <section className="who" aria-labelledby="c5-who">
          <div className="wrap">
            <div className="head">
              <p className="hand-label">{forWhom.eyebrow}</p>
              <h2 id="c5-who" className="h2">
                {forWhom.title}
              </h2>
            </div>
            <ul className="who-list">
              {forWhom.situations.map((s) => (
                <li key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </li>
              ))}
            </ul>
            <div className="gains">
              <h3>{benefits.title}</h3>
              <ul>
                {benefits.items.map((b) => (
                  <li key={b.title}>
                    <strong>{b.title}</strong> – {b.description}
                  </li>
                ))}
              </ul>
              <p className="hand-big">{benefits.closing}</p>
            </div>
          </div>
        </section>

        {/* ---------- KONTAKT ---------- */}
        <section className="contact page-wash" aria-labelledby="c5-contact" data-cta-end>
          <span className="wash wash-vio" aria-hidden="true" />
          <div className="wrap contact-in">
            <p className="hand-label hand-label--light">{contact.eyebrow}</p>
            <h2 id="c5-contact" className="contact-title">
              {contact.title}
            </h2>
            <p className="contact-lede">{contact.lede}</p>
            <div className="cta-row">
              <button type="button" className="btn btn-white btn-lg" onClick={openContact}>
                {contact.cta}
              </button>
              <p className="note">{contact.note}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot" data-cta-end>
        <div className="wrap foot-grid">
          <div className="foot-brand">
            <img src={brand.logoNav} alt="" width={48} height={48} />
            <p>
              <strong>{brand.name}</strong>
              <br />
              {brand.person}, {brand.role}
            </p>
            <a href={brand.linkedin} target="_blank" rel="noreferrer">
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
                <img key={b.alt} src={b.src} alt={b.alt} width={84} height={84} loading="lazy" />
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

      <StickyCta label={cta.primaryAlt} />
    </div>
  );
}
