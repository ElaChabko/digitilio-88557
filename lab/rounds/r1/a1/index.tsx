/**
 * a1 · „Czerwony długopis”
 * Strona jako roboczy dokument strategii: niebiesko-czarny tusz długopisu na papierze
 * i czerwone poprawki redaktora – skreślenia, kółka, notatki na marginesie.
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
  cta,
} from "@lab/kit";

/* ------------------------------------------------------------------ */
/* Ślady czerwonego długopisu (SVG rysowane kreską)                     */
/* ------------------------------------------------------------------ */

function Strike({ children, delay = 0 }: { children: string; delay?: number }) {
  return (
    <span className="rp-strike">
      {children}
      <svg className="rp-strike__line" viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M2 13 C 40 9, 70 12, 110 9 S 170 10, 198 7"
          pathLength={1}
          style={{ animationDelay: `${delay}ms` }}
        />
      </svg>
    </span>
  );
}

function Circle({ className = "" }: { className?: string }) {
  return (
    <svg className={`rp-circle ${className}`} viewBox="0 0 120 80" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M70 6 C 30 2, 4 20, 6 42 C 8 66, 46 76, 78 72 C 108 68, 118 48, 112 30 C 106 12, 80 4, 52 8"
        pathLength={1}
      />
    </svg>
  );
}

function Underline() {
  return (
    <svg className="rp-under" viewBox="0 0 300 14" preserveAspectRatio="none" aria-hidden="true">
      <path d="M3 9 C 80 4, 160 12, 297 5" pathLength={1} />
    </svg>
  );
}

function LoopArrow() {
  return (
    <svg className="rp-loop" viewBox="0 0 1000 70" preserveAspectRatio="none" aria-hidden="true">
      <path d="M960 8 C 980 50, 900 62, 500 60 C 140 58, 40 56, 30 14" pathLength={1} />
      <path className="head" d="M14 30 L 30 10 L 46 28" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <div className="nav__in wrap">
        <a className="nav__brand" href="#top" aria-label={`${brand.name} – początek strony`}>
          <img src={brand.logoNav} alt="" width={40} height={40} />
          <span>{brand.name}</span>
        </a>
        <button
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="a1-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Zamknij" : "Menu"}
        </button>
        <nav id="a1-menu" className={`nav__menu ${open ? "is-open" : ""}`} aria-label="Główna">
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
          <button className="btn btn--small" onClick={openContact}>
            {cta.nav}
          </button>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  const [lead1, ...rest] = hero.titleLead.replace(/\.$/, "").split(" ");
  return (
    <section className="hero wrap" id="top" aria-labelledby="hero-title">
      <div className="hero__text">
        <h1 id="hero-title" className="hero__title">
          <span className="hero__lead">
            {lead1}{" "}
            {rest.map((w, i) => (
              <span key={w}>
                <Strike delay={700 + i * 260}>{w}</Strike>
                {i < rest.length - 1 ? " " : "."}
              </span>
            ))}
          </span>
          <span className="hero__accent">{hero.titleAccent}</span>
        </h1>
        <p className="hero__lede">{hero.lede}</p>
        <div className="hero__cta">
          <button className="btn" onClick={openContact}>
            {hero.cta}
          </button>
          <p className="note">{hero.note}</p>
        </div>
      </div>
      <figure className="print hero__print">
        <img src={photos.portrait.src} alt={photos.portrait.alt} width={photos.portrait.width} height={photos.portrait.height} />
        <figcaption>
          {brand.person}, {brand.role}
        </figcaption>
        <svg className="print__clip" viewBox="0 0 40 90" aria-hidden="true">
          <path d="M14 84 V 18 a 10 10 0 0 1 20 0 V 70 a 6 6 0 0 1 -12 0 V 26" />
        </svg>
      </figure>
    </section>
  );
}

