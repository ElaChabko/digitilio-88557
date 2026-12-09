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
import { ClimbArt, ElevationProfile, HeroMap, LegendSymbol, TrailSymbol } from "./art";
import { StickyCta, useReveal } from "./lib";
import "./style.css";

type Sec<T extends CaseStudySection["type"]> = Extract<CaseStudySection, { type: T }>;
const sections = caseStudy?.sections ?? [];
const growth = sections.find((s): s is Sec<"growth"> => s.type === "growth");
type Decision = Sec<"decision" | "comparison">;
const decisions = sections
  .filter((s): s is Decision => (s.type === "decision" || s.type === "comparison") && Boolean(s.number))
  .map((s) => ({ n: s.number, title: s.title.replace(/^Decyzja \d+:\s*/, "") }));
const toNum = (v: string) => Number(v.replace(/\s/g, ""));
const result = (needle: string) => caseStudy?.results.find((r) => r.value.includes(needle));
const cost = result("zł");
const visits = result("2335");

const idx = [0, 1, 2, 3] as const;
/** Etykiety na mapie – wycięte z tytułu strony. */
const mapLabels: [string, string] = ["przypadkowe działania", "dobre decyzje"];

export default function MapaJasna() {
  const [menuOpen, setMenuOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  useReveal(root);

  return (
    <div className="c4m" ref={root}>
      <a className="skip" href="#tresc">
        Przejdź do treści
      </a>

      <header className="nav">
        <div className="wrap nav-row">
          <a className="nav-logo" href="#top" aria-label="Digitilio – strona główna">
            <img src={brand.logoNav} alt="" width={40} height={40} />
            <span>{brand.name}</span>
          </a>
          <nav aria-label="Główna" className={menuOpen ? "nav-links is-open" : "nav-links"} id="c4-menu">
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
            aria-controls="c4-menu"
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
        {/* ---------- HERO: mapa jest pierwszym ekranem ---------- */}
        <section className="hero" id="top" aria-labelledby="c4-h1">
          <HeroMap labels={mapLabels} />
          <div className="wrap hero-copy">
            <h1 id="c4-h1">
              <span className="h1-lead">{hero.titleLead}</span>
              <span className="h1-main">{hero.titleAccent}</span>
            </h1>
            <div className="cta-row">
              <button type="button" className="btn btn-rose btn-lg" onClick={openContact} data-cta-start>
                {hero.cta}
              </button>
              <p className="note">{hero.note}</p>
            </div>
          </div>
        </section>

        {/* ---------- REFERENCJE ---------- */}
        <section className="refs" aria-labelledby="c4-refs">
          <div className="wrap">
            <h2 id="c4-refs" className="label">
              Referencje
            </h2>
            <ul className="ref-list">
              {references.map((r, i) => (
                <li key={r.id} className="ref" data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
                  <span className="pin" aria-hidden="true">
                    <span>{String.fromCharCode(65 + i)}</span>
                  </span>
                  <blockquote>
                    <p>{r.quote}</p>
                  </blockquote>
                  <div className="ref-foot">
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

        {/* ---------- CASE STUDY: profil wysokości + trasa decyzji ---------- */}
        {caseStudy && growth && (
          <section className="case" aria-labelledby="c4-case">
            <div className="wrap">
              <div className="case-head">
                <p className="label label--light">Case study</p>
                <h2 id="c4-case" className="h2">
                  {caseStudy.title}
                </h2>
                <p className="case-meta">
                  {caseStudy.industry}
                  <br />
                  {caseStudy.period}
                </p>
              </div>
              <figure className="profile-fig" data-reveal>
                <ElevationProfile
                  items={growth.items.map((g) => ({
                    name: g.name,
                    from: toNum(g.from),
                    to: toNum(g.to),
                    fromLabel: g.from,
                    toLabel: g.to,
                  }))}
                />
                <figcaption>
                  Obserwujący, {growth.items[0].period}. Wysokości są proporcjonalne do liczby obserwujących.
                </figcaption>
              </figure>
              <div className="case-bottom">
                <ol className="waypoints">
                  {decisions.map((d) => (
                    <li key={d.n}>
                      <span className="wp" aria-hidden="true">
                        {Number(d.n)}
                      </span>
                      <span className="sr-only">Decyzja {Number(d.n)}: </span>
                      {d.title}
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
              </div>
              <a className="link link--light" href={caseStudyHref}>
                Czytaj case study
              </a>
            </div>
          </section>
        )}

        {/* ---------- PROBLEM jako legenda terenu ---------- */}
        <section className="problem" aria-labelledby="c4-problem">
          <div className="wrap problem-grid">
            <div className="head">
              <p className="label">{problem.eyebrow}</p>
              <h2 id="c4-problem" className="h2">
                {problem.title}
              </h2>
              <p className="lede">{problem.lede}</p>
            </div>
            <div className="legend">
              <p className="legend-title">Legenda</p>
              <ul>
                {problem.items.map((p, i) => (
                  <li key={p.title} data-reveal>
                    <LegendSymbol kind={idx[i]} />
                    <div>
                      <h3>{p.title}</h3>
                      <p>{p.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ---------- USŁUGI jako rodzaje tras ---------- */}
        <section className="services" id="uslugi" aria-labelledby="c4-services">
          <div className="wrap">
            <div className="head head--wide">
              <p className="label">{services.eyebrow}</p>
              <h2 id="c4-services" className="h2">
                {services.title}
              </h2>
              <p className="lede">{services.lede}</p>
            </div>
            <ul className="svc">
              {services.items.map((s, i) => (
                <li key={s.title} data-reveal>
                  <TrailSymbol kind={idx[i]} />
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </li>
              ))}
            </ul>
            <p className="closing">{services.closing}</p>
          </div>
        </section>

        {/* ---------- PROCES jako podejście ---------- */}
        <section className="process" id="jak-pracuje" aria-labelledby="c4-process">
          <div className="wrap">
            <div className="head head--wide">
              <p className="label">{process.eyebrow}</p>
              <h2 id="c4-process" className="h2">
                {process.title}
              </h2>
              <p className="lede">{process.lede}</p>
            </div>
            <div className="climb-wrap" data-reveal>
              <ClimbArt />
            </div>
            <ol className="steps">
              {process.steps.map((s, i) => (
                <li key={s.title}>
                  <span className="step-no">{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </li>
              ))}
            </ol>
            <p className="closing">{process.closing}</p>
          </div>
        </section>

        {/* ---------- O MNIE ---------- */}
        <section className="about" id="o-mnie" aria-labelledby="c4-about">
          <div className="wrap about-grid">
            <figure className="about-photo">
              <img src={photos.desk.src} alt={photos.desk.alt} width={832} height={1248} loading="lazy" />
            </figure>
            <div className="about-copy">
              <p className="label">{about.eyebrow}</p>
              <h2 id="c4-about" className="h2">
                {about.title}
              </h2>
              <p>
                <strong>Nazywam się Ela Chabko.</strong> {about.paragraphs[0].replace("Nazywam się Ela Chabko. ", "")}
              </p>
              <p>{about.paragraphs[2]}</p>
              <dl className="stats">
                {stats.map((s) => (
                  <div key={s.label}>
                    <dd>
                      <span className="tri" aria-hidden="true" />
                      {s.value}
                    </dd>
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
            <p className="statement">{about.statement}</p>
          </div>
        </section>

        {/* ---------- DLA KOGO + CO ZYSKUJESZ ---------- */}
        <section className="who" aria-labelledby="c4-who">
          <div className="wrap">
            <div className="head head--wide">
              <p className="label">{forWhom.eyebrow}</p>
              <h2 id="c4-who" className="h2">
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
              <p>{benefits.lede}</p>
              <p className="gains-close">{benefits.closing}</p>
            </div>
          </div>
        </section>

        {/* ---------- KONTAKT: szczyt ---------- */}
        <section className="contact" aria-labelledby="c4-contact" data-cta-end>
          <div className="wrap contact-in">
            <p className="label label--light">{contact.eyebrow}</p>
            <h2 id="c4-contact" className="contact-title">
              {contact.title}
            </h2>
            <p className="contact-lede">{contact.lede}</p>
            <div className="cta-row">
              <button type="button" className="btn btn-rose btn-lg" onClick={openContact}>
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
