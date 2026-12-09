/**
 * b3 „Osoba i dowód” – hybryda r1:b2 (Przejrzystość) × r1:d2 (Dziennik decyzji).
 * Motyw „Ink & Signal” (theme-factory, własny): papier #FAF8FD, atramentowy fiolet #221640,
 * fiolet sygnałowy #6A45D1 (Facebook), bursztyn #B97206 (Instagram), liliowa płaszczyzna #E9E1FA.
 * Brygada 1918 (polski krój szeryfowy) + Schibsted Grotesk.
 *
 * Pomysł: Ela stoi na linii bazowej prawdziwego wykresu z case study (443 → 1830 obserwujących),
 * a zaraz pod referencjami strona pokazuje cały dowód: wykresy i trzy decyzje z kampanii.
 * Dane wyłącznie z caseStudy w kicie – tylko dwa punkty w czasie, więc linie są dwupunktowe.
 */
import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { motion, useReducedMotion } from "framer-motion";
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

/* ------------------------------------------------------------------ */
/* Dane z case study (bez dopisywania czegokolwiek)                    */
/* ------------------------------------------------------------------ */

type Section<T extends CaseStudySection["type"]> = Extract<CaseStudySection, { type: T }>;
const sections: CaseStudySection[] = caseStudy?.sections ?? [];
const pick = <T extends CaseStudySection["type"]>(type: T) =>
  sections.filter((s): s is Section<T> => s.type === type);

const growth = pick("growth")[0];
const comparison = pick("comparison")[0];
const decisions = [...pick("decision"), ...pick("comparison")];
const note = pick("note")[0];

const num = (v: string) => Number(v.replace(/[^\d]/g, ""));
const fbGrowth = growth?.items.find((i) => i.name === "Facebook");
const igGrowth = growth?.items.find((i) => i.name === "Instagram");
const [periodFrom, periodTo] = (fbGrowth?.period ?? "").split("→").map((s) => s.trim());

const [caseHeadline, ...caseRest] = (caseStudy?.title ?? "").split(". ");
const caseSubline = caseRest.join(". ");

/** Zdanie z akapitu comparison: „Łącznie kampanie dostarczyły 2335 odwiedzin … 499,94 zł.” */
const comparisonTotal = comparison?.paragraphs.find((p) => p.startsWith("Łącznie"));

/** Krótki fragment dla każdej decyzji – zdania z case study. */
const decisionExcerpt = (d: Section<"decision"> | Section<"comparison">) => {
  if (d.statement) return d.statement;
  if (d.type === "decision") return d.paragraphs[1] ?? d.paragraphs[0];
  return d.paragraphs[0];
};
const splitDecision = (title: string) => {
  const i = title.indexOf(": ");
  return i > 0 ? { label: title.slice(0, i), text: title.slice(i + 2) } : { label: "", text: title };
};

/* ------------------------------------------------------------------ */
/* Drobne elementy                                                     */
/* ------------------------------------------------------------------ */

function Btn({ children, tone = "solid" }: { children: ReactNode; tone?: "solid" | "light" }) {
  return (
    <button type="button" className={`b3-btn b3-btn--${tone}`} onClick={openContact}>
      {children}
    </button>
  );
}

