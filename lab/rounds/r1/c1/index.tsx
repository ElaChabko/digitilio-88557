import { useState } from "react";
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
import { GrowthDots, NextStepArt, ProblemIcon, ServiceIcon, SieveArt, StepArt } from "./art";
import "./style.css";

type Growth = Extract<CaseStudySection, { type: "growth" }>;
const growth = caseStudy?.sections.find((s): s is Growth => s.type === "growth");
const toNum = (v: string) => Number(v.replace(/\s/g, ""));
const maxFollowers = growth ? Math.max(...growth.items.map((i) => toNum(i.to))) : 1;
const extraResults = caseStudy?.results.filter((r) => !r.value.includes("→")).slice(0, 2) ?? [];

const idx = [0, 1, 2, 3] as const;

export default function SitoHome() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="c1">
      <a className="skip" href="#tresc">
        Przejdź do treści
      </a>

      <header className="nav">
        <div className="wrap nav-row">
          <a className="nav-logo" href="#top" aria-label="Digitilio – strona główna">
            <img src={brand.logoNav} alt="" width={44} height={44} />
            <span>{brand.name}</span>
          </a>
          <nav aria-label="Główna" className={menuOpen ? "nav-links is-open" : "nav-links"} id="c1-menu">
            {nav.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
            <a href={languageLink.href} lang="en" className="nav-lang">
              {languageLink.label}
            </a>
          </nav>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-controls="c1-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? "Zamknij" : "Menu"}
          </button>
          <button type="button" className="btn btn-ink nav-cta" onClick={openContact}>
            {cta.nav}
          </button>
        </div>
      </header>

      <main id="tresc">
        {/* ---------------- HERO: plakat ---------------- */}
        <section className="hero" id="top" aria-labelledby="c1-h1">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <h1 id="c1-h1">
                <span className="h1-lead">{hero.titleLead}</span>
                <span className="h1-main">{hero.titleAccent}</span>
              </h1>
              <p className="hero-lede">{hero.lede}</p>
              <div className="hero-cta">
                <button type="button" className="btn btn-sun btn-lg" onClick={openContact}>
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

        {/* ---------------- DOWODY od razu: logotypy + cytaty ---------------- */}
        <section className="proof" aria-labelledby="c1-proof">
          <div className="wrap">
            <h2 id="c1-proof" className="kicker">
              Referencje
            </h2>
            <ul className="quotes">
              {references.map((ref) => (
                <li key={ref.id} className="quote">
                  <span className="quote-logo">
                    <img src={ref.logo} alt={ref.company} loading="lazy" />
                  </span>
                  <blockquote>
                    <p>„{ref.quote}”</p>
                  </blockquote>
                  <p className="quote-who">
                    <strong>{ref.author}</strong>
                    <span>{ref.position}</span>
                  </p>
                  <a className="text-link" href={ref.letterImage} target="_blank" rel="noreferrer">
                    Zobacz list referencyjny
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------------- PROBLEM ---------------- */}
        <section className="problem" aria-labelledby="c1-problem">
          <div className="wrap">
            <div className="section-head">
              <p className="kicker" aria-hidden="true">
                {problem.eyebrow}
              </p>
              <h2 id="c1-problem" className="h2">
                {problem.title}
              </h2>
              <p className="lede">{problem.lede}</p>
            </div>
            <ul className="problem-grid">
              {problem.items.map((item, i) => (
                <li key={item.title} className="problem-item">
                  <ProblemIcon kind={idx[i]} />
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------------- USŁUGI: ciemna płaszczyzna ---------------- */}
        <section className="services plane" id="uslugi" aria-labelledby="c1-services">
          <div className="wrap">
            <div className="section-head section-head--split">
              <h2 id="c1-services" className="h2">
                {services.title}
              </h2>
              <p className="lede">{services.lede}</p>
            </div>
            <ul className="service-grid">
              {services.items.map((item, i) => (
                <li key={item.title} className="service">
                  <ServiceIcon kind={idx[i]} />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="services-close">
              <p>{services.closing}</p>
              <button type="button" className="btn btn-sun" onClick={openContact}>
                {cta.primaryAlt}
              </button>
            </div>
          </div>
        </section>

        {/* ---------------- PROCES ---------------- */}
        <section className="process" id="jak-pracuje" aria-labelledby="c1-process">
          <div className="wrap">
            <div className="section-head">
              <p className="kicker" aria-hidden="true">
                {process.eyebrow}
              </p>
              <h2 id="c1-process" className="h2">
                {process.title}
              </h2>
              <p className="lede">{process.lede}</p>
            </div>
            <ol className="steps">
              {process.steps.map((step, i) => (
                <li key={step.title} className="step">
                  <StepArt step={idx[i]} />
                  <span className="step-no" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
            <p className="process-close">{process.closing}</p>
          </div>
        </section>

        {/* ---------------- CASE STUDY: koła proporcjonalne do danych ---------------- */}
        {caseStudy && growth && (
          <section className="case" aria-labelledby="c1-case">
            <div className="wrap case-grid">
              <div className="case-copy">
                <p className="kicker">Case study</p>
                <h2 id="c1-case" className="h3-big">
                  {caseStudy.title}
                </h2>
                <p className="case-meta">
                  {caseStudy.industry}
                  <br />
                  {caseStudy.period}
                </p>
                <dl className="case-extra">
                  {extraResults.map((r) => (
                    <div key={r.label}>
                      <dt>{r.label}</dt>
                      <dd>{r.value}</dd>
                    </div>
                  ))}
                </dl>
                <a className="text-link" href={caseStudyHref}>
                  Czytaj case study
                </a>
              </div>
              <div className="case-figs">
                {growth.items.map((g) => (
                  <figure key={g.name} className="case-fig">
                    <GrowthDots from={toNum(g.from)} to={toNum(g.to)} max={maxFollowers} />
                    <figcaption>
                      <span className="case-num">
                        {g.from} <span aria-label="do">→</span> {g.to}
                      </span>
                      <span className="case-lab">
                        {g.name}, obserwujący
                        <br />
                        {g.period}
                      </span>
                    </figcaption>
                  </figure>
                ))}
                <p className="case-note">Pola kół są proporcjonalne do liczby obserwujących.</p>
              </div>
            </div>
          </section>
        )}

        {/* ---------------- O MNIE ---------------- */}
        <section className="about" id="o-mnie" aria-labelledby="c1-about">
          <div className="wrap about-grid">
            <div className="about-portrait">
              <span className="disc disc-sun" aria-hidden="true" />
              <span className="disc disc-photo">
                <img src={photos.portrait.src} alt={photos.portrait.alt} width={1080} height={1350} loading="lazy" />
              </span>
            </div>
            <div className="about-copy">
              <p className="kicker" aria-hidden="true">
                {about.eyebrow}
              </p>
              <h2 id="c1-about" className="h2">
                {about.title}
              </h2>
              <p className="about-first">
                <strong>Nazywam się Ela Chabko.</strong> {about.paragraphs[0].replace("Nazywam się Ela Chabko. ", "")}
              </p>
              <p>{about.paragraphs[1]}</p>
              <p>{about.paragraphs[2]}</p>
            </div>
          </div>
          <div className="wrap">
            <dl className="stats">
              {stats.map((s) => (
                <div key={s.label} className="stat">
                  <dt>
                    {s.label}
                    <span>{s.hint}</span>
                  </dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
            <div className="about-statement">
              <p>{about.statement}</p>
              <button type="button" className="btn btn-ink" onClick={openContact}>
                {about.cta}
              </button>
            </div>
          </div>
        </section>

        {/* ---------------- DLA KOGO + CO ZYSKUJESZ ---------------- */}
        <section className="who" aria-labelledby="c1-who">
          <div className="wrap">
            <div className="section-head">
              <p className="kicker" aria-hidden="true">
                {forWhom.eyebrow}
              </p>
              <h2 id="c1-who" className="h2">
                {forWhom.title}
              </h2>
              <p className="lede">{forWhom.lede}</p>
            </div>
            <ul className="who-grid">
              {forWhom.situations.map((s) => (
                <li key={s.title}>
                  <span className="tag">{s.eyebrow}</span>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="gains plane" aria-labelledby="c1-gains">
          <div className="wrap">
            <div className="section-head section-head--split">
              <h2 id="c1-gains" className="h2">
                {benefits.title}
              </h2>
              <p className="lede">{benefits.lede}</p>
            </div>
            <ul className="gain-list">
              {benefits.items.map((b) => (
                <li key={b.title}>
                  <h3>{b.title}</h3>
                  <p>{b.description}</p>
                </li>
              ))}
            </ul>
            <p className="gains-close">{benefits.closing}</p>
          </div>
        </section>

        {/* ---------------- KONTAKT: żółty plakat ---------------- */}
        <section className="contact" aria-labelledby="c1-contact">
          <div className="wrap contact-grid">
            <div>
              <p className="kicker kicker--on-sun">{contact.eyebrow}</p>
              <h2 id="c1-contact" className="contact-title">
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

      <footer className="foot plane">
        <div className="wrap foot-grid">
          <div className="foot-brand">
            <img src={brand.logoNav} alt="" width={56} height={56} />
            <p>
              <strong>{brand.name}</strong>
              <br />
              {brand.person}, {brand.role}
            </p>
            <a className="text-link" href={brand.linkedin} target="_blank" rel="noreferrer">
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
                <img key={b.alt} src={b.src} alt={b.alt} width={84} height={84} loading="lazy" />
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
    </div>
  );
}
