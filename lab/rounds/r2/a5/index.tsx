/**
 * a5 · „Popołudnie”
 * Ciepło wieczornej rozmowy (r1/a3) przełożone na światło dnia: ukośne smugi morelowego
 * słońca padają przez lawendową stronę i zdjęcie Eli. Newsreader + Instrument Sans.
 */
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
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
/* Pomocnicze                                                           */
/* ------------------------------------------------------------------ */

/** Dodaje klasę is-in, gdy element wejdzie w widok (raz). */
function useInView<T extends Element>(threshold = 0.3) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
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

/** Smugi światła: ukośne pasy morelowego słońca. Dekoracja. */
function SunShafts({ className = "" }: { className?: string }) {
  return (
    <div className={`sun ${className}`} aria-hidden="true">
      <span className="sun__glow" />
      <span className="sun__shaft sun__shaft--1" />
      <span className="sun__shaft sun__shaft--2" />
      <span className="sun__shaft sun__shaft--3" />
    </div>
  );
}

/* ------------------------------------------------------------------ */

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <div className="nav__in">
        <a className="nav__brand" href="#top" aria-label={`${brand.name} – początek strony`}>
          <img src={brand.logoNav} alt="" width={40} height={40} />
          <span>{brand.name}</span>
        </a>
        <button
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="a5-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Zamknij" : "Menu"}
        </button>
        <nav id="a5-menu" className={`nav__menu ${open ? "is-open" : ""}`} aria-label="Główna">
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

function Hero({ ctaRef }: { ctaRef: React.RefObject<HTMLDivElement> }) {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  // Słońce „przesuwa się” po niebie, gdy strona się przewija.
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 5]);
  const opacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.55]);

  return (
    <section className="hero" id="top" ref={sectionRef} aria-labelledby="hero-title">
      <div className="hero__photo">
        <img
          src={photos.desk.src}
          alt={photos.desk.alt}
          width={photos.desk.width}
          height={photos.desk.height}
        />
      </div>

      <motion.div
        className="hero__light"
        style={reduce ? undefined : { x, y, rotate, opacity }}
        initial={reduce ? false : { opacity: 0 }}
        animate={reduce ? undefined : { opacity: 1 }}
        transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <SunShafts />
      </motion.div>

      <div className="hero__text">
        <h1 id="hero-title" className="hero__title">
          <span className="hero__lead">{hero.titleLead}</span>
          <span className="hero__accent">{hero.titleAccent}</span>
        </h1>
        <div className="hero__cta" ref={ctaRef}>
          <button className="btn btn--violet btn--big" onClick={openContact}>
            {hero.cta}
          </button>
          <p className="note">{hero.note}</p>
        </div>
      </div>
    </section>
  );
}

