import { useRef, useState, type KeyboardEvent } from "react";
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
import { DriftArt, GatherArt, GrowthBars, PathArt, StepsArt } from "./art";
import { StickyCta, useReveal } from "./lib";
import "./style.css";

type Growth = Extract<CaseStudySection, { type: "growth" }>;
const growth = caseStudy?.sections.find((s): s is Growth => s.type === "growth");
const toNum = (v: string) => Number(v.replace(/\s/g, ""));
const maxFollowers = growth ? Math.max(...growth.items.map((i) => toNum(i.to))) : 1;
const result = (needle: string) => caseStudy?.results.find((r) => r.value.includes(needle));
const cost = result("zł");
const visits = result("2335");

/** Plansza referencji: jeden cytat na ekranie, logotypy jako zakładki. */
function Quotes() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (active + (e.key === "ArrowRight" ? 1 : references.length - 1)) % references.length;
    setActive(next);
    tabs.current[next]?.focus();
  };
  const ref = references[active];
  return (
    <div className="quotes">
      <div className="quote-tabs" role="tablist" aria-label="Referencje Klientów" onKeyDown={onKey}>
        {references.map((r, i) => (
          <button
            key={r.id}
            ref={(el) => (tabs.current[i] = el)}
            type="button"
            role="tab"
            id={`c2-tab-${r.id}`}
            aria-selected={i === active}
            aria-controls="c2-quote-panel"
            tabIndex={i === active ? 0 : -1}
            className="quote-tab"
            onClick={() => setActive(i)}
          >
            <img src={r.logo} alt={r.company} />
          </button>
        ))}
      </div>
      <div className="quote-panel" role="tabpanel" id="c2-quote-panel" aria-labelledby={`c2-tab-${ref.id}`} key={ref.id}>
        <blockquote>
          <p className="quote-text">„{ref.quote}”</p>
        </blockquote>
        <p className="quote-who">
          <strong>{ref.author}</strong>
          <span>{ref.position}</span>
        </p>
        <a className="link" href={ref.letterImage} target="_blank" rel="noreferrer">
          Zobacz list referencyjny
        </a>
      </div>
    </div>
  );
}

