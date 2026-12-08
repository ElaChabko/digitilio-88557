/**
 * a2 · „Macierz”
 * Strona zbudowana na geście ustalania priorytetów: teraz / może poczekać / rezygnujemy.
 * Kolorowe pola z tła zdjęć Eli (fiolet, barwinek, róż), szeroki Unbounded, modułowa siatka.
 */
import { useEffect, useState } from "react";
import { LayoutGroup, MotionConfig, motion } from "framer-motion";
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
/* Tablica priorytetów w hero                                          */
/* ------------------------------------------------------------------ */

type Bucket = "pile" | "now" | "later" | "drop";

const BUCKETS: { id: Exclude<Bucket, "pile">; label: string }[] = [
  { id: "now", label: "Teraz" },
  { id: "later", label: "Może poczekać" },
  { id: "drop", label: "Rezygnujemy" },
];

/* Słowa z treści strony (problem, usługi, dla kogo). Nic nie jest ułożone z góry –
   to odwiedzający decyduje, gdzie co trafia. */
const CHIPS: { id: string; label: string }[] = [
  { id: "strona", label: "Strona" },
  { id: "social", label: "Social media" },
  { id: "content", label: "Content" },
  { id: "kampanie", label: "Kampanie" },
  { id: "analityka", label: "Analityka" },
  { id: "narzedzia", label: "Nowe narzędzia" },
  { id: "kanal", label: "Kolejny kanał" },
];

const NEXT: Record<Bucket, Bucket> = {
  pile: "now",
  now: "later",
  later: "drop",
  drop: "pile",
};

function Board() {
  const [placed, setPlaced] = useState<Record<string, Bucket>>(() =>
    Object.fromEntries(CHIPS.map((c) => [c.id, "pile" as Bucket])),
  );
  const [intro, setIntro] = useState(true);

  useEffect(() => {
    const t = window.setTimeout(() => setIntro(false), 1600);
    return () => window.clearTimeout(t);
  }, []);

  const move = (id: string) => setPlaced((p) => ({ ...p, [id]: NEXT[p[id]] }));
  const reset = () => setPlaced(Object.fromEntries(CHIPS.map((c) => [c.id, "pile" as Bucket])));

  const chipsIn = (b: Bucket) => CHIPS.filter((c) => placed[c.id] === b);
  const labelOf = (b: Bucket) => BUCKETS.find((x) => x.id === b)?.label ?? "Do ułożenia";
  const anyPlaced = CHIPS.some((c) => placed[c.id] !== "pile");

  const chip = (c: (typeof CHIPS)[number], i: number) => (
    <motion.li key={c.id} layout layoutId={c.id} transition={{ type: "spring", stiffness: 380, damping: 32 }}>
      <button
        type="button"
        className={`chip chip--${placed[c.id]} ${intro ? "chip--intro" : ""}`}
        style={intro ? { animationDelay: `${300 + i * 90}ms` } : undefined}
        onClick={() => move(c.id)}
        aria-label={`${c.label}: ${labelOf(placed[c.id])}. Przenieś do: ${labelOf(NEXT[placed[c.id]])}`}
      >
        {c.label}
      </button>
    </motion.li>
  );

  return (
    <figure className="board" aria-labelledby="board-cap">
      <div className="board__top">
        <p className="board__hint">Kliknij element, żeby przenieść go do kolumny.</p>
        {anyPlaced && (
          <button type="button" className="board__reset" onClick={reset}>
            Wyczyść tablicę
          </button>
        )}
      </div>
      <LayoutGroup>
        <ul className="board__pile" aria-label="Do ułożenia">
          {chipsIn("pile").map(chip)}
        </ul>
        <div className="board__cols">
          {BUCKETS.map((b) => (
            <div key={b.id} className={`col col--${b.id}`}>
              <p className="col__label">{b.label}</p>
              <ul className="col__list" aria-label={b.label}>
                {chipsIn(b.id).map(chip)}
              </ul>
            </div>
          ))}
        </div>
      </LayoutGroup>
      <figcaption id="board-cap" className="board__cap">
        {benefits.items[1].description}
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <div className="nav__in wrap">
        <a className="nav__brand" href="#top">
          <img src={brand.logoNav} alt="" width={44} height={44} />
          <span>{brand.name}</span>
        </a>
        <button className="nav__toggle" aria-expanded={open} aria-controls="a2-menu" onClick={() => setOpen((v) => !v)}>
          <span aria-hidden="true" className="nav__burger" />
          <span className="sr">Menu</span>
        </button>
        <nav id="a2-menu" className={`nav__menu ${open ? "is-open" : ""}`} aria-label="Główna">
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
          <button className="pill pill--violet" onClick={openContact}>
            {cta.nav}
          </button>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero wrap" id="top" aria-labelledby="hero-title">
      <div className="hero__text">
        <h1 id="hero-title" className="display">
          <span className="hero__lead">{hero.titleLead}</span> {hero.titleAccent}
        </h1>
        <p className="hero__lede">{hero.lede}</p>
        <div className="hero__cta">
          <button className="pill pill--violet pill--big" onClick={openContact}>
            {hero.cta}
          </button>
          <p className="note">{hero.note}</p>
        </div>
      </div>
      <Board />
    </section>
  );
}