function References() {
  return (
    <section className="refs" id="referencje" aria-labelledby="refs-title">
      <div className="wrap">
        <h2 id="refs-title" className="refs__title">
          Referencje
        </h2>
        <div className="refs__list">
          {references.map((r, i) => (
            <figure key={r.id} className={`ref ref--${i}`}>
              <blockquote>
                <p>„{r.quote}”</p>
              </blockquote>
              <figcaption className="ref__who">
                <span className="ref__logo">
                  <img src={r.logo} alt={r.company} loading="lazy" />
                </span>
                <span className="ref__name">
                  <strong>{r.author}</strong>
                  <span>{r.position}</span>
                  <a href={r.letterImage}>List referencyjny</a>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function CaseStudy() {
  const growth = caseStudy.sections.find((s) => s.type === "growth");
  const comparison = caseStudy.sections.find((s) => s.type === "comparison");
  const items = growth?.type === "growth" ? growth.items : [];
  const fb = items[0];
  const ig = items[1];
  const [from, to] = (fb?.period ?? "").split(" → ");
  const [titleMain, titleSub] = caseStudy.title.split(/\.\s+/);
  const results = caseStudy.results.slice(1);
  const compare = comparison?.type === "comparison" ? comparison : null;
  const maxCompare = compare ? Math.max(...compare.items.map((c) => Number(c.primaryValue))) : 1;

  const [chartRef, chartIn] = useInView<HTMLDivElement>(0.35);
  const yOf = (v: number) => 300 - (v / 2000) * 270;

  return (
    <section className="case" id="wspolprace" aria-labelledby="case-title">
      <SunShafts className="sun--case" />
      <div className="wrap case__in">
        <header className="case__head">
          <p className="case__meta">Case study, {caseStudy.period}</p>
          <h2 id="case-title" className="case__title">
            {titleMain}.
          </h2>
          {titleSub && <p className="case__sub">{titleSub}</p>}
        </header>

        <div className={`case__grid ${chartIn ? "is-in" : ""}`} ref={chartRef}>
          {fb && ig && (
            <figure className="slope">
              <svg viewBox="0 0 560 348" role="img" aria-labelledby="a5-slope-t">
                <title id="a5-slope-t">
                  Obserwujący: {fb.name} z {fb.from} do {fb.to}, {ig.name} z {ig.from} do {ig.to} ({fb.period})
                </title>
                <defs>
                  <linearGradient id="a5-ray-fb" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0" stopColor="#FFEBD2" stopOpacity="0.55" />
                    <stop offset="1" stopColor="#FFD7A0" />
                  </linearGradient>
                  <linearGradient id="a5-ray-ig" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0" stopColor="#E8DDF6" stopOpacity="0.45" />
                    <stop offset="1" stopColor="#E8DDF6" />
                  </linearGradient>
                </defs>
                <line className="slope__axis" x1="96" y1="22" x2="96" y2="304" />
                <line className="slope__axis" x1="420" y1="22" x2="420" y2="304" />
                <path
                  className="slope__line slope__line--fb"
                  d={`M96 ${yOf(443)} C 230 ${yOf(443)}, 290 ${yOf(1830)}, 420 ${yOf(1830)}`}
                  pathLength={1}
                />
                <path
                  className="slope__line slope__line--ig"
                  d={`M96 ${yOf(99)} C 230 ${yOf(99)}, 290 ${yOf(1207)}, 420 ${yOf(1207)}`}
                  pathLength={1}
                />
                <circle className="slope__dot slope__dot--fb" cx="96" cy={yOf(443)} r="5" />
                <circle className="slope__dot slope__dot--ig" cx="96" cy={yOf(99)} r="5" />
                <circle className="slope__dot slope__dot--fb slope__end" cx="420" cy={yOf(1830)} r="7" />
                <circle className="slope__dot slope__dot--ig slope__end" cx="420" cy={yOf(1207)} r="7" />
                <text className="slope__from" x="84" y={yOf(443) + 6} textAnchor="end">
                  {fb.from}
                </text>
                <text className="slope__from" x="84" y={yOf(99) + 6} textAnchor="end">
                  {ig.from}
                </text>
                <text className="slope__to slope__to--fb" x="438" y={yOf(1830) + 15}>
                  {fb.to}
                </text>
                <text className="slope__name" x="440" y={yOf(1830) + 40}>
                  {fb.name}
                </text>
                <text className="slope__to slope__to--ig" x="438" y={yOf(1207) + 15}>
                  {ig.to}
                </text>
                <text className="slope__name" x="440" y={yOf(1207) + 40}>
                  {ig.name}
                </text>
                <text className="slope__when" x="96" y="338" textAnchor="middle">
                  {from}
                </text>
                <text className="slope__when" x="420" y="338" textAnchor="middle">
                  {to}
                </text>
              </svg>
              <figcaption>Obserwujący profile gabinetu</figcaption>
            </figure>
          )}

          {compare && (
            <div className="compare">
              <p className="compare__intro">{compare.intro[compare.intro.length - 1]}</p>
              <ul>
                {compare.items.map((c) => (
                  <li key={c.name}>
                    <span className="compare__name">{c.name}</span>
                    <span className="compare__bar">
                      <span style={{ width: `${(Number(c.primaryValue) / maxCompare) * 100}%` }} />
                    </span>
                    <span className="compare__val">
                      <strong>{c.primaryValue}</strong> {c.primaryLabel}
                      {c.secondaryValue && (
                        <>
                          , <strong>{c.secondaryValue}</strong> {c.secondaryLabel}
                        </>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
              {compare.statement && <p className="compare__statement">{compare.statement}</p>}
            </div>
          )}
        </div>

        <dl className="case__results">
          {results.map((r) => (
            <div key={r.value}>
              <dt>{r.value}</dt>
              <dd>
                <span className="case__label">{r.label}</span>
                {r.description && <span className="case__desc">{r.description}</span>}
              </dd>
            </div>
          ))}
        </dl>

        <a className="link link--light" href={caseStudyHref}>
          Czytaj całe case study
        </a>
      </div>
    </section>
  );
}

function Problem() {
  return (
    <section className="problem wrap" aria-labelledby="problem-title">
      <div className="problem__head">
        <p className="kicker">{problem.eyebrow}</p>
        <h2 id="problem-title" className="h2">
          {problem.title}
        </h2>
      </div>
      <ul className="problem__list">
        {problem.items.map((item) => (
          <li key={item.title}>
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
    <section className="services" id="uslugi" aria-labelledby="services-title">
      <div className="wrap">
        <div className="services__head">
          <p className="kicker">{services.eyebrow}</p>
          <h2 id="services-title" className="h2">
            {services.title}
          </h2>
          <p className="lede">{services.lede}</p>
        </div>
        <ul className="services__list">
          {services.items.map((s) => {
            const [when, ...what] = s.description.split(". ");
            return (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <div>
                  <p className="services__when">{what.length > 0 ? `${when}.` : when}</p>
                  {what.length > 0 && <p>{what.join(". ")}</p>}
                </div>
              </li>
            );
          })}
        </ul>
        <p className="services__closing">{services.closing}</p>
      </div>
    </section>
  );
}

function Process() {
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  // Punkty na łuku drogi słońca (viewBox 1000×240).
  // x = lewa krawędź kolumn kroków, y wyliczone z krzywej.
  const pts = [
    [22, 208],
    [286, 50],
    [550, 23],
    [814, 87],
  ];
  return (
    <section className="process wrap" id="jak-pracuje" aria-labelledby="process-title">
      <div className="process__head">
        <p className="kicker">{process.eyebrow}</p>
        <h2 id="process-title" className="h2">
          {process.title}
        </h2>
        <p className="lede">{process.lede}</p>
      </div>
      <div className={`process__arc ${inView ? "is-in" : ""}`} ref={ref}>
        <svg viewBox="0 0 1000 240" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
          <path className="arc__path" d="M0 236 C 200 -50, 800 -50, 1000 236" pathLength={1} />
          {pts.map(([cx, cy], i) => (
            <g key={i} className="arc__stop" style={{ transitionDelay: `${300 + i * 260}ms` }}>
              <circle className="arc__halo" cx={cx} cy={cy} r="26" />
              <circle className="arc__dot" cx={cx} cy={cy} r="9" />
            </g>
          ))}
        </svg>
      </div>
      <ol className="process__steps">
        {process.steps.map((s) => (
          <li key={s.number}>
            <span className="process__num">{Number(s.number)}</span>
            <h3>{s.title}</h3>
            <p>{s.description}</p>
          </li>
        ))}
      </ol>
      <p className="statement">{process.closing}</p>
    </section>
  );
}

function About() {
  const [first, second] = about.paragraphs;
  const nameAt = first.indexOf(brand.person);
  return (
    <section className="about" id="o-mnie" aria-labelledby="about-title">
      <div className="wrap about__grid">
        <figure className="about__photo">
          <img
            src={photos.about.src}
            alt={photos.about.alt}
            width={photos.about.width}
            height={photos.about.height}
            loading="lazy"
          />
          <SunShafts className="sun--photo" />
        </figure>
        <div className="about__text">
          <p className="kicker">{about.eyebrow}</p>
          <h2 id="about-title" className="h2">
            {about.title}
          </h2>
          <p>
            {nameAt >= 0 ? (
              <>
                {first.slice(0, nameAt)}
                <strong>{brand.person}</strong>
                {first.slice(nameAt + brand.person.length)}
              </>
            ) : (
              first
            )}
          </p>
          <p>{second}</p>
        </div>
      </div>
      <div className="stats">
        <ul className="wrap stats__list">
          {stats.map((s) => (
            <li key={s.value}>
              <span className="stats__v">{s.value}</span>
              <span className="stats__l">{s.label}</span>
              <span className="stats__h">{s.hint}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="wrap about__close">
        <p className="statement">{about.statement}</p>
        <button className="btn btn--violet" onClick={openContact}>
          {about.cta}
        </button>
      </div>
    </section>
  );
}

function ForWhom() {
  return (
    <section className="who" aria-labelledby="who-title">
      <div className="wrap">
        <div className="who__head">
          <p className="kicker">{forWhom.eyebrow}</p>
          <h2 id="who-title" className="h2">
            {forWhom.title}
          </h2>
        </div>
        <ul className="who__list">
          {forWhom.situations.map((s) => (
            <li key={s.title}>
              <p className="who__tag">{s.eyebrow}</p>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </li>
          ))}
        </ul>
        <div className="gains">
          <h3 className="gains__title">{benefits.title}</h3>
          <dl className="gains__list">
            {benefits.items.map((b) => (
              <div key={b.title}>
                <dt>{b.title}</dt>
                <dd>{b.description}</dd>
              </div>
            ))}
          </dl>
          <p className="gains__closing">{benefits.closing}</p>
        </div>
      </div>
    </section>
  );
}

function Contact({ contactRef }: { contactRef: React.RefObject<HTMLElement> }) {
  return (
    <section className="contact" id="kontakt" ref={contactRef} aria-labelledby="contact-title">
      <SunShafts className="sun--contact" />
      <div className="wrap contact__in">
        <p className="contact__kicker">{contact.eyebrow}</p>
        <h2 id="contact-title" className="contact__title">
          {contact.title}
        </h2>
        <p className="contact__lede">{contact.lede}</p>
        <button className="btn btn--sun btn--big" onClick={openContact}>
          {contact.cta}
        </button>
        <p className="contact__note">{contact.note}</p>
      </div>
    </section>
  );
}

function Footer({ footerRef }: { footerRef: React.RefObject<HTMLElement> }) {
  return (
    <footer className="foot" ref={footerRef}>
      <div className="wrap foot__in">
        <div className="foot__brand">
          <img src={brand.logo} alt={brand.name} width={88} height={88} loading="lazy" />
          <p>
            <strong>{brand.person}</strong>
            <br />
            {brand.role}
          </p>
          <a href={brand.linkedin}>LinkedIn</a>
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

/** Pływający przycisk rozmowy: po zniknięciu CTA z hero, chowa się przy kontakcie i stopce. */
function FloatingCta({
  heroCta,
  contactRef,
  footerRef,
}: {
  heroCta: React.RefObject<HTMLDivElement>;
  contactRef: React.RefObject<HTMLElement>;
  footerRef: React.RefObject<HTMLElement>;
}) {
  const [heroVisible, setHeroVisible] = useState(true);
  const [endVisible, setEndVisible] = useState(false);

  useEffect(() => {
    const seen = new Map<Element, boolean>();
    const end = [contactRef.current, footerRef.current].filter(Boolean) as Element[];
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === heroCta.current) setHeroVisible(e.isIntersecting);
        else seen.set(e.target, e.isIntersecting);
      }
      setEndVisible([...seen.values()].some(Boolean));
    });
    if (heroCta.current) io.observe(heroCta.current);
    end.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [heroCta, contactRef, footerRef]);

  const show = !heroVisible && !endVisible;
  return (
    <div className={`float ${show ? "is-on" : ""}`} aria-hidden={!show}>
      <button className="float__btn" onClick={openContact} tabIndex={show ? 0 : -1}>
        <span className="float__sun" aria-hidden="true" />
        <span className="float__long">{contact.cta}</span>
        <span className="float__short">{cta.nav}</span>
      </button>
    </div>
  );
}

export default function Afternoon() {
  const heroCta = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  return (
    <div className="a5">
      <a className="skip" href="#main">
        Przejdź do treści
      </a>
      <Nav />
      <main id="main">
        <Hero ctaRef={heroCta} />
        <References />
        <CaseStudy />
        <Problem />
        <Services />
        <Process />
        <About />
        <ForWhom />
        <Contact contactRef={contactRef} />
      </main>
      <Footer footerRef={footerRef} />
      <FloatingCta heroCta={heroCta} contactRef={contactRef} footerRef={footerRef} />
    </div>
  );
}
