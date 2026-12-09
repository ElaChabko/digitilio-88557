import { useRef, useState } from "react";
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
import { CutShape, TornBars, torn } from "./art";
import { StickyCta, useReveal } from "./lib";
import "./style.css";

type Sec<T extends CaseStudySection["type"]> = Extract<CaseStudySection, { type: T }>;
const sections = caseStudy?.sections ?? [];
const growth = sections.find((s): s is Sec<"growth"> => s.type === "growth");
const comparison = sections.find((s): s is Sec<"comparison"> => s.type === "comparison");
const toNum = (v: string) => Number(v.replace(/\s/g, ""));
const maxFollowers = growth ? Math.max(...growth.items.map((i) => toNum(i.to))) : 1;
const cost = caseStudy?.results.find((r) => r.value.includes("zł"));
const views = caseStudy?.results.find((r) => r.value.includes("mln"));

const idx = [0, 1, 2, 3] as const;
const tilt = [-1.6, 1.2, -0.6];

export default function Kolaz() {
  const [menuOpen, setMenuOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  useReveal(root);

  return (
    <div className="c6k" ref={root}>
      <a className="skip" href="#tresc">
        Przejdź do treści
      </a>

      <header className="nav">
        <div className="wrap nav-row">
          <a className="nav-logo" href="#top" aria-label="Digitilio – strona główna">
            <img src={brand.logoNav} alt="" width={40} height={40} />
            <span>{brand.name}</span>
          </a>
          <nav aria-label="Główna" className={menuOpen ? "nav-links is-open" : "nav-links"} id="c6-menu">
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
            aria-controls="c6-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? "Zamknij" : "Menu"}
          </button>
          <button type="button" className="btn btn-lime nav-cta" onClick={openContact}>
            {cta.nav}
          </button>
        </div>
      </header>

      <main id="tresc">
        {/* ---------- HERO: kolaż z portretem ---------- */}
        <section className="hero" id="top" aria-labelledby="c6-h1">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <h1 id="c6-h1">
                <span className="h1-lead" style={torn(3, { top: 5, bottom: 5, left: 4, right: 4 })}>
                  {hero.titleLead}
                </span>
                <span className="h1-main">{hero.titleAccent}</span>
              </h1>
              <div className="cta-row">
                <button type="button" className="btn btn-lime btn-lg" onClick={openContact} data-cta-start>
                  {hero.cta}
                </button>
                <p className="note">{hero.note}</p>
              </div>
            </div>
            <div className="hero-collage">
              <span className="paper paper-lilac" style={torn(11, { top: 10, right: 10, bottom: 10, left: 10 })} aria-hidden="true" />
              <span className="halftone" aria-hidden="true" />
              <span className="disc-lime" aria-hidden="true" />
              <img
                className="portrait"
                src={photos.portrait.src}
                alt={photos.portrait.alt}
                width={photos.portrait.width}
                height={photos.portrait.height}
              />
              <span className="strip strip-white" style={torn(21, { top: 4, bottom: 4, left: 3, right: 3 })} aria-hidden="true">
                {brand.person}
              </span>
            </div>
          </div>
        </section>

        {/* ---------- REFERENCJE: wycinki ---------- */}
        <section className="refs" aria-labelledby="c6-refs">
          <div className="wrap">
            <h2 id="c6-refs" className="sec-h">
              Referencje
            </h2>
            <ul className="clips">
              {references.map((r, i) => (
                <li
                  key={r.id}
                  className="clip"
                  data-reveal
                  style={{ ...torn(40 + i * 7, { top: 8, bottom: 8, left: 0, right: 0 }), ["--tilt" as string]: `${tilt[i]}deg` }}
                >
                  <img className="clip-logo" src={r.logo} alt={r.company} loading="lazy" />
                  <blockquote>
                    <p>„{r.quote}”</p>
                  </blockquote>
                  <p className="clip-who">
                    <strong>{r.author}</strong>
                    <span>{r.position}</span>
                  </p>
                  <a className="link" href={r.letterImage} target="_blank" rel="noreferrer">
                    Zobacz list referencyjny
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- CASE STUDY: paski darte z papieru ---------- */}
        {caseStudy && growth && (
          <section className="case" aria-labelledby="c6-case">
            <div className="wrap">
              <div className="case-head">
                <p className="kicker">Case study</p>
                <h2 id="c6-case" className="h2">
                  {caseStudy.title}
                </h2>
                <p className="case-meta">
                  {caseStudy.industry}
                  <br />
                  {caseStudy.period}
                </p>
              </div>
              <div className="case-rows">
                {growth.items.map((g, i) => (
                  <figure key={g.name} className="case-row" data-reveal>
                    <figcaption>
                      <span className="cr-name">{g.name}</span>
                      <span className="cr-num">
                        {g.from} <span aria-label="do">→</span> {g.to}
                      </span>
                      <span className="cr-lab">obserwujących</span>
                    </figcaption>
                    <TornBars from={toNum(g.from)} to={toNum(g.to)} max={maxFollowers} seed={70 + i * 13} />
                  </figure>
                ))}
                <p className="case-note">Długości pasków są proporcjonalne do liczby obserwujących (jedna skala).</p>
              </div>
              <div className="case-cuts">
                {[cost, views].filter(Boolean).map((r, i) => (
                  <div key={r!.label} className={`cut-tag cut-tag-${i}`} style={torn(90 + i, { top: 6, bottom: 6, left: 5, right: 5 })} data-reveal>
                    <p className="ct-val">{r!.value}</p>
                    <p>{r!.label}</p>
                  </div>
                ))}
                {comparison?.statement && <p className="case-statement">{comparison.statement}</p>}
              </div>
              <a className="link link-strong" href={caseStudyHref}>
                Czytaj case study
              </a>
            </div>
          </section>
        )}

        {/* ---------- PROBLEM ---------- */}
        <section className="problem" aria-labelledby="c6-problem">
          <div className="wrap problem-grid">
            <div className="head">
              <p className="kicker">{problem.eyebrow}</p>
              <h2 id="c6-problem" className="h2">
                {problem.title}
              </h2>
              <p className="lede">{problem.lede}</p>
            </div>
            <ul className="problem-list">
              {problem.items.map((p) => (
                <li key={p.title} data-reveal>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- USŁUGI: fioletowy arkusz ze zdjęciem ---------- */}
        <section className="services" id="uslugi" aria-labelledby="c6-services">
          <div className="wrap services-grid">
            <div className="svc-collage" aria-hidden="true">
              <span className="paper paper-lime" style={torn(55, { top: 9, right: 9, bottom: 9, left: 9 })} />
              <span className="desk" style={torn(57, { top: 8, right: 8, bottom: 8, left: 8 })}>
                <img src={photos.desk.src} alt="" width={832} height={1248} loading="lazy" />
              </span>
            </div>
            <div>
              <p className="kicker kicker--lime">{services.eyebrow}</p>
              <h2 id="c6-services" className="h2">
                {services.title}
              </h2>
              <p className="lede">{services.lede}</p>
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
              <p className="svc-close">{services.closing}</p>
            </div>
          </div>
        </section>

        {/* ---------- PROCES ---------- */}
        <section className="process" id="jak-pracuje" aria-labelledby="c6-process">
          <div className="wrap">
            <div className="head">
              <p className="kicker">{process.eyebrow}</p>
              <h2 id="c6-process" className="h2">
                {process.title}
              </h2>
              <p className="lede">{process.lede}</p>
            </div>
            <ol className="steps">
              {process.steps.map((s, i) => (
                <li key={s.title} data-reveal>
                  <CutShape kind={idx[i]} />
                  <h3>
                    <span className="step-no">{i + 1}</span> {s.title}
                  </h3>
                  <p>{s.description}</p>
                </li>
              ))}
            </ol>
            <p className="pull">{process.closing}</p>
          </div>
        </section>

        {/* ---------- O MNIE ---------- */}
        <section className="about" id="o-mnie" aria-labelledby="c6-about">
          <div className="wrap about-grid">
            <div className="about-collage">
              <span className="paper paper-vio" style={torn(61, { top: 10, right: 10, bottom: 10, left: 10 })} aria-hidden="true" />
              <span className="about-photo" style={torn(63, { top: 7, right: 7, bottom: 7, left: 7 })}>
                <img src={photos.about.src} alt={photos.about.alt} width={1080} height={1080} loading="lazy" />
              </span>
            </div>
            <div className="about-copy">
              <p className="kicker">{about.eyebrow}</p>
              <h2 id="c6-about" className="h2">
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
                <div key={s.label} className={`stat stat-${i}`} style={torn(70 + i, { top: 6, bottom: 6, left: 4, right: 4 })} data-reveal>
                  <dd>{s.value}</dd>
                  <dt>
                    {s.label}
                    <span>{s.hint}</span>
                  </dt>
                </div>
              ))}
            </dl>
            <p className="pull pull--vio">{about.statement}</p>
          </div>
        </section>

        {/* ---------- DLA KOGO + CO ZYSKUJESZ ---------- */}
        <section className="who" aria-labelledby="c6-who">
          <div className="wrap">
            <div className="head">
              <p className="kicker">{forWhom.eyebrow}</p>
              <h2 id="c6-who" className="h2">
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
            <p className="callout" style={torn(81, { top: 8, bottom: 8, left: 0, right: 0 })}>
              {forWhom.callout.title}
            </p>
            <p className="who-close">{benefits.closing}</p>
          </div>
        </section>

        {/* ---------- BAZA WIEDZY: wycinki okładek ---------- */}
        {articles.length > 0 && (
          <section className="reads" aria-labelledby="c6-reads">
            <div className="wrap">
              <h2 id="c6-reads" className="sec-h">
                Baza wiedzy
              </h2>
              <ul className="read-list">
                {articles.slice(0, 3).map((a, i) => (
                  <li key={a.slug} className="read" data-reveal>
                    <span className="read-img" style={torn(100 + i, { top: 6, right: 6, bottom: 6, left: 6 })}>
                      <img src={a.image} alt="" loading="lazy" />
                    </span>
                    <h3>
                      <a href={a.href}>{a.title}</a>
                    </h3>
                    <p className="read-meta">
                      {a.category}, {a.readTime}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* ---------- KONTAKT ---------- */}
        <section className="contact" aria-labelledby="c6-contact" data-cta-end>
          <span className="contact-edge" style={torn(120, { top: 0, bottom: 12, left: 0, right: 0 })} aria-hidden="true" />
          <div className="wrap contact-in">
            <p className="kicker kicker--ink">{contact.eyebrow}</p>
            <h2 id="c6-contact" className="contact-title">
              {contact.title}
            </h2>
            <p className="contact-lede">{contact.lede}</p>
            <div className="cta-row">
              <button type="button" className="btn btn-vio btn-lg" onClick={openContact}>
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
