/**
 * a4 · „Lampa”
 * Świadomie ciemna, kinowa strona: śliwkowa noc, ciepłe światło lampy.
 * Pierwsze zdanie nagłówka stoi w cieniu, drugie w świetle. Dowody zaraz po hero:
 * referencje (listy jak kartki pod lampą) i świecący wykres z case study.
 */
import { useEffect, useRef, useState } from "react";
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

/* ------------------------------------------------------------------ */
/* Pomocnicze                                                          */
/* ------------------------------------------------------------------ */

/** Dodaje klasę .is-in, gdy element wejdzie w widok (raz). */
function useInView<T extends Element>(threshold = 0.35) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, inView] as const;
}

/* ------------------------------------------------------------------ */

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <div className="nav__in">
        <a className="nav__brand" href="#top" aria-label={`${brand.name} – początek strony`}>
          <img src={brand.logoNav} alt="" width={36} height={36} />
          <span>{brand.name}</span>
        </a>
        <button
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="a4-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Zamknij" : "Menu"}
        </button>
        <nav id="a4-menu" className={`nav__menu ${open ? "is-open" : ""}`} aria-label="Główna">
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
          <button className="btn btn--ghost" onClick={openContact}>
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
        <img
          src={photos.desk.src}
          alt={photos.desk.alt}
          width={photos.desk.width}
          height={photos.desk.height}
        />
      </div>
      <div className="hero__lamp" aria-hidden="true" />
      <div className="hero__text">
        <h1 id="hero-title" className="hero__title">
          <span className="hero__shade">{hero.titleLead}</span>{" "}
          <span className="hero__lit">{hero.titleAccent}</span>
        </h1>
        <div className="hero__cta" id="a4-hero-cta">
          <button className="btn btn--lamp" onClick={openContact}>
            {hero.cta}
          </button>
          <p className="note">{hero.note}</p>
        </div>
      </div>
    </section>
  );
}

