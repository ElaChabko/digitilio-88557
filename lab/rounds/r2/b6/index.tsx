/**
 * b6 „Ametystowe światło” – rodzina v0 (obecna strona), motyw „Digitilio Amethyst” (theme-factory).
 * Ta sama tożsamość: Poppins, ametystowy atrament, wrzos, gradienty i poświaty.
 * Przebudowana według głosów rundy 1: krótkie hero, referencje tuż pod nim, case study
 * i liczby na ametystowym paśmie, proces jako rysująca się ścieżka, przyklejony przycisk rozmowy.
 */
import "@fontsource/poppins/latin-300.css";
import "@fontsource/poppins/latin-ext-300.css";
import "@fontsource/poppins/latin-400.css";
import "@fontsource/poppins/latin-ext-400.css";
import "@fontsource/poppins/latin-500.css";
import "@fontsource/poppins/latin-ext-500.css";
import "@fontsource/poppins/latin-600.css";
import "@fontsource/poppins/latin-ext-600.css";
import "@fontsource/poppins/latin-700.css";
import "@fontsource/poppins/latin-ext-700.css";

import { useEffect, useRef, useState, type RefObject } from "react";
import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  brand,
  photos,
  nav,
  languageLink,
  cta,
  hero,
  problem,
  services,
  process,
  about,
  stats,
  forWhom,
  benefits,
  contact,
  references,
  caseStudy,
  caseStudyHref,
  certificates,
  footer,
  openContact,
} from "@lab/kit";
import type { CaseStudySection } from "@/content/caseStudies/types";
import "./style.css";

const EASE = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ */
/* Dane case study (tylko z kitu)                                      */
/* ------------------------------------------------------------------ */

type Section<T extends CaseStudySection["type"]> = Extract<CaseStudySection, { type: T }>;
const findSection = <T extends CaseStudySection["type"]>(type: T) =>
  caseStudy.sections.find((s): s is Section<T> => s.type === type);

const growth = findSection("growth");
const comparison = findSection("comparison");
const [caseTitleLead, caseTitleRest] = (() => {
  const i = caseStudy.title.indexOf(". ");
  return i > 0 ? [caseStudy.title.slice(0, i + 1), caseStudy.title.slice(i + 2)] : [caseStudy.title, ""];
})();
const fb = growth?.items.find((i) => i.name === "Facebook");
const ig = growth?.items.find((i) => i.name === "Instagram");
const period = fb?.period ?? "";
const [periodFrom, periodTo] = period.split(" → ");
const resultCost = caseStudy.results[1];
const resultVisits = caseStudy.results[2];
const resultViews = caseStudy.results[3];

const num = (v: string) => Number(v.replace(/\s/g, "").replace(",", "."));

/* ------------------------------------------------------------------ */
/* Nawigacja                                                           */
/* ------------------------------------------------------------------ */

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="b6-nav">
      <div className="b6-nav__bar">
        <a href="#top" className="b6-brand" aria-label={`${brand.name} – strona główna`}>
          <img src={brand.logoNav} alt="" width={40} height={40} />
          <span>
            <strong>{brand.name}</strong>
            <small>{brand.person}</small>
          </span>
        </a>
        <button
          type="button"
          className="b6-nav__toggle"
          aria-expanded={open}
          aria-controls="b6-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden="true" className="b6-burger" />
          {open ? "Zamknij" : "Menu"}
        </button>
        <nav id="b6-menu" className={`b6-nav__menu${open ? " is-open" : ""}`} aria-label="Główna">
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
          <button type="button" className="b6-btn b6-btn--nav" onClick={openContact}>
            {cta.nav}
          </button>
        </nav>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

