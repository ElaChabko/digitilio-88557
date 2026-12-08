/**
 * a3 · „Wieczorna rozmowa”
 * Zawsze ciemna, kinowa strona: śliwkowy wieczór, ciepłe światło lampy (bursztyn),
 * kontrastowy Bodoni. Dowody (referencje, liczby z case study) zaraz po hero.
 */
import { useState } from "react";
import "./style.css";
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

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <div className="nav__in">
        <a className="nav__brand" href="#top">
          <img src={brand.logoNav} alt="" width={36} height={36} />
          <span>{brand.name}</span>
        </a>
        <button className="nav__toggle" aria-expanded={open} aria-controls="a3-menu" onClick={() => setOpen((v) => !v)}>
          {open ? "Zamknij" : "Menu"}
        </button>
        <nav id="a3-menu" className={`nav__menu ${open ? "is-open" : ""}`} aria-label="Główna">
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a href={languageLink.href} lang="en" aria-label="English version">
                {languageLink.label}
              </a>
            </li>
          </ul>
          <button className="btn btn--line" onClick={openContact}>
            {cta.nav}
          </button>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__photo">
        <img src={photos.desk.src} alt={photos.desk.alt} width={photos.desk.width} height={photos.desk.height} />
      </div>
      <div className="hero__text">
        <p className="hero__who">
          {brand.person}, {brand.role}
        </p>
        <h1 id="hero-title" className="hero__title">
          <span className="line l1">{hero.titleLead}</span>
          <span className="line l2">{hero.titleAccent}</span>
        </h1>
        <p className="hero__lede line l3">{hero.lede}</p>
        <div className="hero__cta line l4">
          <button className="btn btn--lamp" onClick={openContact}>
            {hero.cta}
          </button>
          <p className="note">{hero.note}</p>
        </div>
        <div className="hero__proof line l4">
          <span>Referencje:</span>
          {references.map((r) => (
            <a key={r.id} href="#wspolprace" aria-label={`Referencje: ${r.company}`}>
              <img src={r.logo} alt="" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Voices() {
  const [active, setActive] = useState(0);
  const r = references[active];
  return (
    <section className="voices" id="wspolprace" aria-labelledby="voices-title">
      <div className="shell">
        <h2 id="voices-title" className="label">
          Referencje
        </h2>
        <div className="voices__tabs" role="tablist" aria-label="Referencje">
          {references.map((ref, i) => (
            <button
              key={ref.id}
              role="tab"
              id={`tab-${ref.id}`}
              aria-selected={i === active}
              aria-controls="voices-panel"
              className="voices__tab"
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                  e.preventDefault();
                  e.stopPropagation();
                  const n = (i + (e.key === "ArrowRight" ? 1 : references.length - 1)) % references.length;
                  setActive(n);
                  document.getElementById(`tab-${references[n].id}`)?.focus();
                }
              }}
            >
              <span className="voices__logo">
                <img src={ref.logo} alt="" />
              </span>
              {ref.company}
            </button>
          ))}
        </div>
        <div id="voices-panel" role="tabpanel" aria-labelledby={`tab-${r.id}`} className="voices__panel" key={r.id}>
          <figure className="voices__fig">
            <blockquote>
              <p className="voices__quote">„{r.quote}”</p>
            </blockquote>
            <figcaption>
              <strong>{r.author}</strong>
              <span>{r.position}</span>
            </figcaption>
            <p className="voices__desc">{r.description}</p>
          </figure>
          <a className="voices__letter" href={r.letterImage}>
            <img src={r.letterImage} alt={`List referencyjny ${r.company}`} />
            <span>Zobacz list referencyjny</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function Numbers() {
  const growth = caseStudy.sections.find((s) => s.type === "growth");
  const items = growth && growth.type === "growth" ? growth.items : [];
  return (
    <section className="numbers" aria-labelledby="case-title">
      <div className="shell">
        <div className="numbers__head">
          <p className="label">Case study</p>
          <p className="numbers__period">{caseStudy.period}</p>
          <h2 id="case-title" className="h2">
            {caseStudy.title}
          </h2>
        </div>
        <div className="numbers__growth">
          {items.map((it) => (
            <div key={it.name} className="grow">
              <p className="grow__name">{it.name}</p>
              <p className="grow__nums" aria-label={`z ${it.from} do ${it.to} obserwujących`}>
                <span className="grow__from">{it.from}</span>
                <span className="grow__arrow" aria-hidden="true" />
                <span className="grow__to">{it.to}</span>
              </p>
            </div>
          ))}
        </div>
        <dl className="numbers__res">
          {caseStudy.results.slice(1).map((r) => (
            <div key={r.value}>
              <dt>{r.value}</dt>
              <dd>{r.label}</dd>
            </div>
          ))}
        </dl>
        <div className="numbers__foot">
          <p>{caseStudy.lead}</p>
          <a className="link" href={caseStudyHref}>
            Czytaj case study
          </a>
        </div>
      </div>
    </section>
  );
}

function Problem() {
  return (
    <section className="chapter" aria-labelledby="problem-title">
      <div className="shell split">
        <div className="split__aside">
          <p className="label">{problem.eyebrow}</p>
          <h2 id="problem-title" className="h2">
            {problem.title}
          </h2>
          <p className="lede">{problem.lede}</p>
        </div>
        <ul className="notes">
          {problem.items.map((p) => (
            <li key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="chapter chapter--lift" id="uslugi" aria-labelledby="services-title">
      <div className="shell">
        <div className="center-head">
          <p className="label">{services.eyebrow}</p>
          <h2 id="services-title" className="h2">
            {services.title}
          </h2>
          <p className="lede">{services.lede}</p>
        </div>
        <ul className="offers">
          {services.items.map((s) => {
            const [when, ...rest] = s.description.split(". ");
            return (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p className="offers__when">{rest.length ? `${when}.` : when}</p>
                {rest.length > 0 && <p>{rest.join(". ")}</p>}
              </li>
            );
          })}
        </ul>
        <p className="center-note">{services.closing}</p>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="chapter" id="jak-pracuje" aria-labelledby="process-title">
      <div className="shell split">
        <div className="split__aside split__aside--sticky">
          <p className="label">{process.eyebrow}</p>
          <h2 id="process-title" className="h2">
            {process.title}
          </h2>
          <p className="lede">{process.lede}</p>
        </div>
        <ol className="path">
          {process.steps.map((s) => (
            <li key={s.number}>
              <span className="path__n" aria-hidden="true">
                {Number(s.number)}
              </span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </div>
            </li>
          ))}
          <li className="path__end">
            <p>{process.closing}</p>
          </li>
        </ol>
      </div>
    </section>
  );
}

function About() {
  const [first, ...more] = about.paragraphs;
  const at = first.indexOf(brand.person);
  return (
    <section className="chapter about" id="o-mnie" aria-labelledby="about-title">
      <div className="shell about__grid">
        <figure className="about__photo">
          <img src={photos.about.src} alt={photos.about.alt} width={photos.about.width} height={photos.about.height} loading="lazy" />
        </figure>
        <div className="about__text">
          <p className="label">{about.eyebrow}</p>
          <h2 id="about-title" className="h2">
            {about.title}
          </h2>
          <p>
            {first.slice(0, at)}
            <strong>{brand.person}</strong>
            {first.slice(at + brand.person.length)}
          </p>
          {more.map((p) => (
            <p key={p.slice(0, 16)}>{p}</p>
          ))}
          <dl className="about__stats">
            {stats.map((s) => (
              <div key={s.value}>
                <dt>{s.value}</dt>
                <dd>
                  {s.label}
                  <span>{s.hint}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="shell">
        <blockquote className="big-quote">
          <p>{about.statement}</p>
        </blockquote>
      </div>
    </section>
  );
}

function ForWhom() {
  return (
    <section className="chapter chapter--lift" aria-labelledby="who-title">
      <div className="shell">
        <div className="center-head">
          <p className="label">{forWhom.eyebrow}</p>
          <h2 id="who-title" className="h2">
            {forWhom.title}
          </h2>
          <p className="lede">{forWhom.lede}</p>
        </div>
        <ul className="who">
          {forWhom.situations.map((s) => (
            <li key={s.title}>
              <p className="who__tag">{s.eyebrow}</p>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </li>
          ))}
        </ul>
        <div className="gains">
          <h3 className="h3">{benefits.title}</h3>
          <dl>
            {benefits.items.map((b) => (
              <div key={b.title}>
                <dt>{b.title}</dt>
                <dd>{b.description}</dd>
              </div>
            ))}
          </dl>
        </div>
        <blockquote className="big-quote big-quote--small">
          <p>{benefits.closing}</p>
        </blockquote>
      </div>
    </section>
  );
}

function Articles() {
  return (
    <section className="chapter" aria-labelledby="art-title">
      <div className="shell">
        <div className="row-head">
          <h2 id="art-title" className="h2">
            Baza wiedzy
          </h2>
          <a className="link" href="/baza-wiedzy">
            Wszystkie artykuły
          </a>
        </div>
        <ul className="reads">
          {articles.slice(0, 4).map((a) => (
            <li key={a.slug}>
              <a className="read" href={a.href}>
                <img src={a.image} alt="" loading="lazy" />
                <span className="read__meta">
                  {a.category}, {a.readTime}
                </span>
                <span className="read__t">{a.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="closing" aria-labelledby="contact-title">
      <div className="shell closing__in">
        <p className="label">{contact.eyebrow}</p>
        <h2 id="contact-title" className="closing__title">
          {contact.title}
        </h2>
        <p className="lede">{contact.lede}</p>
        <button className="btn btn--lamp btn--big" onClick={openContact}>
          {contact.cta}
        </button>
        <p className="note">{contact.note}</p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="foot">
      <div className="shell foot__grid">
        <div className="foot__brand">
          <img src={brand.logo} alt={brand.name} width={80} height={80} loading="lazy" />
          <p>
            {brand.person}
            <br />
            {brand.role}
          </p>
          <a className="link" href={brand.linkedin}>
            LinkedIn
          </a>
        </div>
        <div>
          <h2 className="foot__h">{certificates.title}</h2>
          <p className="foot__lede">{certificates.lede}</p>
          <ul className="foot__certs">
            {certificates.items.map((c) => (
              <li key={c.label}>
                <a href={c.href}>{c.label}</a>
              </li>
            ))}
          </ul>
          <div className="foot__badges">
            {certificates.badges.map((b) => (
              <img key={b.alt} src={b.src} alt={b.alt} width={72} height={72} loading="lazy" />
            ))}
          </div>
        </div>
        <div className="foot__legal">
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
  );
}

export default function EveningConversation() {
  return (
    <div className="a3">
      <a className="skip" href="#main">
        Przejdź do treści
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Voices />
        <Numbers />
        <Problem />
        <Services />
        <Process />
        <About />
        <ForWhom />
        <Articles />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