function References() {
  const [lead, ...others] = references;
  return (
    <section className="refs" id="wspolprace" aria-labelledby="refs-title">
      <div className="shell">
        <h2 id="refs-title" className="label">
          Referencje
        </h2>
        <div className="refs__top">
          <figure className="quote quote--lead">
            <blockquote>
              <p>„{lead.quote}”</p>
            </blockquote>
            <figcaption className="who">
              <span className="chip">
                <img src={lead.logo} alt={lead.company} loading="lazy" />
              </span>
              <span>
                <strong>{lead.author}</strong>
                <span>{lead.position}</span>
              </span>
            </figcaption>
          </figure>
          <div className="papers" aria-label="Listy referencyjne">
            {references.map((r, i) => (
              <a key={r.id} className={`paper paper--${i}`} href={r.letterImage}>
                <img src={r.letterImage} alt={`List referencyjny ${r.company}`} loading="lazy" />
              </a>
            ))}
          </div>
        </div>
        <div className="refs__more">
          {others.map((r) => (
            <figure key={r.id} className="quote">
              <blockquote>
                <p>„{r.quote}”</p>
              </blockquote>
              <figcaption className="who">
                <span className="chip">
                  <img src={r.logo} alt={r.company} loading="lazy" />
                </span>
                <span>
                  <strong>{r.author}</strong>
                  <span>{r.position}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Wykres: dwie geometrie (szeroka i telefonowa), te same dane z kitu    */
/* ------------------------------------------------------------------ */

type Geo = {
  w: number;
  h: number;
  x0: number;
  x1: number;
  top: number;
  base: number;
  dot: number;
  glow: number;
  fromDy: number;
  toDy: number;
  nameDy: number;
  labelDx: number;
};
const WIDE: Geo = { w: 860, h: 440, x0: 150, x1: 640, top: 40, base: 390, dot: 7, glow: 9, fromDy: 10, toDy: 16, nameDy: 50, labelDx: 26 };
const NARROW: Geo = { w: 360, h: 330, x0: 60, x1: 226, top: 24, base: 282, dot: 4.5, glow: 5, fromDy: 7, toDy: 12, nameDy: 32, labelDx: 12 };
type Growth = { name: string; from: string; to: string; period: string };

function ChartSvg({ g, id, fb, ig, from, to }: { g: Geo; id: string; fb: Growth; ig: Growth; from: string; to: string }) {
  // skala 0–2000 obserwujących
  const y = (v: string) => g.base - (Number(v) / 2000) * (g.base - g.top);
  const line = (a: Growth) => `M${g.x0} ${y(a.from)} L${g.x1} ${y(a.to)}`;
  return (
    <svg className={`chart__svg chart__svg--${id}`} viewBox={`0 0 ${g.w} ${g.h}`} role="img" aria-labelledby={`a4-ct-${id} a4-cd-${id}`}>
      <title id={`a4-ct-${id}`}>Obserwujący profile gabinetu</title>
      <desc id={`a4-cd-${id}`}>
        {fb.name}: z {fb.from} do {fb.to}. {ig.name}: z {ig.from} do {ig.to}. Okres: {fb.period}.
      </desc>
      <defs>
        <filter id={`a4-glow-${id}`} x="-20%" y="-40%" width="140%" height="180%">
          <feGaussianBlur stdDeviation={g.glow} />
        </filter>
      </defs>
      <line className="chart__axis" x1={g.x0} y1={g.top} x2={g.x0} y2={g.base} />
      <line className="chart__axis" x1={g.x1} y1={g.top} x2={g.x1} y2={g.base} />
      <line className="chart__base" x1={g.x0} y1={g.base} x2={g.x1} y2={g.base} />

      <path className="chart__glow chart__glow--ig" d={line(ig)} filter={`url(#a4-glow-${id})`} />
      <path className="chart__line chart__line--ig" d={line(ig)} pathLength={1} />
      <path className="chart__glow" d={line(fb)} filter={`url(#a4-glow-${id})`} />
      <path className="chart__line" d={line(fb)} pathLength={1} />

      <circle className="chart__dot" cx={g.x0} cy={y(fb.from)} r={g.dot * 0.8} />
      <circle className="chart__dot chart__dot--ig" cx={g.x0} cy={y(ig.from)} r={g.dot * 0.8} />
      <circle className="chart__dot chart__dot--end" cx={g.x1} cy={y(fb.to)} r={g.dot} />
      <circle className="chart__dot chart__dot--end chart__dot--ig" cx={g.x1} cy={y(ig.to)} r={g.dot} />

      <text className="chart__from" x={g.x0 - g.labelDx * 0.8} y={y(fb.from) + g.fromDy} textAnchor="end">
        {fb.from}
      </text>
      <text className="chart__from" x={g.x0 - g.labelDx * 0.8} y={y(ig.from) + g.fromDy} textAnchor="end">
        {ig.from}
      </text>
      <text className="chart__to" x={g.x1 + g.labelDx} y={y(fb.to) + g.toDy}>
        {fb.to}
      </text>
      <text className="chart__name" x={g.x1 + g.labelDx + 2} y={y(fb.to) + g.nameDy}>
        {fb.name}
      </text>
      <text className="chart__to chart__to--ig" x={g.x1 + g.labelDx} y={y(ig.to) + g.toDy}>
        {ig.to}
      </text>
      <text className="chart__name" x={g.x1 + g.labelDx + 2} y={y(ig.to) + g.nameDy}>
        {ig.name}
      </text>
      <text className="chart__when" x={g.x0} y={g.h - 6} textAnchor="middle">
        {from}
      </text>
      <text className="chart__when" x={g.x1} y={g.h - 6} textAnchor="middle">
        {to}
      </text>
    </svg>
  );
}

function CaseStudy() {
  const growth = caseStudy.sections.find((s) => s.type === "growth");
  const spotlight = caseStudy.sections.find((s) => s.type === "spotlight");
  const items = growth && growth.type === "growth" ? growth.items : [];
  const fb = items[0];
  const ig = items[1];
  const [periodFrom, periodTo] = (fb?.period ?? "").split(" → ");
  const [titleMain, ...titleRest] = caseStudy.title.split(". ");
  const [chartRef, chartIn] = useInView<HTMLElement>(0.4);

  const facts = caseStudy.results.slice(1);

  return (
    <section className="case" aria-labelledby="case-title">
      <div className="shell">
        <div className="case__head">
          <p className="label">Case study, {caseStudy.period}</p>
          <h2 id="case-title" className="h2">
            {titleMain}.
          </h2>
          {titleRest.length > 0 && <p className="case__sub">{titleRest.join(". ")}</p>}
        </div>

        {fb && ig && (
          <figure ref={chartRef} className={`chart ${chartIn ? "is-in" : ""}`}>
            <ChartSvg g={WIDE} id="w" fb={fb} ig={ig} from={periodFrom} to={periodTo} />
            <ChartSvg g={NARROW} id="n" fb={fb} ig={ig} from={periodFrom} to={periodTo} />
          </figure>
        )}

        <dl className="facts">
          {facts.map((r) => (
            <div key={r.value}>
              <dt>{r.value}</dt>
              <dd>{r.label}</dd>
            </div>
          ))}
        </dl>

        {spotlight && spotlight.type === "spotlight" && spotlight.statement && (
          <p className="case__statement">{spotlight.statement}</p>
        )}
        <a className="link" href={caseStudyHref}>
          Czytaj case study
        </a>
      </div>
    </section>
  );
}

function Problem() {
  return (
    <section className="chapter" aria-labelledby="problem-title">
      <div className="shell">
        <div className="head head--wide">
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
    <section className="chapter chapter--violet" id="uslugi" aria-labelledby="services-title">
      <div className="shell services">
        <div className="head">
          <p className="label">{services.eyebrow}</p>
          <h2 id="services-title" className="h2">
            {services.title}
          </h2>
          <p className="lede">{services.lede}</p>
        </div>
        <div className="offers">
          {services.items.map((s, i) => {
            const [when, ...rest] = s.description.split(". ");
            return (
              <details key={s.title} className="offer" open={i === 0}>
                <summary>
                  <h3>{s.title}</h3>
                  <span className="offer__icon" aria-hidden="true" />
                </summary>
                <div className="offer__body">
                  <p className="offer__when">{rest.length ? `${when}.` : when}</p>
                  {rest.length > 0 && <p>{rest.join(". ")}</p>}
                </div>
              </details>
            );
          })}
          <p className="services__note">{services.closing}</p>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="chapter" id="jak-pracuje" aria-labelledby="process-title">
      <div className="shell">
        <div className="head head--wide">
          <p className="label">{process.eyebrow}</p>
          <h2 id="process-title" className="h2">
            {process.title}
          </h2>
          <p className="lede">{process.lede}</p>
        </div>
        <ol className="beam">
          {process.steps.map((s) => (
            <li key={s.number}>
              <span className="beam__n" aria-hidden="true">
                {Number(s.number)}
              </span>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </li>
          ))}
        </ol>
        <p className="statement">{process.closing}</p>
      </div>
    </section>
  );
}

function About() {
  const [first, , third] = about.paragraphs;
  const at = first.indexOf(brand.person);
  return (
    <section className="chapter about" id="o-mnie" aria-labelledby="about-title">
      <div className="shell about__grid">
        <figure className="about__photo">
          <img
            src={photos.about.src}
            alt={photos.about.alt}
            width={photos.about.width}
            height={photos.about.height}
            loading="lazy"
          />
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
          {third && <p>{third}</p>}
          <button className="btn btn--lamp" onClick={openContact}>
            {about.cta}
          </button>
        </div>
      </div>
      <div className="shell">
        <ul className="tally" aria-label="Ela w liczbach">
          {stats.map((s) => (
            <li key={s.value}>
              <span className="tally__line">
                <span className="tally__v">{s.value}</span> <span className="tally__l">{s.label}</span>
              </span>
              <span className="tally__h">{s.hint}</span>
            </li>
          ))}
        </ul>
        <blockquote className="big-quote">
          <p>{about.statement}</p>
        </blockquote>
      </div>
    </section>
  );
}

function ForWhom() {
  return (
    <section className="chapter chapter--raised" aria-labelledby="who-title">
      <div className="shell">
        <div className="head head--wide">
          <p className="label">{forWhom.eyebrow}</p>
          <h2 id="who-title" className="h2">
            {forWhom.title}
          </h2>
        </div>
        <ul className="who-list">
          {forWhom.situations.map((s) => (
            <li key={s.title}>
              <p className="who-list__tag">{s.eyebrow}</p>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </li>
          ))}
        </ul>
        <div className="gains">
          <h3 className="gains__title">{benefits.title}</h3>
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
    <section className="chapter chapter--tight" aria-labelledby="art-title">
      <div className="shell">
        <div className="row-head">
          <h2 id="art-title" className="h3">
            Baza wiedzy
          </h2>
          <a className="link" href="/baza-wiedzy">
            Wszystkie artykuły
          </a>
        </div>
        <ul className="reads">
          {articles.slice(0, 3).map((a) => (
            <li key={a.slug}>
              <a className="read" href={a.href}>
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

function Lamp() {
  return (
    <svg className="lamp" viewBox="0 0 240 200" aria-hidden="true">
      <line x1="120" y1="0" x2="120" y2="70" />
      <path d="M70 128 C 74 96, 96 72, 120 72 C 144 72, 166 96, 170 128 Z" />
      <ellipse cx="120" cy="128" rx="50" ry="7" />
      <circle className="lamp__bulb" cx="120" cy="134" r="9" />
    </svg>
  );
}

function Contact() {
  return (
    <section className="closing" id="kontakt" aria-labelledby="contact-title">
      <Lamp />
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
    <footer className="foot" id="stopka">
      <div className="shell foot__grid">
        <div className="foot__brand">
          <img src={brand.logo} alt={brand.name} width={72} height={72} loading="lazy" />
          <p>
            {brand.person}
            <br />
            {brand.role}
          </p>
          <a className="link" href={brand.linkedin}>
            LinkedIn
          </a>
        </div>
        <div className="foot__certs">
          <h2 className="foot__h">{certificates.title}</h2>
          <ul>
            {certificates.items.map((c) => (
              <li key={c.label}>
                <a href={c.href}>{c.label}</a>
              </li>
            ))}
          </ul>
          <div className="foot__badges">
            {certificates.badges.map((b) => (
              <img key={b.alt} src={b.src} alt={b.alt} width={64} height={64} loading="lazy" />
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

/** Przyklejony przycisk rozmowy: po zejściu z hero, chowa się przy kontakcie i stopce. */
function StickyCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const heroCta = document.getElementById("a4-hero-cta");
    const ends = ["kontakt", "stopka"].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!heroCta || !("IntersectionObserver" in window)) return;
    let heroVisible = true;
    let heroAbove = false;
    const endVisible = new Set<Element>();
    const update = () => setShow(!heroVisible && heroAbove && endVisible.size === 0);
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === heroCta) {
          heroVisible = e.isIntersecting;
          heroAbove = e.boundingClientRect.top < 0;
        } else if (e.isIntersecting) endVisible.add(e.target);
        else endVisible.delete(e.target);
      }
      update();
    });
    io.observe(heroCta);
    ends.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <div className={`sticky ${show ? "is-on" : ""}`} aria-hidden={!show}>
      <button className="btn btn--lamp sticky__btn" onClick={openContact} tabIndex={show ? 0 : -1}>
        <span className="sticky__long">{cta.primaryAlt}</span>
        <span className="sticky__short">Porozmawiajmy</span>
        <span className="sticky__note">15 min</span>
      </button>
    </div>
  );
}

export default function Lampa() {
  return (
    <div className="a4">
      <a className="skip" href="#main">
        Przejdź do treści
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <References />
        <CaseStudy />
        <Problem />
        <Services />
        <Process />
        <About />
        <ForWhom />
        <Articles />
        <Contact />
      </main>
      <Footer />
      <StickyCta />
    </div>
  );
}