function Hero({ ctaRef }: { ctaRef: RefObject<HTMLDivElement> }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const glowY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 140]);
  const glowY2 = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -90]);
  const figY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 40]);

  return (
    <section className="b6-hero" id="top" ref={ref} aria-labelledby="b6-hero-title">
      <motion.div className="b6-glow b6-glow--a" style={{ y: glowY }} aria-hidden="true" />
      <motion.div className="b6-glow b6-glow--b" style={{ y: glowY2 }} aria-hidden="true" />
      <div className="b6-wrap b6-hero__grid">
        <div className="b6-hero__copy">
          <h1 id="b6-hero-title">
            <span className="b6-hero__lead">{hero.titleLead}</span>{" "}
            <span className="b6-hero__accent">{hero.titleAccent}</span>
          </h1>
          <div className="b6-hero__cta" ref={ctaRef}>
            <button type="button" className="b6-btn b6-btn--primary" onClick={openContact}>
              {hero.cta}
            </button>
            <p className="b6-note">{hero.note}</p>
          </div>
        </div>
        <motion.figure className="b6-hero__figure" style={{ y: figY }}>
          <div className="b6-halo" aria-hidden="true">
            <svg viewBox="0 0 400 400" className="b6-orbit">
              <defs>
                <linearGradient id="b6-orbit-g" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="var(--heather)" stopOpacity="0" />
                  <stop offset="0.5" stopColor="var(--heather)" />
                  <stop offset="1" stopColor="var(--glow)" stopOpacity="0.2" />
                </linearGradient>
              </defs>
              <circle cx="200" cy="200" r="190" fill="none" stroke="url(#b6-orbit-g)" strokeWidth="1.5" />
              <circle cx="200" cy="200" r="150" fill="none" stroke="url(#b6-orbit-g)" strokeWidth="1" opacity="0.6" />
            </svg>
          </div>
          <img
            src={photos.portrait.src}
            alt={photos.portrait.alt}
            width={photos.portrait.width}
            height={photos.portrait.height}
            loading="eager"
          />
        </motion.figure>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Referencje – tuż pod hero                                           */
/* ------------------------------------------------------------------ */

function References() {
  const [lead, ...rest] = references;
  return (
    <section className="b6-refs" aria-labelledby="b6-refs-title">
      <div className="b6-wrap">
        <div className="b6-refs__head">
          <h2 id="b6-refs-title">Referencje</h2>
          <ul className="b6-logos" aria-label="Firmy, które wystawiły referencje">
            {references.map((r) => (
              <li key={r.id}>
                <img src={r.logo} alt={r.company} loading="lazy" />
              </li>
            ))}
          </ul>
        </div>
        <div className="b6-refs__grid">
          <motion.figure
            className="b6-quote b6-quote--lead"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <span className="b6-quote__mark" aria-hidden="true">
              ”
            </span>
            <blockquote>
              <p>{lead.quote}</p>
            </blockquote>
            <p className="b6-quote__more">{lead.description}</p>
            <figcaption>
              <strong>{lead.author}</strong>
              <span>{lead.position}</span>
            </figcaption>
          </motion.figure>
          <div className="b6-refs__side">
            {rest.map((r) => (
              <figure key={r.id} className="b6-quote">
                <blockquote>
                  <p>„{r.quote}”</p>
                </blockquote>
                <figcaption>
                  <strong>{r.author}</strong>
                  <span>{r.position}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Case study – ametystowe pasmo z wykresem                            */
/* ------------------------------------------------------------------ */

function SlopeChart() {
  const reduce = useReducedMotion();
  if (!fb || !ig) return null;
  const W = 560;
  const H = 340;
  const x0 = 70;
  const x1 = 470;
  const max = 2000;
  const y = (v: number) => H - 40 - (v / max) * (H - 80);
  const series = [
    { key: "fb", item: fb, cls: "b6-line--fb" },
    { key: "ig", item: ig, cls: "b6-line--ig" },
  ];
  return (
    <figure className="b6-chart">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`Obserwujący: Facebook ${fb.from} → ${fb.to}, Instagram ${ig.from} → ${ig.to} (${period})`}
      >
        {[0, 500, 1000, 1500, 2000].map((v) => (
          <line key={v} x1={x0 - 20} x2={x1 + 20} y1={y(v)} y2={y(v)} className="b6-chart__grid" />
        ))}
        <line x1={x0} x2={x0} y1={y(0)} y2={y(max)} className="b6-chart__axis" />
        <line x1={x1} x2={x1} y1={y(0)} y2={y(max)} className="b6-chart__axis" />
        {series.map(({ key, item, cls }, i) => {
          const a = num(item.from);
          const b = num(item.to);
          return (
            <g key={key} className={cls}>
              <motion.line
                x1={x0}
                y1={y(a)}
                x2={x1}
                y2={y(b)}
                className="b6-chart__line"
                initial={reduce ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 1.4, delay: 0.2 + i * 0.25, ease: EASE }}
              />
              <circle cx={x0} cy={y(a)} r="7" className="b6-chart__dot" />
              <circle cx={x1} cy={y(b)} r="9" className="b6-chart__dot" />
              <text x={x0 - 14} y={y(a) + (key === "fb" ? -6 : 18)} textAnchor="end" className="b6-chart__val">
                {item.from}
              </text>
              <text x={x1 + 18} y={y(b) + 8} className="b6-chart__val b6-chart__val--end">
                {item.to}
              </text>
              <text x={x1 + 18} y={y(b) + 30} className="b6-chart__name">
                {item.name}
              </text>
            </g>
          );
        })}
        <text x={x0} y={H - 8} textAnchor="middle" className="b6-chart__axislabel">
          {periodFrom}
        </text>
        <text x={x1} y={H - 8} textAnchor="middle" className="b6-chart__axislabel">
          {periodTo}
        </text>
      </svg>
      <figcaption>Obserwujący, {period}</figcaption>
    </figure>
  );
}

function CaseStudy() {
  const items = comparison?.items ?? [];
  const maxVisits = Math.max(...items.map((i) => num(i.primaryValue)), 1);
  return (
    <section className="b6-case" aria-labelledby="b6-case-title">
      <div className="b6-case__glow" aria-hidden="true" />
      <div className="b6-wrap">
        <div className="b6-case__head">
          <p className="b6-label b6-label--on-dark">Case study</p>
          <h2 id="b6-case-title">{caseTitleLead}</h2>
          <p className="b6-case__sub">{caseTitleRest}</p>
        </div>
        <div className="b6-case__grid">
          <SlopeChart />
          <dl className="b6-results">
            {[resultCost, resultVisits, resultViews].filter(Boolean).map((r) => (
              <div key={r.label}>
                <dt>{r.label}</dt>
                <dd className="b6-results__value">{r.value}</dd>
                {r.description && <dd className="b6-results__desc">{r.description}</dd>}
              </div>
            ))}
          </dl>
        </div>
        {comparison && items.length > 0 && (
          <div className="b6-compare">
            <h3>{comparison.title}</h3>
            <p className="b6-compare__intro">{comparison.intro[comparison.intro.length - 1]}</p>
            <motion.ul
              initial="off"
              whileInView="on"
              viewport={{ once: true, amount: 0.5 }}
            >
              {items.map((it, i) => (
                <li key={it.name}>
                  <span className="b6-compare__name">{it.name}</span>
                  <span className="b6-compare__track">
                    <motion.span
                      className={`b6-compare__bar${i ? " is-ig" : ""}`}
                      style={{ width: `${(num(it.primaryValue) / maxVisits) * 100}%`, originX: 0 }}
                      variants={{ off: { scaleX: 0 }, on: { scaleX: 1 } }}
                      transition={{ duration: 1.1, delay: i * 0.15, ease: EASE }}
                    />
                  </span>
                  <span className="b6-compare__val">
                    <strong>{it.primaryValue}</strong> {it.primaryLabel}
                    {it.secondaryValue && (
                      <>
                        , {it.secondaryValue} {it.secondaryLabel}
                      </>
                    )}
                  </span>
                </li>
              ))}
            </motion.ul>
            {comparison.statement && <p className="b6-compare__statement">{comparison.statement}</p>}
          </div>
        )}
        <a className="b6-link b6-link--on-dark" href={caseStudyHref}>
          Przeczytaj całe case study
        </a>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Problem – rozsypane kształty porządkują się przy przewijaniu        */
/* ------------------------------------------------------------------ */

const SHAPES = [
  { from: [40, 60], to: [70, 70], r: 26 },
  { from: [210, 30], to: [150, 70], r: 14 },
  { from: [300, 150], to: [220, 70], r: 20 },
  { from: [120, 170], to: [290, 70], r: 10 },
  { from: [60, 250], to: [70, 170], r: 16 },
  { from: [250, 260], to: [150, 170], r: 24 },
  { from: [170, 110], to: [220, 170], r: 12 },
  { from: [320, 40], to: [290, 170], r: 18 },
  { from: [20, 160], to: [70, 260], r: 12 },
  { from: [190, 300], to: [150, 260], r: 20 },
  { from: [280, 210], to: [220, 260], r: 15 },
  { from: [100, 40], to: [290, 260], r: 22 },
];

function Shape({ p, s, i }: { p: MotionValue<number>; s: (typeof SHAPES)[number]; i: number }) {
  const cx = useTransform(p, [0, 1], [s.from[0], s.to[0]]);
  const cy = useTransform(p, [0, 1], [s.from[1], s.to[1]]);
  const r = useTransform(p, [0, 1], [s.r, 28]);
  return <motion.circle cx={cx} cy={cy} r={r} className={`b6-shape b6-shape--${i % 3}`} />;
}

function ProblemArt() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center 45%"] });
  const p = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0, 1]);
  return (
    <div className="b6-problem__art" ref={ref} aria-hidden="true">
      <svg viewBox="0 0 360 330">
        <defs>
          <radialGradient id="b6-shape-g" cx="35%" cy="30%" r="80%">
            <stop offset="0" stopColor="var(--heather)" />
            <stop offset="1" stopColor="var(--glow)" />
          </radialGradient>
        </defs>
        {SHAPES.map((s, i) => (
          <Shape key={i} p={p} s={s} i={i} />
        ))}
      </svg>
    </div>
  );
}

function Problem() {
  return (
    <section className="b6-problem" aria-labelledby="b6-problem-title">
      <div className="b6-wrap b6-problem__grid">
        <div className="b6-problem__intro">
          <p className="b6-label">{problem.eyebrow}</p>
          <h2 id="b6-problem-title">{problem.title}</h2>
          <p className="b6-lede">{problem.lede}</p>
          <ProblemArt />
        </div>
        <ul className="b6-problem__list">
          {problem.items.map((item) => (
            <li key={item.number}>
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
/* Usługi                                                              */
/* ------------------------------------------------------------------ */

function Services() {
  return (
    <section className="b6-services" id="uslugi" aria-labelledby="b6-services-title">
      <div className="b6-wrap">
        <div className="b6-services__head">
          <p className="b6-label">{services.eyebrow}</p>
          <h2 id="b6-services-title">{services.title}</h2>
          <p className="b6-lede">{hero.lede}</p>
        </div>
        <div className="b6-services__panel">
          {services.items.map((s) => (
            <article key={s.number} className="b6-service">
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </article>
          ))}
        </div>
        <p className="b6-services__closing">
          <span>{services.lede}</span> {services.closing}
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Proces – ścieżka rysuje się przy przewijaniu                        */
/* ------------------------------------------------------------------ */

function Process() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 70%"] });
  const draw = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0.04, 1]);
  return (
    <section className="b6-process" id="jak-pracuje" ref={ref} aria-labelledby="b6-process-title">
      <div className="b6-wrap">
        <div className="b6-process__head">
          <p className="b6-label">{process.eyebrow}</p>
          <h2 id="b6-process-title">{process.title}</h2>
          <p className="b6-lede">{process.lede}</p>
        </div>
        <div className="b6-path">
          <svg className="b6-path__h" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="b6-path-g" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="var(--heather)" />
                <stop offset="0.55" stopColor="var(--glow)" />
                <stop offset="1" stopColor="var(--ink)" />
              </linearGradient>
            </defs>
            <path
              d="M 24 80 C 140 80, 220 30, 324 30 S 520 95, 624 95 S 820 20, 924 20 S 1120 70, 1196 56"
              className="b6-path__ghost"
            />
            <motion.path
              d="M 24 80 C 140 80, 220 30, 324 30 S 520 95, 624 95 S 820 20, 924 20 S 1120 70, 1196 56"
              className="b6-path__line"
              style={{ pathLength: draw }}
            />
          </svg>
          <svg className="b6-path__v" viewBox="0 0 40 1000" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="b6-path-gv" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="var(--heather)" />
                <stop offset="0.55" stopColor="var(--glow)" />
                <stop offset="1" stopColor="var(--ink)" />
              </linearGradient>
            </defs>
            <path d="M 20 0 C 36 200, 4 300, 20 500 S 36 800, 20 1000" className="b6-path__ghost" />
            <motion.path
              d="M 20 0 C 36 200, 4 300, 20 500 S 36 800, 20 1000"
              className="b6-path__line b6-path__line--v"
              style={{ pathLength: draw }}
            />
          </svg>
          <ol className="b6-steps">
            {process.steps.map((step) => (
              <li key={step.number} className="b6-step">
                <span className="b6-step__node" aria-hidden="true">
                  {step.number}
                </span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
        <p className="b6-process__closing">{process.closing}</p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* O mnie + liczby                                                     */
/* ------------------------------------------------------------------ */

function About() {
  const [first, ...more] = about.paragraphs;
  const name = brand.person;
  const firstRest = first.startsWith(`Nazywam się ${name}`) ? first.slice(`Nazywam się ${name}`.length) : null;
  return (
    <section className="b6-about" id="o-mnie" aria-labelledby="b6-about-title">
      <div className="b6-about__glow" aria-hidden="true" />
      <div className="b6-wrap b6-about__grid">
        <motion.figure
          className="b6-about__photo"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease: EASE }}
        >
          <img src={photos.about.src} alt={photos.about.alt} width={photos.about.width} height={photos.about.height} loading="lazy" />
        </motion.figure>
        <div className="b6-about__copy">
          <p className="b6-label">{about.eyebrow}</p>
          <h2 id="b6-about-title">{about.title}</h2>
          <p className="b6-about__p">
            {firstRest !== null ? (
              <>
                Nazywam się <strong>{name}</strong>
                {firstRest}
              </>
            ) : (
              first
            )}
          </p>
          {more.map((p) => (
            <p key={p.slice(0, 20)} className="b6-about__p">
              {p}
            </p>
          ))}
        </div>
      </div>
      <div className="b6-wrap">
        <dl className="b6-stats">
          {stats.map((s) => (
            <div key={s.label} className="b6-stat">
              <dt>
                {s.label}
                <span>{s.hint}</span>
              </dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
        <div className="b6-statement">
          <p>{about.statement}</p>
          <button type="button" className="b6-btn b6-btn--primary" onClick={openContact}>
            {about.cta}
          </button>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Dla kogo + co zyskujesz (skondensowane)                             */
/* ------------------------------------------------------------------ */

function ForWhom() {
  return (
    <section className="b6-forwhom" aria-labelledby="b6-forwhom-title">
      <div className="b6-wrap">
        <div className="b6-forwhom__head">
          <p className="b6-label">{forWhom.eyebrow}</p>
          <h2 id="b6-forwhom-title">{forWhom.title}</h2>
          <p className="b6-lede">{forWhom.lede}</p>
        </div>
        <ul className="b6-situations">
          {forWhom.situations.map((s) => (
            <li key={s.title}>
              <p className="b6-situations__kind">{s.eyebrow}</p>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </li>
          ))}
        </ul>
        <div className="b6-callout">
          <p className="b6-callout__title">{forWhom.callout.title}</p>
          <p>{forWhom.callout.text}</p>
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section className="b6-benefits" aria-labelledby="b6-benefits-title">
      <div className="b6-wrap b6-benefits__grid">
        <div className="b6-benefits__head">
          <p className="b6-label">{benefits.eyebrow}</p>
          <h2 id="b6-benefits-title">{benefits.title}</h2>
          <p className="b6-lede">{benefits.lede}</p>
        </div>
        <ul className="b6-benefits__list">
          {benefits.items.map((b) => (
            <li key={b.title}>
              <h3>{b.title}</h3>
              <p>{b.description}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="b6-wrap">
        <p className="b6-benefits__closing">{benefits.closing}</p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Kontakt + stopka                                                    */
/* ------------------------------------------------------------------ */

function Contact({ sectionRef }: { sectionRef: RefObject<HTMLElement> }) {
  return (
    <section className="b6-contact" id="kontakt" ref={sectionRef} aria-labelledby="b6-contact-title">
      <div className="b6-contact__glow" aria-hidden="true" />
      <div className="b6-wrap b6-contact__grid">
        <div className="b6-contact__copy">
          <p className="b6-label b6-label--on-dark">{contact.eyebrow}</p>
          <h2 id="b6-contact-title">{contact.title}</h2>
          <p className="b6-contact__lede">{contact.lede}</p>
          <div className="b6-contact__cta">
            <button type="button" className="b6-btn b6-btn--light" onClick={openContact}>
              {contact.cta}
            </button>
            <p className="b6-note b6-note--on-dark">{contact.note}</p>
          </div>
        </div>
        <figure className="b6-contact__photo">
          <img src={photos.desk.src} alt={photos.desk.alt} width={photos.desk.width} height={photos.desk.height} loading="lazy" />
        </figure>
      </div>
    </section>
  );
}

function Footer({ footerRef }: { footerRef: RefObject<HTMLElement> }) {
  return (
    <footer className="b6-footer" ref={footerRef}>
      <div className="b6-wrap b6-footer__grid">
        <div className="b6-footer__brand">
          <img src={brand.logo} alt={brand.name} width={88} height={88} loading="lazy" />
          <p>
            <strong>{brand.person}</strong>
            <span>{brand.role}</span>
          </p>
          <a href={brand.linkedin} className="b6-link b6-link--on-dark">
            LinkedIn
          </a>
        </div>
        <nav className="b6-footer__nav" aria-label="Stopka">
          <ul>
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href}>{n.label}</a>
              </li>
            ))}
            <li>
              <a href={languageLink.href} lang="en">
                English
              </a>
            </li>
          </ul>
        </nav>
        <div className="b6-footer__certs">
          <h2>{certificates.title}</h2>
          <p>{certificates.lede}</p>
          <ul className="b6-certs">
            {certificates.items.map((c) => (
              <li key={c.label}>
                <a href={c.href}>{c.label}</a>
              </li>
            ))}
          </ul>
          <ul className="b6-badges">
            {certificates.badges.map((b) => (
              <li key={b.alt}>
                <img src={b.src} alt={b.alt} width={72} height={72} loading="lazy" />
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="b6-wrap b6-footer__base">
        <p>{footer.copyright}</p>
        <ul>
          {footer.links.map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

function StickyCta({ show }: { show: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (show) el.removeAttribute("inert");
    else el.setAttribute("inert", "");
  }, [show]);
  return (
    <div ref={ref} className={`b6-sticky${show ? " is-on" : ""}`} aria-hidden={!show}>
      <button type="button" className="b6-btn b6-btn--primary b6-btn--sticky" onClick={openContact} tabIndex={show ? 0 : -1}>
        {cta.primaryAlt}
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export default function AmethystLight() {
  const heroCtaRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const [pastHero, setPastHero] = useState(false);
  const [atContact, setAtContact] = useState(false);
  const [atFooter, setAtFooter] = useState(false);

  useEffect(() => {
    const h = heroCtaRef.current;
    const c = contactRef.current;
    const f = footerRef.current;
    if (!h || !c || !f) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === h) setPastHero(!e.isIntersecting && e.boundingClientRect.top < 0);
        if (e.target === c) setAtContact(e.isIntersecting);
        if (e.target === f) setAtFooter(e.isIntersecting);
      }
    });
    [h, c, f].forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
    <div className="b6">
      <a className="b6-skip" href="#b6-main">
        Przejdź do treści
      </a>
      <Nav />
      <main id="b6-main">
        <Hero ctaRef={heroCtaRef} />
        <References />
        <CaseStudy />
        <Problem />
        <Services />
        <Process />
        <About />
        <ForWhom />
        <Benefits />
        <Contact sectionRef={contactRef} />
      </main>
      <Footer footerRef={footerRef} />
      <StickyCta show={pastHero && !atContact && !atFooter} />
    </div>
    </MotionConfig>
  );
}
