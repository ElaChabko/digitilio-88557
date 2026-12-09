/**
 * r2 · a1 · „Atrament”
 * Dokument strategii poprawiany ręcznie. Fioletowy atrament prowadzi tekst, notatki
 * i kółka; czerwień służy tylko do poprawek (skreślenia, znaki zapytania redaktora).
 * Kartki leżą na lawendowym polu, zamknięcie to pełna plama atramentu.
 */
import { useEffect, useState } from "react";
import "./style.css";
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

/* ------------------------------------------------------------------ */
/* Dane z case study                                                    */
/* ------------------------------------------------------------------ */

const growth = caseStudy.sections.find((s) => s.type === "growth");
const growthItems = growth && growth.type === "growth" ? growth.items : [];
const decision1 = caseStudy.sections.find((s) => s.type === "decision");
const cpcNote = decision1 && decision1.type === "decision" ? decision1.statement : "";
const spotlight = caseStudy.sections.find((s) => s.type === "spotlight");
const millionNote = spotlight && spotlight.type === "spotlight" ? spotlight.statement : "";
const caseResults = caseStudy.results.slice(1);

/* ------------------------------------------------------------------ */
/* Ślady pióra                                                         */
/* ------------------------------------------------------------------ */

function Strike({ children, delay = 0 }: { children: string; delay?: number }) {
  return (
    <span className="pen-strike">
      {children}
      <svg viewBox="0 0 200 24" preserveAspectRatio="none" aria-hidden="true">
        <path d="M3 15 C 45 10, 80 14, 118 10 S 172 11, 197 7" pathLength={1} style={{ animationDelay: `${delay}ms` }} />
      </svg>
    </span>
  );
}

function Loop({ className = "" }: { className?: string }) {
  return (
    <svg className={`ink-loop ${className}`} viewBox="0 0 120 80" preserveAspectRatio="none" aria-hidden="true" data-draw>
      <path d="M72 7 C 30 1, 3 20, 6 42 C 9 67, 47 77, 80 72 C 110 67, 119 46, 112 28 C 105 11, 79 4, 50 9" pathLength={1} />
    </svg>
  );
}

function Query() {
  return (
    <svg className="red-query" viewBox="0 0 26 38" aria-hidden="true" data-draw>
      <path d="M5 11 C 4 3, 21 1, 21 10 C 21 17, 12 17, 13 25" pathLength={1} />
      <path d="M13 32 l 0.5 0.8" />
    </svg>
  );
}

function Tick() {
  return (
    <svg className="ink-tick" viewBox="0 0 26 22" aria-hidden="true" data-draw>
      <path d="M2 12 C 5 14, 8 17, 10 20 C 13 12, 17 6, 24 1" pathLength={1} />
    </svg>
  );
}