function Logos() {
  return (
    <section className="logos wrap" aria-label="Referencje">
      <p className="logos__label">Referencje</p>
      <ul>
        {references.map((r) => (
          <li key={r.id}>
            <a href="#referencje" className="logos__tile">
              <img src={r.logo} alt={r.company} loading="lazy" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Problem() {
  return (
    <section className="field field--violet" aria-labelledby="problem-title">
      <div className="wrap problem">
        <div className="problem__head">
          <p className="eyebrow">{problem.eyebrow}</p>
          <h2 id="problem-title" className="h2">
            {problem.title}
          </h2>
          <p className="lede">{problem.lede}</p>
        </div>
        <ul className="problem__grid">
          {problem.items.map((it) => (
            <li key={it.title}>
              <h3>{it.title}</h3>
              <p>{it.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="sec wrap" id="uslugi" aria-labelledby="services-title">
      <div className="sec__head">
        <p className="eyebrow">{services.eyebrow}</p>
        <h2 id="services-title" className="h2">
          {services.title}
        </h2>
        <p className="lede">{services.lede}</p>
      </div>
      <ol className="stairs">
        {services.items.map((s, i) => (
          <li key={s.title} className={`stair stair--${i}`}>
            <h3>{s.title}</h3>
            <p>{s.description}</p>
          </li>
        ))}
      </ol>
      <p className="aside">{services.closing}</p>
    </section>
  );
}

function Process() {
  return (
    <section className="field field--peri" id="jak-pracuje" aria-labelledby="process-title">
      <div className="wrap">
        <div className="sec__head">
          <p className="eyebrow">{process.eyebrow}</p>
          <h2 id="process-title" className="h2">
            {process.title}
          </h2>
          <p className="lede">{process.lede}</p>
        </div>
        <ol className="track">
          {process.steps.map((s) => (
            <li key={s.number}>
              <span className="track__n" aria-hidden="true">
                {s.number}
              </span>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </li>
          ))}
        </ol>
        <p className="quote-line">{process.closing}</p>
      </div>
    </section>
  );
}

function Case() {
  const growth = caseStudy.sections.find((s) => s.type === "growth");
  const items = growth && growth.type === "growth" ? growth.items : [];
  const max = Math.max(...items.map((i) => Number(i.to)));
  return (
    <section className="sec wrap" id="wspolprace" aria-labelledby="case-title">
      <article className="case">
        <div className="case__text">
          <p className="eyebrow">Case study</p>
          <h2 id="case-title" className="h3">
            {caseStudy.title}
          </h2>
          <p>{caseStudy.lead}</p>
          <p className="case__meta">
            {caseStudy.period}
          </p>
          <a className="pill pill--ghost" href={caseStudyHref}>
            Czytaj case study
          </a>
        </div>
        <div className="case__data">
          {items.map((it) => (
            <div key={it.name} className="bars" role="img" aria-label={`${it.name}: z ${it.from} do ${it.to} obserwujących`}>
              <p className="bars__name">{it.name}</p>
              <div className="bars__row">
                <span className="bar bar--from" style={{ width: `${(Number(it.from) / max) * 100}%` }} />
                <span className="bars__v">{it.from}</span>
              </div>
              <div className="bars__row">
                <span className="bar bar--to" style={{ width: `${(Number(it.to) / max) * 100}%` }} />
                <span className="bars__v bars__v--big">{it.to}</span>
              </div>
            </div>
          ))}
          <dl className="case__results">
            {caseStudy.results.slice(1).map((r) => (
              <div key={r.value}>
                <dt>{r.value}</dt>
                <dd>{r.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </article>
    </section>
  );
}

function References() {
  return (
    <section className="sec wrap refs" id="referencje" aria-labelledby="refs-title">
      <h2 id="refs-title" className="h2 refs__title">
        Referencje
      </h2>
      <ul className="refs__list">
        {references.map((r, i) => (
          <li key={r.id} className={`ref ref--${i}`}>
            <blockquote>
              <p>{r.quote}</p>
            </blockquote>
            <p className="ref__desc">{r.description}</p>
            <div className="ref__foot">
              <span className="ref__logo">
                <img src={r.logo} alt="" loading="lazy" />
              </span>
              <p>
                <strong>{r.author}</strong>
                <br />
                {r.position}
              </p>
              <a className="ref__letter" href={r.letterImage}>
                <img src={r.letterImage} alt={`List referencyjny ${r.company}`} loading="lazy" />
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function About() {
  const [first, ...more] = about.paragraphs;
  const at = first.indexOf(brand.person);
  return (
    <section className="field field--ink" id="o-mnie" aria-labelledby="about-title">
      <div className="wrap about">
        <div className="about__media">
          <img src={photos.about.src} alt={photos.about.alt} width={photos.about.width} height={photos.about.height} loading="lazy" />
          <ul className="about__stats">
            {stats.map((s) => (
              <li key={s.value}>
                <span className="about__v">{s.value}</span>
                <span>
                  {s.label}
                  <small>{s.hint}</small>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="about__text">
          <p className="eyebrow">{about.eyebrow}</p>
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
          <p className="about__statement">{about.statement}</p>
          <button className="pill pill--pink pill--big" onClick={openContact}>
            {about.cta}
          </button>
        </div>
      </div>
    </section>
  );
}

function ForWhom() {
  return (
    <section className="sec wrap" aria-labelledby="who-title">
      <div className="sec__head">
        <p className="eyebrow">{forWhom.eyebrow}</p>
        <h2 id="who-title" className="h2">
          {forWhom.title}
        </h2>
        <p className="lede">{forWhom.lede}</p>
      </div>
      <ul className="who">
        {forWhom.situations.map((s) => (
          <li key={s.title}>
            <span className="tag">{s.eyebrow}</span>
            <h3>{s.title}</h3>
            <p>{s.description}</p>
          </li>
        ))}
      </ul>
      <div className="gains">
        <div className="gains__head">
          <h3 className="h3">{benefits.title}</h3>
          <p>{benefits.closing}</p>
        </div>
        <dl className="gains__list">
          {benefits.items.map((b) => (
            <div key={b.title}>
              <dt>{b.title}</dt>
              <dd>{b.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Articles() {
  return (
    <section className="sec wrap" aria-labelledby="art-title">
      <div className="sec__row">
        <h2 id="art-title" className="h2">
          Baza wiedzy
        </h2>
        <a className="pill pill--ghost" href="/baza-wiedzy">
          Wszystkie artykuły
        </a>
      </div>
      <ul className="arts">
        {articles.slice(0, 4).map((a) => (
          <li key={a.slug}>
            <a href={a.href} className="art">
              <img src={a.image} alt="" loading="lazy" />
              <span className="tag">{a.category}</span>
              <span className="art__t">{a.title}</span>
              <span className="art__m">{a.readTime}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Contact() {
  return (
    <section className="wrap" aria-labelledby="contact-title">
      <div className="cta-block">
        <p className="eyebrow">{contact.eyebrow}</p>
        <h2 id="contact-title" className="display display--cta">
          {contact.title}
        </h2>
        <p className="lede">{contact.lede}</p>
        <div className="cta-block__act">
          <button className="pill pill--white pill--big" onClick={openContact}>
            {contact.cta}
          </button>
          <p className="note">{contact.note}</p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="foot wrap">
      <div className="foot__brand">
        <img src={brand.logo} alt={brand.name} width={96} height={96} loading="lazy" />
        <p>
          <strong>{brand.person}</strong>
          <br />
          {brand.role}
        </p>
        <a href={brand.linkedin}>LinkedIn</a>
      </div>
      <div className="foot__certs">
        <h2 className="foot__h">{certificates.title}</h2>
        <ul className="foot__chips">
          {certificates.items.map((c) => (
            <li key={c.label}>
              <a className="tag tag--link" href={c.href}>
                {c.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="foot__badges">
          {certificates.badges.map((b) => (
            <img key={b.alt} src={b.src} alt={b.alt} width={80} height={80} loading="lazy" />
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

export default function Matrix() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="a2">
        <a className="skip" href="#main">
          Przejdź do treści
        </a>
        <Nav />
        <main id="main">
          <Hero />
          <Logos />
          <Problem />
          <Services />
          <Process />
          <Case />
          <References />
          <About />
          <ForWhom />
          <Articles />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