function Problem() {
  return (
    <section className="sec wrap" aria-labelledby="problem-title">
      <div className="sec__head">
        <p className="kicker">{problem.eyebrow}</p>
        <h2 id="problem-title" className="h2">
          {problem.title}
        </h2>
        <p className="lede">{problem.lede}</p>
      </div>
      <ul className="problems">
        {problem.items.map((item) => (
          <li key={item.title} className="problems__item">
            <svg className="problems__mark" viewBox="0 0 24 34" aria-hidden="true">
              <path d="M5 9 C 5 3, 19 1, 19 9 C 19 15, 11 15, 12 22" />
              <path d="M12 29 l 0.4 0.6" />
            </svg>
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
    <section className="sec wrap" id="uslugi" aria-labelledby="services-title">
      <div className="sec__head">
        <p className="kicker">{services.eyebrow}</p>
        <h2 id="services-title" className="h2">
          {services.title}
        </h2>
        <p className="lede">{services.lede}</p>
      </div>
      <ol className="services">
        {services.items.map((s) => {
          const [when, ...what] = s.description.split(". ");
          return (
            <li key={s.title} className="services__item">
              <h3>{s.title}</h3>
              <p className="services__when">{what.length > 0 ? `${when}.` : when}</p>
              {what.length > 0 && <p className="services__what">{what.join(". ")}</p>}
            </li>
          );
        })}
      </ol>
      <p className="margin-note">{services.closing}</p>
    </section>
  );
}

function Process() {
  return (
    <section className="sec sec--ruled" id="jak-pracuje" aria-labelledby="process-title">
      <div className="wrap">
        <div className="sec__head">
          <p className="kicker">{process.eyebrow}</p>
          <h2 id="process-title" className="h2">
            {process.title}
          </h2>
          <p className="lede">{process.lede}</p>
        </div>
        <ol className="steps">
          {process.steps.map((s) => (
            <li key={s.number} className="steps__item">
              <span className="steps__num">
                {Number(s.number)}
                <Circle />
              </span>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </li>
          ))}
        </ol>
        <LoopArrow />
        <p className="statement">{process.closing}</p>
      </div>
    </section>
  );
}

function Proof() {
  const growth = caseStudy.sections.find((s) => s.type === "growth");
  const items = growth && growth.type === "growth" ? growth.items : [];
  const fb = items[0];
  const ig = items[1];
  const results = caseStudy.results.slice(1);
  const y = (v: number) => 260 - v / 8;
  return (
    <section className="sec wrap" id="wspolprace" aria-labelledby="proof-title">
      <div className="sec__head">
        <p className="kicker">Referencje i case study</p>
        <h2 id="proof-title" className="h2">
          Co mówią Klienci
        </h2>
      </div>

      <div className="refs">
        {references.map((r, i) => (
          <figure key={r.id} className={`ref ref--${i}`}>
            <a className="ref__sheet" href={r.letterImage} aria-label={`Skan referencji ${r.company}`}>
              <img src={r.letterImage} alt={`List referencyjny ${r.company}`} loading="lazy" />
            </a>
            <blockquote className="ref__quote">
              <p>
                „{r.quote}”
                <Underline />
              </p>
            </blockquote>
            <figcaption className="ref__who">
              <span className="ref__logo">
                <img src={r.logo} alt={r.company} loading="lazy" />
              </span>
              <span>
                <strong>{r.author}</strong>
                <br />
                {r.position}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      <article className="case" aria-labelledby="case-title">
        <div className="case__text">
          <p className="kicker">Case study, {caseStudy.period}</p>
          <h3 id="case-title" className="h3">
            {caseStudy.title}
          </h3>
          <p>{caseStudy.lead}</p>
          <a className="link" href={caseStudyHref}>
            Czytaj case study
          </a>
        </div>
        {fb && ig && (
          <figure className="case__chart">
            <svg viewBox="0 0 400 300" role="img" aria-labelledby="case-chart-t">
              <title id="case-chart-t">
                Obserwujący: Facebook {fb.from} do {fb.to}, Instagram {ig.from} do {ig.to}
              </title>
              <line className="axis" x1="56" y1="20" x2="56" y2="260" />
              <line className="axis" x1="270" y1="20" x2="270" y2="260" />
              <path className="slope slope--fb" d={`M56 ${y(443)} L270 ${y(1830)}`} />
              <path className="slope slope--ig" d={`M56 ${y(99)} L270 ${y(1207)}`} />
              <text x="46" y={y(443) + 5} textAnchor="end">{fb.from}</text>
              <text x="46" y={y(99) + 5} textAnchor="end">{ig.from}</text>
              <text x="282" y={y(1830) + 8} className="big">{fb.to}</text>
              <text x="282" y={y(1830) + 34} className="hand">{fb.name}</text>
              <text x="282" y={y(1207) + 8} className="big">{ig.to}</text>
              <text x="282" y={y(1207) + 34} className="hand">{ig.name}</text>
              <text x="56" y="288" textAnchor="middle" className="small">XII 2025</text>
              <text x="270" y="288" textAnchor="middle" className="small">VII 2026</text>
            </svg>
          </figure>
        )}
        <dl className="case__results">
          {results.map((r) => (
            <div key={r.value}>
              <dt>{r.value}</dt>
              <dd>{r.label}</dd>
            </div>
          ))}
        </dl>
      </article>
    </section>
  );
}

function About() {
  const [first, ...more] = about.paragraphs;
  const nameAt = first.indexOf(brand.person);
  return (
    <section className="sec wrap about" id="o-mnie" aria-labelledby="about-title">
      <figure className="print about__print">
        <img src={photos.about.src} alt={photos.about.alt} width={photos.about.width} height={photos.about.height} loading="lazy" />
      </figure>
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
        {more.map((p) => (
          <p key={p.slice(0, 20)}>{p}</p>
        ))}
        <ul className="stats">
          {stats.map((s) => (
            <li key={s.value}>
              <span className="stats__v">
                {s.value}
                <Circle />
              </span>
              <span className="stats__l">{s.label}</span>
              <span className="stats__h">{s.hint}</span>
            </li>
          ))}
        </ul>
        <p className="statement statement--left">{about.statement}</p>
        <button className="btn" onClick={openContact}>
          {about.cta}
        </button>
      </div>
    </section>
  );
}

function ForWhom() {
  return (
    <section className="sec sec--ruled" aria-labelledby="who-title">
      <div className="wrap">
        <div className="sec__head">
          <p className="kicker">{forWhom.eyebrow}</p>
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
          <ul>
            {benefits.items.map((b) => (
              <li key={b.title}>
                <svg className="gains__tick" viewBox="0 0 24 20" aria-hidden="true">
                  <path d="M2 11 C 5 13, 7 16, 9 18 C 12 11, 16 6, 23 1" />
                </svg>
                <strong>{b.title}.</strong> {b.description}
              </li>
            ))}
          </ul>
        </div>
        <p className="statement">{benefits.closing}</p>
      </div>
    </section>
  );
}

function Articles() {
  return (
    <section className="sec wrap" aria-labelledby="art-title">
      <div className="sec__head sec__head--row">
        <h2 id="art-title" className="h2">
          Baza wiedzy
        </h2>
        <a className="link" href="/baza-wiedzy">
          Wszystkie artykuły
        </a>
      </div>
      <ul className="articles">
        {articles.slice(0, 4).map((a) => (
          <li key={a.slug}>
            <a href={a.href} className="article">
              <img src={a.image} alt="" loading="lazy" />
              <span className="article__meta">
                {a.category}, {a.readTime}
              </span>
              <span className="article__title">{a.title}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact" aria-labelledby="contact-title">
      <div className="wrap contact__in">
        <p className="kicker">{contact.eyebrow}</p>
        <h2 id="contact-title" className="contact__title">
          {contact.title}
        </h2>
        <p className="lede">{contact.lede}</p>
        <button className="btn btn--big" onClick={openContact}>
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
      <div className="wrap foot__in">
        <div className="foot__brand">
          <img src={brand.logo} alt={brand.name} width={88} height={88} loading="lazy" />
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

export default function RedPen() {
  return (
    <div className="a1">
      <a className="skip" href="#main">
        Przejdź do treści
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Problem />
        <Services />
        <Process />
        <Proof />
        <About />
        <ForWhom />
        <Articles />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