function ReturnArrow() {
  return (
    <svg className="ink-return" viewBox="0 0 1000 80" preserveAspectRatio="none" aria-hidden="true" data-draw>
      <path d="M965 6 C 990 55, 900 70, 500 66 C 140 62, 42 60, 30 16" pathLength={1} />
      <path d="M14 34 L 30 12 L 48 32" pathLength={1} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Zachowanie: rysowanie przy wejściu w widok + przyklejony przycisk     */
/* ------------------------------------------------------------------ */

function useDrawOnView() {
  useEffect(() => {
    const marks = Array.from(document.querySelectorAll<SVGElement>(".a1 [data-draw]"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-drawn");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    marks.forEach((m) => io.observe(m));
    return () => io.disconnect();
  }, []);
}

function useFloatingCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const watched = Array.from(document.querySelectorAll(".a1 [data-cta-stop]"));
    const seen = new Map<Element, boolean>();
    const io = new IntersectionObserver((entries) => {
      // przycisk w hero blokuje pływający przycisk, dopóki jest widoczny albo jeszcze poniżej ekranu
      entries.forEach((e) =>
        seen.set(e.target, e.isIntersecting || (e.target.hasAttribute("data-cta-hero") && e.boundingClientRect.top > 0)),
      );
      setShow(![...seen.values()].some(Boolean));
    });
    watched.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return show;
}

/* ------------------------------------------------------------------ */

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <a className="nav__brand" href="#top" aria-label={`${brand.name} – początek strony`}>
        <img src={brand.logoNav} alt="" width={40} height={40} />
        <span>{brand.name}</span>
      </a>
      <button className="nav__toggle" aria-expanded={open} aria-controls="a1-menu" onClick={() => setOpen((v) => !v)}>
        {open ? "Zamknij" : "Menu"}
      </button>
      <nav id="a1-menu" className={`nav__menu${open ? " is-open" : ""}`} aria-label="Główna">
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
    </header>
  );
}

function Hero() {
  const words = hero.titleLead.replace(/\.$/, "").split(" ");
  const [first, ...struck] = words;
  return (
    <section className="sheet hero" id="top" aria-labelledby="a1-hero-title">
      <p className="hand hero__sign">
        {brand.person}, {brand.role}
      </p>
      <h1 id="a1-hero-title" className="hero__title">
        <span className="hero__lead">
          {first}{" "}
          {struck.map((w, i) => (
            <span key={w}>
              <Strike delay={650 + i * 320}>{w}</Strike>
              {i < struck.length - 1 ? " " : "."}
            </span>
          ))}
        </span>{" "}
        <span className="hero__accent">{hero.titleAccent}</span>
      </h1>
      <div className="hero__act" data-cta-stop data-cta-hero>
        <button className="btn btn--ink" onClick={openContact}>
          {hero.cta}
          <svg className="btn__ring" viewBox="0 0 300 80" preserveAspectRatio="none" aria-hidden="true">
            <path d="M178 6 C 80 0, 6 14, 5 40 C 4 68, 92 77, 170 74 C 250 71, 296 56, 294 36 C 292 14, 236 5, 140 7" pathLength={1} />
          </svg>
        </button>
        <p className="note">{hero.note}</p>
      </div>
    </section>
  );
}

function References() {
  return (
    <section className="refs" aria-labelledby="a1-refs-title">
      <h2 id="a1-refs-title" className="hand refs__title">
        Referencje
      </h2>
      <ul className="refs__list">
        {references.map((r, i) => (
          <li key={r.id} className={`slip slip--${i}`}>
            <svg className="slip__clip" viewBox="0 0 30 80" aria-hidden="true">
              <path d="M10 76 V 16 a 8 8 0 0 1 16 0 V 62 a 5 5 0 0 1 -10 0 V 24" />
            </svg>
            <blockquote>
              <p>„{r.quote}”</p>
            </blockquote>
            <div className="slip__who">
              <span className="slip__logo">
                <img src={r.logo} alt={r.company} loading="lazy" />
              </span>
              <p>
                <strong>{r.author}</strong>
                <br />
                {r.position}
              </p>
            </div>
            <a className="link slip__letter" href={r.letterImage}>
              List referencyjny
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function CaseStudy() {
  const fb = growthItems[0];
  const ig = growthItems[1];
  const y = (v: number) => 250 - v / 8.4;
  return (
    <section className="sheet sheet--case" id="case" aria-labelledby="a1-case-title">
      <div className="case">
        <header className="case__head">
          <p className="case__meta">
            Case study, {caseStudy.period}
          </p>
          <h2 id="a1-case-title" className="h2">
            {caseStudy.title}
          </h2>
        </header>

        {fb && ig && (
          <figure className="case__chart">
            <svg viewBox="0 0 420 300" role="img" aria-labelledby="a1-chart-t">
              <title id="a1-chart-t">
                Obserwujący od grudnia 2025 do lipca 2026: Facebook z {fb.from} do {fb.to}, Instagram z {ig.from} do {ig.to}
              </title>
              <line className="axis" x1="70" y1="24" x2="70" y2="256" />
              <line className="axis" x1="290" y1="24" x2="290" y2="256" />
              <path className="slope" d={`M70 ${y(443)} L290 ${y(1830)}`} pathLength={1} data-draw />
              <path className="slope slope--ig" d={`M70 ${y(99)} L290 ${y(1207)}`} pathLength={1} data-draw />
              <circle className="dot" cx="70" cy={y(443)} r="5" />
              <circle className="dot" cx="290" cy={y(1830)} r="5" />
              <circle className="dot dot--ig" cx="70" cy={y(99)} r="5" />
              <circle className="dot dot--ig" cx="290" cy={y(1207)} r="5" />
              <text x="58" y={y(443) + 6} textAnchor="end">{fb.from}</text>
              <text x="58" y={y(99) + 6} textAnchor="end">{ig.from}</text>
              <text x="306" y={y(1830) + 10} className="big">{fb.to}</text>
              <text x="306" y={y(1830) + 34} className="hand-t">{fb.name}</text>
              <text x="306" y={y(1207) + 10} className="big">{ig.to}</text>
              <text x="306" y={y(1207) + 34} className="hand-t">{ig.name}</text>
              <text x="70" y="286" textAnchor="middle" className="small">XII 2025</text>
              <text x="290" y="286" textAnchor="middle" className="small">VII 2026</text>
            </svg>
            <Loop className="case__loop" />
          </figure>
        )}

        <dl className="case__results">
          {caseResults.map((r) => (
            <div key={r.value}>
              <dt>{r.value}</dt>
              <dd>{r.label}</dd>
            </div>
          ))}
        </dl>

        <aside className="case__notes" aria-label="Notatki na marginesie">
          {cpcNote && <p className="hand margin-note">{cpcNote}</p>}
          {millionNote && <p className="hand margin-note margin-note--2">{millionNote}</p>}
        </aside>

        <a className="link case__more" href={caseStudyHref}>
          Czytaj całe case study
        </a>
      </div>
    </section>
  );
}

function About() {
  const [firstP] = about.paragraphs;
  const nameAt = firstP.indexOf(brand.person);
  return (
    <section className="about" id="o-mnie" aria-labelledby="a1-about-title">
      <div className="about__photo">
        <img src={photos.portrait.src} alt={photos.portrait.alt} width={photos.portrait.width} height={photos.portrait.height} loading="lazy" />
      </div>
      <div className="about__text">
        <h2 id="a1-about-title" className="h2">
          {about.title}
        </h2>
        <p className="about__p">
          {firstP.slice(0, nameAt)}
          <strong>{brand.person}</strong>
          {firstP.slice(nameAt + brand.person.length)}
        </p>
        <ul className="stats">
          {stats.map((s) => (
            <li key={s.value}>
              <span className="stats__v">
                {s.value}
                <Loop />
              </span>
              <span className="stats__l">{s.label}</span>
              <span className="stats__h">{s.hint}</span>
            </li>
          ))}
        </ul>
        <p className="hand about__statement">{about.statement}</p>
      </div>
    </section>
  );
}

function Problem() {
  return (
    <section className="sheet" aria-labelledby="a1-problem-title">
      <p className="hand kicker">{problem.eyebrow}</p>
      <h2 id="a1-problem-title" className="h2 h2--wide">
        {problem.title}
      </h2>
      <ul className="queries">
        {problem.items.map((item) => (
          <li key={item.title}>
            <Query />
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Services() {
  return (
    <section className="sheet" id="uslugi" aria-labelledby="a1-services-title">
      <p className="hand kicker">{services.eyebrow}</p>
      <h2 id="a1-services-title" className="h2">
        {services.title}
      </h2>
      <p className="lede">{services.lede}</p>
      <ol className="svc">
        {services.items.map((s) => {
          const cut = s.description.indexOf(". ");
          const when = cut > 0 ? s.description.slice(0, cut + 1) : s.description;
          const what = cut > 0 ? s.description.slice(cut + 2) : "";
          return (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p className="svc__when">{when}</p>
              {what && <p className="svc__what">{what}</p>}
            </li>
          );
        })}
      </ol>
      <p className="hand margin-note margin-note--inline">{services.closing}</p>
    </section>
  );
}

function Process() {
  return (
    <section className="process" id="jak-pracuje" aria-labelledby="a1-process-title">
      <div className="process__in">
        <h2 id="a1-process-title" className="h2">
          {process.title}
        </h2>
        <p className="lede">{process.lede}</p>
        <ol className="steps">
          {process.steps.map((s) => (
            <li key={s.number}>
              <span className="steps__n">
                {Number(s.number)}
                <Loop />
              </span>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </li>
          ))}
        </ol>
        <ReturnArrow />
        <p className="process__closing">{process.closing}</p>
      </div>
    </section>
  );
}

function ForWhom() {
  return (
    <section className="sheet" aria-labelledby="a1-who-title">
      <h2 id="a1-who-title" className="h2 h2--wide">
        {forWhom.title}
      </h2>
      <ul className="who">
        {forWhom.situations.map((s) => (
          <li key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.description}</p>
          </li>
        ))}
      </ul>
      <div className="gains">
        <h3 className="h3">{benefits.title}</h3>
        <ul>
          {benefits.items.map((b) => (
            <li key={b.title}>
              <Tick />
              <p>
                <strong>{b.title}.</strong> {b.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
      <p className="closing-line">{benefits.closing}</p>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact" id="kontakt" aria-labelledby="a1-contact-title" data-cta-stop>
      <p className="hand contact__kicker">{contact.eyebrow}</p>
      <h2 id="a1-contact-title" className="contact__title">
        {contact.title}
      </h2>
      <p className="contact__lede">{contact.lede}</p>
      <button className="btn btn--paper" onClick={openContact}>
        {contact.cta}
        <svg className="btn__ring" viewBox="0 0 300 80" preserveAspectRatio="none" aria-hidden="true">
          <path d="M178 6 C 80 0, 6 14, 5 40 C 4 68, 92 77, 170 74 C 250 71, 296 56, 294 36 C 292 14, 236 5, 140 7" pathLength={1} />
        </svg>
      </button>
      <p className="contact__note">{contact.note}</p>
    </section>
  );
}

function Footer() {
  return (
    <footer className="foot" data-cta-stop>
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
    </footer>
  );
}

export default function Atrament() {
  useDrawOnView();
  const showCta = useFloatingCta();
  return (
    <div className="a1">
      <a className="skip" href="#main">
        Przejdź do treści
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <References />
        <CaseStudy />
        <About />
        <Problem />
        <Services />
        <Process />
        <ForWhom />
        <Contact />
      </main>
      <Footer />
      <button className={`float-cta${showCta ? " is-on" : ""}`} onClick={openContact} tabIndex={showCta ? 0 : -1} aria-hidden={!showCta}>
        <span className="float-cta__long">{cta.primaryAlt}</span>
        <span className="float-cta__short">{cta.nav}</span>
      </button>
    </div>
  );
}
