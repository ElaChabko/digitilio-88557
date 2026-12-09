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
import { GrowthArt, NextStepArt, ProblemArt, QuoteMark, SieveArt, StepArt } from "./art";
import { StickyCta, useReveal } from "./lib";
import "./style.css";

type Growth = Extract<CaseStudySection, { type: "growth" }>;
const growth = caseStudy?.sections.find((s): s is Growth => s.type === "growth");
type Decision = Extract<CaseStudySection, { type: "decision" | "comparison" }>;
const decisions = (caseStudy?.sections ?? [])
  .filter((s): s is Decision => (s.type === "decision" || s.type === "comparison") && Boolean(s.number))
  .map((s) => s.title.replace(/^Decyzja \d+:\s*/, ""));
const toNum = (v: string) => Number(v.replace(/\s/g, ""));
const maxFollowers = growth ? Math.max(...growth.items.map((i) => toNum(i.to))) : 1;
const result = (needle: string) => caseStudy?.results.find((r) => r.value.includes(needle));
const cost = result("zł");
const visits = result("2335");

const idx = [0, 1, 2, 3] as const;

export default function SitoFiolet() {
  const [menuOpen, setMenuOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  useReveal(root);

  return (
    <div className="c1v" ref={root}>
      <a className="skip" href="#tresc">
        Przejdź do treści
      </a>

      <header className="nav">
        <div className="wrap nav-row">
          <a className="nav-logo" href="#top" aria-label="Digitilio – strona główna">
            <img src={brand.logoNav} alt="" width={40} height={40} />
            <span>{brand.name}</span>
          </a>
          <nav aria-label="Główna" className={menuOpen ? "nav-links is-open" : "nav-links"} id="c1v-menu">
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
            aria-controls="c1v-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? "Zamknij" : "Menu"}
          </button>
          <button type="button" className="btn btn-paper nav-cta" onClick={openContact}>
            {cta.nav}
          </button>
        </div>
      </header>

      <main id="tresc">
        {/* ---------- HERO: fioletowy plakat ---------- */}
        <section className="hero" id="top" aria-labelledby="c1v-h1">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <h1 id="c1v-h1">
                <span className="h1-lead">{hero.titleLead}</span>
                <span className="h1-main">{hero.titleAccent}</span>
              </h1>
              <div className="hero-cta">
                <button type="button" className="btn btn-ver btn-lg" onClick={openContact} data-cta-start>
                  {hero.cta}
                </button>
                <p className="note">{hero.note}</p>
              </div>
            </div>
            <figure className="hero-art">
              <SieveArt />
              <figcaption className="sieve-legend">
                <span>teraz</span>
                <span>może poczekać</span>
                <span>świadomie zrezygnować</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ---------- REFERENCJE od razu pod pierwszym ekranem ---------- */}
        <section className="refs" aria-labelledby="c1v-refs">
          <div className="wrap">
            <h2 id="c1v-refs" className="label">
              Referencje
            </h2>
            <ul className="ref-list">
              {references.map((ref, i) => (
                <li key={ref.id} className="ref" data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
                  <QuoteMark />
                  <blockquote>
                    <p>{ref.quote}</p>
                  </blockquote>
                  <div className="ref-who">
                    <span className="ref-logo">
                      <img src={ref.logo} alt={ref.company} loading="lazy" />
                    </span>
                    <p>
                      <strong>{ref.author}</strong>
                      <span>{ref.position}</span>
                    </p>
                  </div>
                  <a className="text-link" href={ref.letterImage} target="_blank" rel="noreferrer">
                    Zobacz list referencyjny
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- CASE STUDY: granatowa płaszczyzna, koła proporcjonalne ---------- */}
        {caseStudy && growth && (
          <section className="case plane-ink" aria-labelledby="c1v-case">
            <div className="wrap case-grid">
              <div className="case-copy">
                <p className="label label--on-dark">Case study</p>
                <h2 id="c1v-case" className="h2">
                  {caseStudy.title}
                </h2>
                <p className="case-meta">
                  {caseStudy.industry}
                  <br />
                  {caseStudy.period}
                </p>
              </div>
              <div className="case-figs">
                {growth.items.map((g) => (
                  <figure key={g.name} className="case-fig" data-reveal>
                    <GrowthArt from={toNum(g.from)} to={toNum(g.to)} max={maxFollowers} />
                    <figcaption>
                      <span className="case-num">
                        {g.from} <span aria-label="do">→</span> {g.to}
                      </span>
                      <span className="case-lab">{g.name}, obserwujący</span>
                    </figcaption>
                  </figure>
                ))}
                <p className="case-note">Pola kół są proporcjonalne do liczby obserwujących.</p>
              </div>
              <div className="case-decisions">
                <h3 className="case-dh">Trzy decyzje z tego projektu</h3>
                <ol>
                  {decisions.map((d, i) => (
                    <li key={d}>
                      <span className="dec-dot" aria-hidden="true" />
                      <span className="sr-only">Decyzja {i + 1}: </span>
                      {d}
                    </li>
                  ))}
                </ol>
                <dl className="case-extra">
                  {[cost, visits].filter(Boolean).map((r) => (
                    <div key={r!.label}>
                      <dd>{r!.value}</dd>
                      <dt>{r!.label}</dt>
                    </div>
                  ))}
                </dl>
                <a className="text-link text-link--on-dark" href={caseStudyHref}>
                  Czytaj case study
                </a>
              </div>
            </div>
          </section>
        )}

        {/* ---------- PROBLEM ---------- */}
        <section className="problem" aria-labelledby="c1v-problem">
          <div className="wrap">
            <div className="head">
              <p className="label">{problem.eyebrow}</p>
              <h2 id="c1v-problem" className="h2">
                {problem.title}
              </h2>
            </div>
            <ul className="problem-grid">
              {problem.items.map((item, i) => (
                <li key={item.title} data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
                  <ProblemArt kind={idx[i]} />
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- USŁUGI: liliowa płaszczyzna ---------- */}
        <section className="services plane-lil" id="uslugi" aria-labelledby="c1v-services">
          <div className="wrap">
            <div className="head head--split">
              <h2 id="c1v-services" className="h2">
                {services.title}
              </h2>
              <p className="lede">{services.lede}</p>
            </div>
            <ol className="service-list">
              {services.items.map((item, i) => (
                <li key={item.title} data-reveal>
                  <span className="svc-no" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </li>
              ))}
            </ol>
            <div className="services-close">
              <p>{services.closing}</p>
              <button type="button" className="btn btn-ink" onClick={openContact}>
                {cta.primaryAlt}
              </button>
            </div>
          </div>
        </section>

        {/* ---------- PROCES ---------- */}
        <section className="process" id="jak-pracuje" aria-labelledby="c1v-process">
          <div className="wrap">
            <div className="head">
              <p className="label">{process.eyebrow}</p>
              <h2 id="c1v-process" className="h2">
                {process.title}
              </h2>
              <p className="lede">{process.lede}</p>
            </div>
            <ol className="steps">
              {process.steps.map((step, i) => (
                <li key={step.title} className="step" data-reveal style={{ transitionDelay: `${i * 100}ms` }}>
                  <StepArt step={idx[i]} />
                  <h3>
                    <span className="step-no">{i + 1}</span>
                    {step.title}
                  </h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
            <p className="process-close">{process.closing}</p>
          </div>
        </section>

        {/* ---------- O MNIE: śliwkowa płaszczyzna ---------- */}
        <section className="about plane-plum" id="o-mnie" aria-labelledby="c1v-about">
          <div className="wrap about-grid">
            <div className="about-portrait">
              <span className="cut cut-ver" aria-hidden="true" />
              <span className="cut cut-vio" aria-hidden="true" />
              <img src={photos.portrait.src} alt={photos.portrait.alt} width={1080} height={1350} loading="lazy" />
            </div>
            <div className="about-copy">
              <p className="label label--on-dark">{about.eyebrow}</p>
              <h2 id="c1v-about" className="h2">
                {about.title}
              </h2>
              <p>
                <strong>Nazywam się Ela Chabko.</strong> {about.paragraphs[0].replace("Nazywam się Ela Chabko. ", "")}
              </p>
              <p>{about.paragraphs[2]}</p>
            </div>
          </div>
          <div className="wrap">
            <dl className="stats">
              {stats.map((s, i) => (
                <div key={s.label} className="stat" data-reveal style={{ transitionDelay: `${i * 120}ms` }}>
                  <dd>{s.value}</dd>
                  <dt>
                    {s.label}
                    <span>{s.hint}</span>
                  </dt>
                </div>
              ))}
            </dl>
            <p className="about-statement">{about.statement}</p>
          </div>
        </section>

        {/* ---------- DLA KOGO + CO ZYSKUJESZ (skrót) ---------- */}
        <section className="who" aria-labelledby="c1v-who">
          <div className="wrap">
            <div className="head">
              <p className="label">{forWhom.eyebrow}</p>
              <h2 id="c1v-who" className="h2">
                {forWhom.title}
              </h2>
            </div>
            <ul className="who-grid">
              {forWhom.situations.map((s) => (
                <li key={s.title} data-reveal>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </li>
              ))}
            </ul>
            <div className="gains">
              <h3 className="gains-h">{benefits.title}</h3>
              <ul>
                {benefits.items.map((b) => (
                  <li key={b.title}>
                    <strong>{b.title}.</strong> {b.description}
                  </li>
                ))}
              </ul>
            </div>
            <p className="poster-line">{benefits.closing}</p>
          </div>
        </section>

        {/* ---------- KONTAKT: cynobrowy plakat ---------- */}
        <section className="contact" aria-labelledby="c1v-contact" data-cta-end>
          <div className="wrap contact-grid">
            <div>
              <p className="label label--on-ver">{contact.eyebrow}</p>
              <h2 id="c1v-contact" className="contact-title">
                {contact.title}
              </h2>
              <p className="contact-lede">{contact.lede}</p>
              <div className="hero-cta">
                <button type="button" className="btn btn-ink btn-lg" onClick={openContact}>
                  {contact.cta}
                </button>
                <p className="note">{contact.note}</p>
              </div>
            </div>
            <NextStepArt />
          </div>
        </section>
      </main>

      <footer className="foot" data-cta-end>
        <div className="wrap foot-grid">
          <div className="foot-brand">
            <img src={brand.logoNav} alt="" width={52} height={52} />
            <p>
              <strong>{brand.name}</strong>
              <br />
              {brand.person}, {brand.role}
            </p>
            <a className="text-link text-link--on-dark" href={brand.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
          <div className="foot-certs">
            <h2 className="foot-h">{certificates.title}</h2>
            <ul>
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
                <img key={b.alt} src={b.src} alt={b.alt} width={76} height={76} loading="lazy" />
              ))}
            </div>
          </div>
          <div className="foot-legal">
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

      <StickyCta label={cta.primaryAlt} />
    </div>
  );
}
