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
import { HeroMobile, Imbalance, LetGo, OneDisc, ProcessMobile } from "./art";
import "./style.css";

const idx = [0, 1, 2, 3] as const;
const tones = ["red", "cobalt", "black", "sun"] as const;
/** Cytat o „wewnętrznym spokoju” otwiera stronę – pasuje do idei równowagi. */
const featured = references.find((r) => r.id === "id-group") ?? references[0];
const otherRefs = references.filter((r) => r.id !== featured.id);

export default function RownowagaHome() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="c3">
      <a className="skip" href="#tresc">
        Przejdź do treści
      </a>

      <header className="nav">
        <div className="wrap nav-row">
          <a className="nav-logo" href="#top" aria-label="Digitilio – strona główna">
            <img src={brand.logoNav} alt="" width={40} height={40} />
            <span>{brand.name}</span>
          </a>
          <nav aria-label="Główna" id="c3-menu" className={menuOpen ? "nav-links is-open" : "nav-links"}>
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
            aria-controls="c3-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? "Zamknij" : "Menu"}
          </button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={openContact}>
            {cta.nav}
          </button>
        </div>
      </header>

      <main id="tresc">
        {/* ---------------- HERO ---------------- */}
        <section className="hero" id="top" aria-labelledby="c3-h1">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <h1 id="c3-h1">
                <span className="h1-lead">{hero.titleLead}</span>
                <span className="h1-main">{hero.titleAccent}</span>
              </h1>
              <p className="hero-lede">{hero.lede}</p>
              <div className="cta-row">
                <button type="button" className="btn btn-sand" onClick={openContact}>
                  {hero.cta}
                </button>
                <p className="note">{hero.note}</p>
              </div>
            </div>
            <div className="hero-art">
              <HeroMobile />
            </div>
          </div>
        </section>

        {/* ---------------- Cytat-otwarcie ---------------- */}
        <section className="featured" aria-label={`Referencja: ${featured.company}`}>
          <div className="wrap featured-grid">
            <blockquote>
              <p>„{featured.quote}”</p>
            </blockquote>
            <div className="featured-who">
              <span className="logo-chip">
                <img src={featured.logo} alt={featured.company} loading="lazy" />
              </span>
              <p>
                <strong>{featured.author}</strong>
                <br />
                {featured.position}
              </p>
            </div>
          </div>
        </section>

        {/* ---------------- PROBLEM ---------------- */}
        <section className="problem" aria-labelledby="c3-problem">
          <div className="wrap">
            <header className="sec-head">
              <p className="eyebrow">{problem.eyebrow}</p>
              <h2 id="c3-problem" className="h2">
                {problem.title}
              </h2>
              <p className="lede">{problem.lede}</p>
            </header>
            <ul className="imb-grid">
              {problem.items.map((item, i) => (
                <li key={item.title}>
                  <Imbalance kind={idx[i]} />
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------------- USŁUGI ---------------- */}
        <section className="services" id="uslugi" aria-labelledby="c3-services">
          <div className="wrap">
            <header className="sec-head">
              <p className="eyebrow">{services.eyebrow}</p>
              <h2 id="c3-services" className="h2">
                {services.title}
              </h2>
              <p className="lede">{services.lede}</p>
            </header>
            <ul className="svc-list">
              {services.items.map((s, i) => (
                <li key={s.title}>
                  <span className={`svc-disc d-bg-${tones[i]}`} aria-hidden="true" />
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </li>
              ))}
            </ul>
            <p className="soft-line">{services.closing}</p>
          </div>
        </section>

        {/* ---------------- PROCES: kaskada ---------------- */}
        <section className="process" id="jak-pracuje" aria-labelledby="c3-process">
          <div className="wrap process-grid">
            <div className="process-side">
              <p className="eyebrow">{process.eyebrow}</p>
              <h2 id="c3-process" className="h2">
                {process.title}
              </h2>
              <p className="lede">{process.lede}</p>
              <ProcessMobile />
            </div>
            <ol className="steps">
              {process.steps.map((step, i) => (
                <li key={step.title}>
                  <span className={`step-disc d-bg-${tones[i]}`} aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </li>
              ))}
              <li className="steps-close">
                <p>{process.closing}</p>
              </li>
            </ol>
          </div>
        </section>

        {/* ---------------- O MNIE ---------------- */}
        <section className="about" id="o-mnie" aria-labelledby="c3-about">
          <div className="wrap about-grid">
            <figure className="hung">
              <span className="hung-wire" aria-hidden="true" />
              <span className="hung-frame">
                <img src={photos.desk.src} alt={photos.desk.alt} width={832} height={1248} loading="lazy" />
              </span>
            </figure>
            <div className="about-copy">
              <p className="eyebrow">{about.eyebrow}</p>
              <h2 id="c3-about" className="h2">
                {about.title}
              </h2>
              {about.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
              <dl className="stat-discs">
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
            <p className="statement">{about.statement}</p>
            <div className="center">
              <button type="button" className="btn btn-sand" onClick={openContact}>
                {about.cta}
              </button>
            </div>
          </div>
        </section>

        {/* ---------------- DOWODY: case + referencje ---------------- */}
        <section className="proof" aria-labelledby="c3-proof">
          <div className="wrap">
            {caseStudy && (
              <div className="case">
                <div className="case-copy">
                  <p className="eyebrow">Case study</p>
                  <h2 id="c3-proof" className="h2 h2-case">
                    {caseStudy.title}
                  </h2>
                  <p className="case-meta">
                    {caseStudy.industry}
                    <br />
                    {caseStudy.period}
                  </p>
                  <a className="link" href={caseStudyHref}>
                    Czytaj case study
                  </a>
                </div>
                <dl className="case-results">
                  {caseStudy.results.map((r, i) => (
                    <div key={r.label}>
                      <dt>
                        {r.label}
                        {r.description && <span>{r.description}</span>}
                      </dt>
                      <dd className={`c-${tones[i]}`}>{r.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
            <ul className="refs">
              {otherRefs.map((r) => (
                <li key={r.id}>
                  <blockquote>
                    <p>„{r.quote}”</p>
                  </blockquote>
                  <div className="ref-who">
                    <span className="logo-chip">
                      <img src={r.logo} alt={r.company} loading="lazy" />
                    </span>
                    <p>
                      <strong>{r.author}</strong>
                      <br />
                      {r.position}
                    </p>
                  </div>
                </li>
              ))}
              <li className="refs-letters">
                <p>Listy referencyjne</p>
                <ul>
                  {references.map((r) => (
                    <li key={r.id}>
                      <a className="link" href={r.letterImage} target="_blank" rel="noreferrer">
                        {r.company}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            </ul>
          </div>
        </section>

        {/* ---------------- DLA KOGO ---------------- */}
        <section className="who" aria-labelledby="c3-who">
          <div className="wrap">
            <header className="sec-head">
              <p className="eyebrow">{forWhom.eyebrow}</p>
              <h2 id="c3-who" className="h2">
                {forWhom.title}
              </h2>
              <p className="lede">{forWhom.lede}</p>
            </header>
            <ul className="who-list">
              {forWhom.situations.map((s, i) => (
                <li key={s.title}>
                  <p className={`who-tag c-${tones[i]}`}>{s.eyebrow}</p>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------------- CO ZYSKUJESZ + czego nie robić ---------------- */}
        <section className="gains" aria-labelledby="c3-gains">
          <div className="wrap gains-grid">
            <div>
              <h2 id="c3-gains" className="h2">
                {benefits.title}
              </h2>
              <p className="lede">{benefits.lede}</p>
              <ul className="gain-list">
                {benefits.items.map((b) => (
                  <li key={b.title}>
                    <h3>{b.title}</h3>
                    <p>{b.description}</p>
                  </li>
                ))}
              </ul>
            </div>
            <figure className="letgo-fig">
              <LetGo />
              <figcaption>{benefits.closing}</figcaption>
            </figure>
          </div>
        </section>

        {/* ---------------- KONTAKT ---------------- */}
        <section className="contact" aria-labelledby="c3-contact">
          <div className="wrap contact-grid">
            <OneDisc />
            <div>
              <p className="eyebrow">{contact.eyebrow}</p>
              <h2 id="c3-contact" className="h2 h2-contact">
                {contact.title}
              </h2>
              <p className="lede">{contact.lede}</p>
              <div className="cta-row">
                <button type="button" className="btn btn-sand" onClick={openContact}>
                  {contact.cta}
                </button>
                <p className="note">{contact.note}</p>
              </div>
            </div>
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