export default function Plansze() {
  const [menuOpen, setMenuOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  useReveal(root);

  return (
    <div className="c2p" ref={root}>
      <a className="skip" href="#tresc">
        Przejdź do treści
      </a>

      <header className="nav">
        <div className="wrap nav-row">
          <a className="nav-logo" href="#top" aria-label="Digitilio – strona główna">
            <img src={brand.logoNav} alt="" width={40} height={40} />
            <span>{brand.name}</span>
          </a>
          <nav aria-label="Główna" className={menuOpen ? "nav-links is-open" : "nav-links"} id="c2-menu">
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
            onClick={() => setMenuOpen((x) => !x)}
          >
            {menuOpen ? "Zamknij" : "Menu"}
          </button>
          <button type="button" className="btn btn-sun nav-cta" onClick={openContact}>
            {cta.nav}
          </button>
        </div>
      </header>

      <main id="tresc">
        {/* 1. Ultrafiolet: obietnica */}
        <section className="plate p-uv hero" id="top" aria-labelledby="c2-h1">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <h1 id="c2-h1">
                <span className="h1-lead">{hero.titleLead}</span>
                <span className="h1-main">{hero.titleAccent}</span>
              </h1>
              <div className="cta-row">
                <button type="button" className="btn btn-sun btn-lg" onClick={openContact} data-cta-start>
                  {hero.cta}
                </button>
                <p className="note">{hero.note}</p>
              </div>
            </div>
            <GatherArt />
          </div>
        </section>

        {/* 2. Liliowa: referencje */}
        <section className="plate p-lil refs" aria-labelledby="c2-refs" data-reveal>
          <div className="wrap">
            <h2 id="c2-refs" className="plate-label">
              Referencje
            </h2>
            <Quotes />
          </div>
        </section>

        {/* 3. Szafran: case study w jednej liczbie */}
        {caseStudy && growth && (
          <section className="plate p-sun case" aria-labelledby="c2-case" data-reveal>
            <div className="wrap">
              <p className="plate-label">Case study Meta Ads, {caseStudy.industry}</p>
              <h2 id="c2-case" className="giant">
                {growth.items[0].from}
                <span className="arrow" aria-label="do">
                  →
                </span>
                {growth.items[0].to}
              </h2>
              <p className="case-sub">obserwujących na Facebooku, {growth.items[0].period}</p>
              <GrowthBars from={toNum(growth.items[0].from)} to={toNum(growth.items[0].to)} max={maxFollowers} />
              <div className="case-row">
                <div>
                  <p className="mid">
                    {growth.items[1].from} → {growth.items[1].to}
                  </p>
                  <p>obserwujących na Instagramie</p>
                  <GrowthBars from={toNum(growth.items[1].from)} to={toNum(growth.items[1].to)} max={maxFollowers} />
                </div>
                {cost && (
                  <div>
                    <p className="mid">{cost.value}</p>
                    <p>{cost.label}</p>
                  </div>
                )}
                {visits && (
                  <div>
                    <p className="mid">{visits.value}</p>
                    <p>{visits.label}</p>
                  </div>
                )}
              </div>
              <p className="case-foot">
                <span>Długości pasów są proporcjonalne do liczby obserwujących.</span>
                <a className="link" href={caseStudyHref}>
                  Czytaj case study
                </a>
              </p>
            </div>
          </section>
        )}

        {/* 4. Atrament: problem */}
        <section className="plate p-ink problem" aria-labelledby="c2-problem" data-reveal>
          <div className="wrap split">
            <div>
              <p className="plate-label">{problem.eyebrow}</p>
              <h2 id="c2-problem" className="big">
                {problem.title}
              </h2>
              <ul className="short-list">
                {problem.items.map((i) => (
                  <li key={i.title}>{i.title}</li>
                ))}
              </ul>
            </div>
            <DriftArt />
          </div>
        </section>

        {/* 5. Biel fioletu: usługi */}
        <section className="plate p-pale services" id="uslugi" aria-labelledby="c2-services" data-reveal>
          <div className="wrap">
            <p className="plate-label">{services.eyebrow}</p>
            <h2 id="c2-services" className="big">
              {services.title}
            </h2>
            <ol className="svc">
              {services.items.map((s, i) => (
                <li key={s.title}>
                  <details>
                    <summary>
                      <span className="svc-no" aria-hidden="true">
                        {i + 1}
                      </span>
                      <span className="svc-title">{s.title}</span>
                      <span className="svc-plus" aria-hidden="true" />
                    </summary>
                    <p>{s.description}</p>
                  </details>
                </li>
              ))}
            </ol>
            <p className="plate-foot">{services.closing}</p>
          </div>
        </section>

        {/* 6. Śliwka: proces */}
        <section className="plate p-plum process" id="jak-pracuje" aria-labelledby="c2-process" data-reveal>
          <div className="wrap">
            <p className="plate-label">{process.eyebrow}</p>
            <h2 id="c2-process" className="big">
              {process.title}
            </h2>
            <PathArt />
            <ol className="steps">
              {process.steps.map((s, i) => (
                <li key={s.title}>
                  <span className="step-no" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3>{s.title}</h3>
                  <p>{s.description.split(". ")[0]}.</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 7. Lawenda: O mnie + liczby */}
        <section className="plate p-lav about" id="o-mnie" aria-labelledby="c2-about" data-reveal>
          <div className="wrap about-grid">
            <div className="about-copy">
              <p className="plate-label">{about.eyebrow}</p>
              <h2 id="c2-about" className="big">
                {about.title}
              </h2>
              <p className="about-p">
                <strong>Nazywam się Ela Chabko.</strong> {about.paragraphs[0].replace("Nazywam się Ela Chabko. ", "")}
              </p>
              <dl className="stats">
                {stats.map((s) => (
                  <div key={s.label}>
                    <dd>{s.value}</dd>
                    <dt>
                      {s.label}
                      <span>{s.hint}</span>
                    </dt>
                  </div>
                ))}
              </dl>
            </div>
            <div className="about-photo">
              <span className="disc" aria-hidden="true" />
              <img src={photos.portrait.src} alt={photos.portrait.alt} width={1080} height={1350} loading="lazy" />
            </div>
          </div>
        </section>

        {/* 8. Ultrafiolet: jedno zdanie */}
        <section className="plate p-uv statement" aria-label="Przekonanie" data-reveal>
          <div className="wrap">
            <p className="huge-quote">{about.statement}</p>
          </div>
        </section>

        {/* 9. Biel: dla kogo */}
        <section className="plate p-white who" aria-labelledby="c2-who" data-reveal>
          <div className="wrap">
            <p className="plate-label">{forWhom.eyebrow}</p>
            <h2 id="c2-who" className="big">
              {forWhom.title}
            </h2>
            <ul className="who-list">
              {forWhom.situations.map((s) => (
                <li key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </li>
              ))}
            </ul>
            <p className="plate-foot">{benefits.closing}</p>
          </div>
        </section>

        {/* 10. Szafran: kontakt */}
        <section className="plate p-sun contact" aria-labelledby="c2-contact" data-reveal data-cta-end>
          <div className="wrap split">
            <div>
              <p className="plate-label">{contact.eyebrow}</p>
              <h2 id="c2-contact" className="big">
                {contact.title}
              </h2>
              <p className="contact-lede">{contact.lede}</p>
              <div className="cta-row">
                <button type="button" className="btn btn-ink btn-lg" onClick={openContact}>
                  {contact.cta}
                </button>
                <p className="note">{contact.note}</p>
              </div>
            </div>
            <StepsArt />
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
                <img key={b.alt} src={b.src} alt={b.alt} width={88} height={88} loading="lazy" />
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
