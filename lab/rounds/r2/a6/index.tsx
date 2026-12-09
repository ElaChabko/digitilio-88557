/**
 * a6 · „Blisko”
 * Jasna, osobista strona prowadzona przez Elę: wycięty portret w ciepłym świetle lampy
 * na lawendowej mgle, szeryfowe Fraunces (lekkie, miękkie) i matowe szklane tafle.
 * Jeden moment ruchu: światło za Elą oddycha i rozlewa się przy przewijaniu.
 */
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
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
/* Nawigacja                                                           */
/* ------------------------------------------------------------------ */

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <div className="nav__in">
        <a className="nav__brand" href="#top" aria-label={`${brand.name} – początek strony`}>
          <img src={brand.logoNav} alt="" width={40} height={40} />
          <span className="nav__name">
            {brand.name}
            <small>{brand.person}</small>
          </span>
        </a>
        <button
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="a6-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Zamknij" : "Menu"}
        </button>
        <nav id="a6-menu" className={`nav__menu${open ? " is-open" : ""}`} aria-label="Główna">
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

/* ------------------------------------------------------------------ */
/* Hero: Ela w świetle lampy                                           */
/* ------------------------------------------------------------------ */

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.35]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const warm = useTransform(scrollYProgress, [0, 1], [0.85, 1]);

  return (
    <section className="hero" id="top" ref={ref} aria-labelledby="hero-title">
      <div className="hero__in">
        <div className="hero__text">
          <h1 id="hero-title" className="hero__title">
            <span className="hero__lead">{hero.titleLead}</span>{" "}
            <span className="hero__accent">{hero.titleAccent}</span>
          </h1>
          <div className="hero__cta glass" data-a6-zone="hero">
            <button className="btn btn--solid" onClick={openContact}>
              {hero.cta}
            </button>
            <p className="note">{hero.note}</p>
          </div>
        </div>

        <figure className="hero__figure">
          <motion.div
            className="lamp"
            aria-hidden="true"
            style={reduce ? undefined : { scale, y, opacity: warm }}
          >
            <span className="lamp__core" />
            <span className="lamp__violet" />
            <span className="lamp__peach" />
          </motion.div>
          <img
            className="hero__portrait"
            src={photos.portrait.src}
            alt={photos.portrait.alt}
            width={photos.portrait.width}
            height={photos.portrait.height}
          />
          <figcaption className="hero__caption">
            <span>{brand.person}</span>
            {brand.role}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Referencje zaraz pod pierwszym ekranem                              */
/* ------------------------------------------------------------------ */

function References() {
  const [lead, ...rest] = references;
  return (
    <section className="sec refs" id="referencje" aria-labelledby="refs-title">
      <span className="blob blob--refs" aria-hidden="true" />
      <div className="wrap">
        <h2 id="refs-title" className="refs__h">
          Co mówią Klienci
        </h2>
        <div className="refs__grid">
          <figure className="ref ref--lead glass">
            <blockquote>
              <p>„{lead.quote}”</p>
            </blockquote>
            <p className="ref__more">{lead.description}</p>
            <figcaption className="ref__who">
              <span className="ref__logo">
                <img src={lead.logo} alt={lead.company} loading="lazy" />
              </span>
              <span>
                <strong>{lead.author}</strong>
                {lead.position}
              </span>
            </figcaption>
            <a className="link ref__letter" href={lead.letterImage}>
              Zobacz list referencyjny
            </a>
          </figure>
          {rest.map((r) => (
            <figure key={r.id} className="ref glass">
              <blockquote>
                <p>„{r.quote}”</p>
              </blockquote>
              <figcaption className="ref__who">
                <span className="ref__logo">
                  <img src={r.logo} alt={r.company} loading="lazy" />
                </span>
                <span>
                  <strong>{r.author}</strong>
                  {r.position}
                </span>
              </figcaption>
              <a className="link ref__letter" href={r.letterImage}>
                Zobacz list referencyjny
              </a>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* O mnie + liczby                                                     */
/* ------------------------------------------------------------------ */

function About() {
  const [first, second, third] = about.paragraphs;
  const nameAt = first.indexOf(brand.person);
  return (
    <section className="sec about" id="o-mnie" aria-labelledby="about-title">
      <div className="wrap">
        <p className="about__open">{hero.lede}</p>
        <div className="about__grid">
          <div className="about__media">
            <span className="about__glow" aria-hidden="true" />
            <img
              src={photos.about.src}
              alt={photos.about.alt}
              width={photos.about.width}
              height={photos.about.height}
              loading="lazy"
            />
            <ul className="stats glass" aria-label="Ela Chabko w liczbach">
              {stats.map((s) => (
                <li key={s.value}>
                  <span className="stats__v">{s.value}</span>
                  <span className="stats__l">{s.label}</span>
                  <span className="stats__h">{s.hint}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="about__text">
            <p className="kicker">{about.eyebrow}</p>
            <h2 id="about-title" className="h2">
              {about.title}
            </h2>
            <p>
              {first.slice(0, nameAt)}
              <strong>{brand.person}</strong>
              {first.slice(nameAt + brand.person.length)}
            </p>
            <p>{second}</p>
            <p className="about__third">{third}</p>
          </div>
        </div>
        <blockquote className="about__statement">
          <p>{about.statement}</p>
        </blockquote>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Case study na pełnym fioletowym planie                              */
/* ------------------------------------------------------------------ */

function CaseStudy() {
  const growth = caseStudy.sections.find((s) => s.type === "growth");
  const growthItems = growth && growth.type === "growth" ? growth.items : [];
  const comparison = caseStudy.sections.find((s) => s.type === "comparison");
  const compItems = comparison && comparison.type === "comparison" ? comparison.items : [];
  const compIntro = comparison && comparison.type === "comparison" ? comparison.intro : [];
  const compStatement = comparison && comparison.type === "comparison" ? comparison.statement : "";
  const fb = growthItems[0];
  const ig = growthItems[1];
  const numbers = caseStudy.results.slice(1);
  const leadSentence = caseStudy.lead.split(". ")[0] + ".";
  const compCaption = (compIntro[compIntro.length - 1] ?? "").replace(/:$/, "");
  const maxVisits = Math.max(...compItems.map((c) => Number(c.primaryValue)), 1);

  const toNum = (v: string) => Number(v.replace(/\s/g, ""));
  const y = (v: number) => 270 - v * 0.115;
  const X1 = 92;
  const X2 = 420;

  return (
    <section className="case" id="wspolprace" aria-labelledby="case-title">
      <span className="case__glow" aria-hidden="true" />
      <div className="wrap case__in">
        <div className="case__head">
          <p className="kicker kicker--light">Case study, {caseStudy.period}</p>
          <h2 id="case-title" className="case__title">
            {caseStudy.title}
          </h2>
          <p className="case__lead">{leadSentence}</p>
        </div>

        {fb && ig && (
          <figure className="case__chart glass glass--dark">
            <svg viewBox="0 0 540 310" role="img" aria-labelledby="a6-chart-t">
              <title id="a6-chart-t">
                Obserwujący: Facebook od {fb.from} do {fb.to}, Instagram od {ig.from} do {ig.to}, {fb.period}
              </title>
              <defs>
                <filter id="a6-soft" x="-20%" y="-50%" width="140%" height="200%">
                  <feGaussianBlur stdDeviation="7" />
                </filter>
              </defs>
              <line className="c-axis" x1={X1} y1="36" x2={X1} y2="276" />
              <line className="c-axis" x1={X2} y1="36" x2={X2} y2="276" />
              <path className="c-line c-line--glow c-fb" d={`M${X1} ${y(toNum(fb.from))} L${X2} ${y(toNum(fb.to))}`} filter="url(#a6-soft)" />
              <path className="c-line c-line--glow c-ig" d={`M${X1} ${y(toNum(ig.from))} L${X2} ${y(toNum(ig.to))}`} filter="url(#a6-soft)" />
              <path className="c-line c-fb" d={`M${X1} ${y(toNum(fb.from))} L${X2} ${y(toNum(fb.to))}`} />
              <path className="c-line c-ig" d={`M${X1} ${y(toNum(ig.from))} L${X2} ${y(toNum(ig.to))}`} />
              <circle className="c-dot c-fb" cx={X1} cy={y(toNum(fb.from))} r="6" />
              <circle className="c-dot c-ig" cx={X1} cy={y(toNum(ig.from))} r="6" />
              <circle className="c-dot c-fb" cx={X2} cy={y(toNum(fb.to))} r="8" />
              <circle className="c-dot c-ig" cx={X2} cy={y(toNum(ig.to))} r="8" />
              <text className="c-from" x={X1 - 14} y={y(toNum(fb.from)) + 6} textAnchor="end">{fb.from}</text>
              <text className="c-from" x={X1 - 14} y={y(toNum(ig.from)) + 6} textAnchor="end">{ig.from}</text>
              <text className="c-to" x={X2 + 16} y={y(toNum(fb.to)) + 10}>{fb.to}</text>
              <text className="c-name" x={X2 + 16} y={y(toNum(fb.to)) + 34}>{fb.name}</text>
              <text className="c-to" x={X2 + 16} y={y(toNum(ig.to)) + 10}>{ig.to}</text>
              <text className="c-name" x={X2 + 16} y={y(toNum(ig.to)) + 34}>{ig.name}</text>
              <text className="c-when" x={X1} y="304" textAnchor="middle">XII 2025</text>
              <text className="c-when" x={X2} y="304" textAnchor="middle">VII 2026</text>
            </svg>
            <figcaption>Obserwujący, {fb.period}</figcaption>
          </figure>
        )}

        <dl className="case__numbers">
          {numbers.map((r) => (
            <div key={r.value}>
              <dt>{r.value}</dt>
              <dd>{r.label}</dd>
            </div>
          ))}
        </dl>

        {compItems.length > 0 && (
          <figure className="case__compare">
            <figcaption>{compCaption}, lipiec:</figcaption>
            <ul>
              {compItems.map((c) => (
                <li key={c.name}>
                  <span className="cmp__name">{c.name}</span>
                  <span className="cmp__bar" aria-hidden="true">
                    <span style={{ width: `${(Number(c.primaryValue) / maxVisits) * 100}%` }} />
                  </span>
                  <span className="cmp__val">
                    {c.primaryValue} {c.primaryLabel}, {c.secondaryValue} {c.secondaryLabel}
                  </span>
                </li>
              ))}
            </ul>
            <p className="case__statement">{compStatement}</p>
          </figure>
        )}

        <a className="link link--light" href={caseStudyHref}>
          Czytaj całe case study
        </a>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Problem                                                             */
/* ------------------------------------------------------------------ */

function Problem() {
  return (
    <section className="sec problem" aria-labelledby="problem-title">
      <div className="wrap problem__in">
        <div className="problem__head">
          <p className="kicker">{problem.eyebrow}</p>
          <h2 id="problem-title" className="h2">
            {problem.title}
          </h2>
          <p className="lede">{problem.lede}</p>
        </div>
        <ul className="problem__list">
          {problem.items.map((item) => (
            <li key={item.title}>
              <span className="orb orb--dim" aria-hidden="true" />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Usługi: rozwijana lista                                             */
/* ------------------------------------------------------------------ */

function Services() {
  return (
    <section className="sec services" id="uslugi" aria-labelledby="services-title">
      <span className="blob blob--services" aria-hidden="true" />
      <div className="wrap services__in">
        <div className="services__head">
          <p className="kicker">{services.eyebrow}</p>
          <h2 id="services-title" className="h2">
            {services.title}
          </h2>
          <p className="lede">{services.lede}</p>
        </div>
        <div className="services__list glass">
          {services.items.map((s, i) => {
            const [when, ...what] = s.description.split(". ");
            return (
              <details key={s.title} className="svc" open={i === 0}>
                <summary>
                  <span className="svc__title">{s.title}</span>
                  <span className="svc__icon" aria-hidden="true" />
                </summary>
                <div className="svc__body">
                  <p className="svc__when">{what.length > 0 ? `${when}.` : when}</p>
                  {what.length > 0 && <p>{what.join(". ")}</p>}
                </div>
              </details>
            );
          })}
          <p className="services__closing">{services.closing}</p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Proces: światło rośnie z każdym krokiem                             */
/* ------------------------------------------------------------------ */

function Process() {
  return (
    <section className="sec process" id="jak-pracuje" aria-labelledby="process-title">
      <div className="wrap">
        <div className="process__head">
          <p className="kicker">{process.eyebrow}</p>
          <h2 id="process-title" className="h2">
            {process.title}
          </h2>
          <p className="lede">{process.lede}</p>
        </div>
        <ol className="steps">
          {process.steps.map((s, i) => (
            <li key={s.number} className="step" style={{ ["--i" as string]: i }}>
              <span className="step__orb" aria-hidden="true">
                <span>{i + 1}</span>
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

/* ------------------------------------------------------------------ */
/* Dla kogo + co zyskujesz (skrócone)                                  */
/* ------------------------------------------------------------------ */

function ForWhom() {
  return (
    <section className="sec who" aria-labelledby="who-title">
      <span className="blob blob--who" aria-hidden="true" />
      <div className="wrap">
        <div className="who__head">
          <p className="kicker">{forWhom.eyebrow}</p>
          <h2 id="who-title" className="h2">
            {forWhom.title}
          </h2>
        </div>
        <div className="who__grid">
          <ul className="who__list">
            {forWhom.situations.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </li>
            ))}
          </ul>
          <div className="gains glass">
            <h3 className="gains__title">{benefits.title}</h3>
            <ul>
              {benefits.items.map((b) => (
                <li key={b.title}>
                  <strong>{b.title}</strong>
                  <span>{b.description}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="statement">{benefits.closing}</p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Baza wiedzy (krótko)                                                */
/* ------------------------------------------------------------------ */

function Articles() {
  return (
    <section className="sec reads" aria-labelledby="reads-title">
      <div className="wrap">
        <div className="reads__head">
          <h2 id="reads-title" className="h3">
            Z bazy wiedzy
          </h2>
          <a className="link" href="/baza-wiedzy">
            Wszystkie artykuły
          </a>
        </div>
        <ul className="reads__list">
          {articles.slice(0, 3).map((a) => (
            <li key={a.slug}>
              <a href={a.href}>
                <img src={a.image} alt="" loading="lazy" />
                <span className="reads__meta">{a.category}</span>
                <span className="reads__title">{a.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Kontakt + stopka                                                    */
/* ------------------------------------------------------------------ */

function Contact() {
  return (
    <section className="contact" id="kontakt" aria-labelledby="contact-title" data-a6-zone="end">
      <span className="contact__glow" aria-hidden="true" />
      <div className="wrap contact__in">
        <img className="contact__face" src={photos.portrait.src} alt="" width={photos.portrait.width} height={photos.portrait.height} loading="lazy" />
        <div className="contact__text">
          <p className="kicker kicker--light">{contact.eyebrow}</p>
          <h2 id="contact-title" className="contact__title">
            {contact.title}
          </h2>
          <p className="contact__lede">{contact.lede}</p>
          <button className="btn btn--light" onClick={openContact}>
            {contact.cta}
          </button>
          <p className="note note--light">{contact.note}</p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="foot" data-a6-zone="end">
      <div className="wrap foot__in">
        <div className="foot__brand">
          <img src={brand.logo} alt={brand.name} width={72} height={72} loading="lazy" />
          <p>
            <strong>{brand.person}</strong>
            {brand.role}
          </p>
          <a className="link" href={brand.linkedin}>
            LinkedIn
          </a>
        </div>
        <div className="foot__certs">
          <h2 className="foot__h">{certificates.title}</h2>
          <p>{certificates.lede}</p>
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

/* ------------------------------------------------------------------ */
/* Przyklejony przycisk rozmowy                                        */
/* ------------------------------------------------------------------ */

function StickyCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const visible = new Map<Element, boolean>();
    const zones = Array.from(document.querySelectorAll("[data-a6-zone]"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visible.set(e.target, e.isIntersecting));
        const anyVisible = zones.some((z) => visible.get(z));
        // ukryty, dopóki widać przycisk w hero albo kontakt/stopkę
        const heroZone = zones.find((z) => z.getAttribute("data-a6-zone") === "hero");
        const heroPassed = heroZone ? heroZone.getBoundingClientRect().bottom < 0 : true;
        setShow(!anyVisible && heroPassed);
      },
      { threshold: 0 },
    );
    zones.forEach((z) => io.observe(z));
    return () => io.disconnect();
  }, []);

  return (
    <div className={`sticky${show ? " is-on" : ""}`} aria-hidden={!show}>
      <button className="btn btn--solid sticky__btn" onClick={openContact} tabIndex={show ? 0 : -1}>
        <span className="sticky__long">{contact.cta}</span>
        <span className="sticky__short">{cta.nav}</span>
        <span className="sticky__note">{cta.noteShort}</span>
      </button>
    </div>
  );
}

export default function Blisko() {
  return (
    <div className="a6">
      <a className="skip" href="#main">
        Przejdź do treści
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <References />
        <About />
        <CaseStudy />
        <Problem />
        <Services />
        <Process />
        <ForWhom />
        <Articles />
        <Contact />
      </main>
      <Footer />
      <StickyCta />
    </div>
  );
}