function Logo() {
  return (
    <a href="#top" className="b3-brand" aria-label={`${brand.name} – strona główna`}>
      <img src={brand.logoNav} alt="" width={40} height={40} />
      <span>
        {brand.name}
        <small>{brand.person}</small>
      </span>
    </a>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="b3-nav">
      <div className="b3-wrap b3-nav__row">
        <Logo />
        <button
          type="button"
          className="b3-nav__toggle"
          aria-expanded={open}
          aria-controls="b3-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Zamknij" : "Menu"}
        </button>
        <nav id="b3-menu" className={`b3-nav__menu${open ? " is-open" : ""}`} aria-label="Główna">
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
          <button type="button" className="b3-btn b3-btn--ghost" onClick={openContact}>
            {cta.nav}
          </button>
        </nav>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Hero: Ela na linii bazowej wykresu                                  */
/* ------------------------------------------------------------------ */

function HeroFigure() {
  const reduce = useReducedMotion();
  const from = num(fbGrowth?.from ?? "0");
  const to = num(fbGrowth?.to ?? "0");
  // viewBox 600 × 600, linia bazowa y = 540, pełna wysokość skali = 420 (do wartości końcowej)
  const base = 540;
  const h = 420;
  const x0 = 28;
  const x1 = 572;
  const y0 = base - (from / to) * h;
  const y1 = base - h;
  const line = `M${x0} ${y0} L${x1} ${y1}`;
  const area = `M${x0} ${base} L${x0} ${y0} L${x1} ${y1} L${x1} ${base} Z`;
  return (
    <figure className="b3-herofig">
      <div className="b3-herofig__stage">
        <svg viewBox="0 0 600 600" className="b3-herofig__chart" aria-hidden="true">
          <defs>
            <linearGradient id="b3-wash" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--fb)" stopOpacity="0.16" />
              <stop offset="1" stopColor="var(--fb)" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <path d={area} fill="url(#b3-wash)" />
          <line x1="0" x2="600" y1={base} y2={base} className="b3-axis" />
          <motion.path
            d={line}
            className="b3-herofig__line"
            initial={reduce ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          />
          <circle cx={x0} cy={y0} r="7" className="b3-dot" />
          <circle cx={x1} cy={y1} r="7" className="b3-dot" />
          <text x={x0 + 4} y={y0 + 46} className="b3-herofig__val">
            {fbGrowth?.from}
          </text>
          <text x={x1 - 2} y={y1 - 22} className="b3-herofig__val" textAnchor="end">
            {fbGrowth?.to}
          </text>
          <text x={x0} y={base + 36} className="b3-herofig__tick">
            {periodFrom}
          </text>
          <text x={x1} y={base + 36} className="b3-herofig__tick" textAnchor="end">
            {periodTo}
          </text>
        </svg>
        <img
          className="b3-herofig__portrait"
          src={photos.portrait.src}
          alt={photos.portrait.alt}
          width={photos.portrait.width}
          height={photos.portrait.height}
          loading="eager"
        />
      </div>
      <figcaption>
        Obserwujący na Facebooku: {fbGrowth?.from} → {fbGrowth?.to}. Z case study poniżej.
      </figcaption>
    </figure>
  );
}

function Hero({ ctaRef }: { ctaRef: RefObject<HTMLDivElement> }) {
  return (
    <section className="b3-hero" id="top" aria-labelledby="b3-hero-title">
      <div className="b3-wrap b3-hero__grid">
        <div className="b3-hero__copy">
          <h1 id="b3-hero-title">
            <span>{hero.titleLead}</span> <span>{hero.titleAccent}</span>
          </h1>
          <div className="b3-cta" ref={ctaRef}>
            <Btn>{hero.cta}</Btn>
            <p className="b3-cta__note">{hero.note}</p>
          </div>
        </div>
        <HeroFigure />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Referencje                                                          */
/* ------------------------------------------------------------------ */

function References() {
  const [lead, ...rest] = references;
  const caption = (r: (typeof references)[number]) => (
    <figcaption>
      <strong>{r.author}</strong>
      <span>{r.position}</span>
    </figcaption>
  );
  return (
    <section className="b3-refs" aria-labelledby="b3-refs-title">
      <div className="b3-wrap b3-refs__grid">
        <div className="b3-refs__aside">
          <h2 id="b3-refs-title" className="b3-refs__title">
            Referencje
          </h2>
          <ul className="b3-refs__logos">
            {references.map((r) => (
              <li key={r.id}>
                <img src={r.logo} alt={r.company} width={120} height={44} loading="lazy" />
              </li>
            ))}
          </ul>
        </div>
        <div className="b3-refs__quotes">
          <figure className="b3-quote b3-quote--lead">
            <blockquote>
              <p>„{lead.quote}”</p>
            </blockquote>
            {caption(lead)}
          </figure>
          <div className="b3-refs__pair">
            {rest.map((r) => (
              <figure key={r.id} className="b3-quote">
                <blockquote>
                  <p>„{r.quote}”</p>
                </blockquote>
                {caption(r)}
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Case study: wykresy + dziennik decyzji                              */
/* ------------------------------------------------------------------ */

type Tip = { x: number; y: number; text: string } | null;

/** Szerokość kontenera w px – wykres rysujemy w prawdziwych pikselach, żeby tekst nie malał na telefonie. */
function useWidth<T extends HTMLElement>(fallback: number) {
  const ref = useRef<T>(null);
  const [w, setW] = useState(fallback);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(Math.round(e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, w] as const;
}

function GrowthChart() {
  const reduce = useReducedMotion();
  const [tip, setTip] = useState<Tip>(null);
  const [plotRef, measured] = useWidth<HTMLDivElement>(560);
  if (!fbGrowth || !igGrowth) return null;
  const W = Math.max(280, measured);
  const H = Math.round(Math.min(400, Math.max(260, W * 0.62)));
  const left = 48;
  const right = W < 420 ? 92 : 120;
  const top = 28;
  const bottom = 48;
  const max = 2000;
  const ticks = [0, 500, 1000, 1500, 2000];
  const x0 = left + 24;
  const x1 = W - right;
  const y = (v: number) => top + (1 - v / max) * (H - top - bottom);
  const series = [
    { key: "fb", item: fbGrowth, cls: "b3-s-fb" },
    { key: "ig", item: igGrowth, cls: "b3-s-ig" },
  ];
  const show = (x: number, yy: number, text: string) => setTip({ x, y: yy, text });
  return (
    <figure className="b3-chart">
      <figcaption className="b3-chart__head">
        <h3>Obserwujący</h3>
        <p>{growth?.items[0]?.period}</p>
        <ul className="b3-legend" aria-hidden="true">
          <li className="b3-s-fb">Facebook</li>
          <li className="b3-s-ig">Instagram</li>
        </ul>
      </figcaption>
      <div className="b3-chart__plot" ref={plotRef} onMouseLeave={() => setTip(null)}>
        <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} role="img" aria-label="Wykres: obserwujący na Facebooku i Instagramie, grudzień 2025 i lipiec 2026">
          {ticks.map((t) => (
            <g key={t}>
              <line x1={left} x2={W - 16} y1={y(t)} y2={y(t)} className="b3-grid" />
              <text x={left - 10} y={y(t) + 5} textAnchor="end" className="b3-tick">
                {t === 0 ? "0" : t.toLocaleString("pl-PL")}
              </text>
            </g>
          ))}
          <text x={x0} y={H - 14} className="b3-tick" textAnchor="middle">
            {periodFrom}
          </text>
          <text x={x1} y={H - 14} className="b3-tick" textAnchor="middle">
            {periodTo}
          </text>
          {series.map((s, i) => {
            const a = num(s.item.from);
            const b = num(s.item.to);
            return (
              <g key={s.key} className={s.cls}>
                <motion.path
                  d={`M${x0} ${y(a)} L${x1} ${y(b)}`}
                  className="b3-line"
                  initial={reduce ? false : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 1.2, delay: 0.15 + i * 0.25, ease: [0.22, 1, 0.36, 1] }}
                />
                {[
                  { x: x0, v: s.item.from, when: periodFrom },
                  { x: x1, v: s.item.to, when: periodTo },
                ].map((p) => (
                  <g
                    key={p.when}
                    className="b3-hit"
                    tabIndex={0}
                    role="img"
                    aria-label={`${s.item.name}, ${p.when}: ${p.v} obserwujących`}
                    onMouseEnter={() => show(p.x, y(num(p.v)), `${s.item.name}, ${p.when}: ${p.v}`)}
                    onFocus={() => show(p.x, y(num(p.v)), `${s.item.name}, ${p.when}: ${p.v}`)}
                    onBlur={() => setTip(null)}
                  >
                    <circle cx={p.x} cy={y(num(p.v))} r="16" className="b3-hit__area" />
                    <circle cx={p.x} cy={y(num(p.v))} r="6" className="b3-dot" />
                  </g>
                ))}
                <text x={x1 + 16} y={y(b) + 6} className="b3-endlabel">
                  <tspan className="b3-endlabel__v">{s.item.to}</tspan>
                  <tspan x={x1 + 16} dy="20" className="b3-endlabel__n">
                    {s.item.name}
                  </tspan>
                </text>
                <text x={x0 - 14} y={s.key === "ig" ? y(a) + 26 : y(a) - 12} className="b3-startlabel" textAnchor="start">
                  {s.item.from}
                </text>
              </g>
            );
          })}
        </svg>
        {tip && (
          <div
            className="b3-tip"
            role="status"
            style={{ left: `${(tip.x / W) * 100}%`, top: `${(tip.y / H) * 100}%` }}
          >
            {tip.text}
          </div>
        )}
      </div>
      <table className="b3-sr">
        <caption>Obserwujący, {growth?.items[0]?.period}</caption>
        <thead>
          <tr>
            <th scope="col">Kanał</th>
            <th scope="col">{periodFrom}</th>
            <th scope="col">{periodTo}</th>
          </tr>
        </thead>
        <tbody>
          {series.map((s) => (
            <tr key={s.key}>
              <th scope="row">{s.item.name}</th>
              <td>{s.item.from}</td>
              <td>{s.item.to}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

function VisitsChart() {
  const reduce = useReducedMotion();
  if (!comparison) return null;
  const max = Math.max(...comparison.items.map((i) => num(i.primaryValue)));
  return (
    <figure className="b3-chart b3-bars">
      <figcaption className="b3-chart__head">
        <h3>Odwiedziny w lipcu</h3>
        <p>{comparison.intro[comparison.intro.length - 1]}</p>
      </figcaption>
      <ul className="b3-bars__list">
        {comparison.items.map((it, i) => (
          <li key={it.name} className={i === 0 ? "b3-s-fb" : "b3-s-ig"}>
            <p className="b3-bars__label">
              <strong>{it.name}</strong>
              <span>
                {it.primaryLabel}, {it.secondaryValue} {it.secondaryLabel}
              </span>
            </p>
            <div className="b3-bars__track">
              <motion.span
                className="b3-bars__bar"
                style={{ width: `${(num(it.primaryValue) / max) * 100}%` }}
                initial={reduce ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: 1, delay: 0.2 + i * 0.2, ease: [0.22, 1, 0.36, 1] }}
              />
              <span className="b3-bars__value">{it.primaryValue}</span>
            </div>
          </li>
        ))}
      </ul>
      {comparisonTotal && <p className="b3-bars__total">{comparisonTotal}</p>}
    </figure>
  );
}

function Proof() {
  if (!caseStudy) return null;
  return (
    <section className="b3-case" id="case-study" aria-labelledby="b3-case-title">
      <div className="b3-wrap">
        <header className="b3-case__head">
          <p className="b3-case__meta">
            Case study, {caseStudy.period}
          </p>
          <h2 id="b3-case-title">{caseHeadline}.</h2>
          <p className="b3-case__sub">{caseSubline}</p>
        </header>
        <p className="b3-case__lead">{caseStudy.lead}</p>
        <div className="b3-case__charts">
          <GrowthChart />
          <VisitsChart />
        </div>

        <h3 className="b3-log__title">Trzy decyzje z kampanii</h3>
        <ol className="b3-log">
          {decisions.map((d) => {
            const { label, text } = splitDecision(d.title);
            return (
              <li key={d.title}>
                <span className="b3-log__label">{label}</span>
                <p className="b3-log__text">{text}</p>
                <p className="b3-log__excerpt">{decisionExcerpt(d)}</p>
              </li>
            );
          })}
        </ol>

        <div className="b3-case__foot">
          {note && <p className="b3-case__note">{note.paragraphs[0]}</p>}
          <a className="b3-link" href={caseStudyHref}>
            Przeczytaj całe case study
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Problem, usługi, proces                                             */
/* ------------------------------------------------------------------ */

function Problem() {
  return (
    <section className="b3-section b3-problem" aria-labelledby="b3-problem">
      <div className="b3-wrap">
        <p className="b3-opener">{hero.lede}</p>
      </div>
      <div className="b3-wrap b3-split">
        <header className="b3-head">
          <p className="b3-eyebrow">{problem.eyebrow}</p>
          <h2 id="b3-problem">{problem.title}</h2>
          <p className="b3-lede">{problem.lede}</p>
        </header>
        <ul className="b3-plain">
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
    <section className="b3-section b3-services" id="uslugi" aria-labelledby="b3-services">
      <div className="b3-wrap">
        <header className="b3-head b3-head--wide">
          <p className="b3-eyebrow">{services.eyebrow}</p>
          <h2 id="b3-services">{services.title}</h2>
          <p className="b3-lede">{services.lede}</p>
        </header>
        <ul className="b3-rows">
          {services.items.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </li>
          ))}
        </ul>
        <p className="b3-closing">{services.closing}</p>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="b3-section b3-process" id="jak-pracuje" aria-labelledby="b3-process">
      <div className="b3-wrap">
        <header className="b3-head b3-head--wide">
          <p className="b3-eyebrow">{process.eyebrow}</p>
          <h2 id="b3-process">{process.title}</h2>
          <p className="b3-lede">{process.lede}</p>
        </header>
        <ol className="b3-steps">
          {process.steps.map((s) => (
            <li key={s.number}>
              <span className="b3-steps__num" aria-hidden="true">
                {s.number}
              </span>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </li>
          ))}
        </ol>
        <p className="b3-closing b3-closing--serif">{process.closing}</p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* O mnie + liczby jako zdanie                                         */
/* ------------------------------------------------------------------ */

function About() {
  const [first, ...rest] = about.paragraphs;
  const name = brand.person;
  const at = first.indexOf(name);
  return (
    <section className="b3-section b3-about" id="o-mnie" aria-labelledby="b3-about">
      <div className="b3-wrap">
        <div className="b3-about__grid">
          <figure className="b3-about__photo">
            <img
              src={photos.about.src}
              alt={photos.about.alt}
              width={photos.about.width}
              height={photos.about.height}
              loading="lazy"
            />
          </figure>
          <div className="b3-about__copy">
            <p className="b3-eyebrow">{about.eyebrow}</p>
            <h2 id="b3-about">{about.title}</h2>
            <p>
              {at >= 0 ? (
                <>
                  {first.slice(0, at)}
                  <strong>{name}</strong>
                  {first.slice(at + name.length)}
                </>
              ) : (
                first
              )}
            </p>
            {rest.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </div>
        <dl className="b3-figures" aria-label="Liczby">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="b3-sr">{s.label}</dt>
              <dd>
                <span className="b3-figures__v">{s.value}</span>{" "}
                <span className="b3-figures__l">{s.label}</span>
                <span className="b3-figures__h">{s.hint}</span>
              </dd>
            </div>
          ))}
        </dl>
        <blockquote className="b3-statement">
          <p>{about.statement}</p>
        </blockquote>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Dla kogo + co zyskujesz (skrócone)                                  */
/* ------------------------------------------------------------------ */

function ForWhom() {
  return (
    <section className="b3-section b3-forwhom" aria-labelledby="b3-forwhom">
      <div className="b3-wrap b3-forwhom__grid">
        <div>
          <p className="b3-eyebrow">{forWhom.eyebrow}</p>
          <h2 id="b3-forwhom">{forWhom.title}</h2>
          <p className="b3-lede">{forWhom.lede}</p>
          <ul className="b3-mini">
            {forWhom.situations.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="b3-benefits">
          <p className="b3-eyebrow">{benefits.eyebrow}</p>
          <h2>{benefits.title}</h2>
          <dl>
            {benefits.items.map((b) => (
              <div key={b.title}>
                <dt>{b.title}</dt>
                <dd>{b.description}</dd>
              </div>
            ))}
          </dl>
          <p className="b3-benefits__closing">{benefits.closing}</p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Kontakt, stopka, przyklejony przycisk                               */
/* ------------------------------------------------------------------ */

function Contact({ sectionRef }: { sectionRef: RefObject<HTMLElement> }) {
  return (
    <section className="b3-contact" id="kontakt" ref={sectionRef} aria-labelledby="b3-contact">
      <div className="b3-wrap b3-contact__grid">
        <div className="b3-contact__copy">
          <p className="b3-eyebrow b3-eyebrow--inv">{contact.eyebrow}</p>
          <h2 id="b3-contact">{contact.title}</h2>
          <p>{contact.lede}</p>
          <div className="b3-cta">
            <Btn tone="light">{contact.cta}</Btn>
            <p className="b3-cta__note">{contact.note}</p>
          </div>
        </div>
        <figure className="b3-contact__photo">
          <img
            src={photos.desk.src}
            alt={photos.desk.alt}
            width={photos.desk.width}
            height={photos.desk.height}
            loading="lazy"
          />
        </figure>
      </div>
    </section>
  );
}

function Footer({ footerRef }: { footerRef: RefObject<HTMLElement> }) {
  return (
    <footer className="b3-footer" ref={footerRef}>
      <div className="b3-wrap">
        <div className="b3-footer__top">
          <div className="b3-footer__brand">
            <Logo />
            <p>{brand.role}</p>
            <a href={brand.linkedin}>LinkedIn</a>
          </div>
          <div className="b3-footer__certs">
            <h2>{certificates.title}</h2>
            <p>{certificates.lede}</p>
            <ul>
              {certificates.items.map((c) => (
                <li key={c.label}>
                  <a href={c.href}>{c.label}</a>
                </li>
              ))}
            </ul>
            <div className="b3-badges">
              {certificates.badges.map((b) => (
                <img key={b.alt} src={b.src} alt={b.alt} width={72} height={72} loading="lazy" />
              ))}
            </div>
          </div>
        </div>
        <div className="b3-footer__base">
          <p>{footer.copyright}</p>
          <ul>
            {footer.links.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

function StickyCta({ show }: { show: boolean }) {
  return (
    <div className={`b3-sticky${show ? " is-on" : ""}`} aria-hidden={!show}>
      <button type="button" className="b3-btn b3-btn--solid b3-btn--float" onClick={openContact} tabIndex={show ? 0 : -1}>
        {cta.primaryAlt}
      </button>
    </div>
  );
}

export default function OsobaIDowod() {
  const ctaRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const [pastHero, setPastHero] = useState(false);
  const [atContact, setAtContact] = useState(false);
  const [atFooter, setAtFooter] = useState(false);

  useEffect(() => {
    const h = ctaRef.current;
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
    io.observe(h);
    io.observe(c);
    io.observe(f);
    return () => io.disconnect();
  }, []);

  return (
    <div className="b3">
      <a className="b3-skip" href="#b3-main">
        Przejdź do treści
      </a>
      <Nav />
      <main id="b3-main">
        <Hero ctaRef={ctaRef} />
        <References />
        <Proof />
        <Problem />
        <Services />
        <Process />
        <About />
        <ForWhom />
        <Contact sectionRef={contactRef} />
      </main>
      <Footer footerRef={footerRef} />
      <StickyCta show={pastHero && !atContact && !atFooter} />
    </div>
  );
}
