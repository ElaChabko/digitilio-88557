/**
 * b5 „Kropka w dzień” – druga szansa dla r1:b3.
 * Motyw własny (theme-factory): Midnight Galaxy przeniesiona w dzień – barwinek, lawenda, fiolet.
 * Kropki ze znaku Digitilio niosą dane: pola kół są proporcjonalne do prawdziwych liczb z kitu.
 * Jeden ruch sterowany przewijaniem: pierścień ze znaku układa się w rzędy (od chaosu do porządku).
 */
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";
import {
  motion,
  useInView,
  useMotionValue,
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
  articles,
  footer,
  openContact,
} from "@lab/kit";
import type { CaseStudySection } from "@/content/caseStudies/types";
import "./style.css";

/* ------------------------------------------------------------------ */
/* Dane case study (tylko z kitu)                                       */
/* ------------------------------------------------------------------ */

type Growth = Extract<CaseStudySection, { type: "growth" }>;
type Comparison = Extract<CaseStudySection, { type: "comparison" }>;

const growth = caseStudy.sections.find((s): s is Growth => s.type === "growth");
const comparison = caseStudy.sections.find((s): s is Comparison => s.type === "comparison");

/** Zdania akapitu (dzielone po kropce i zwykłej spacji). */
const sentences = (text = "") => text.split(/(?<=\.) (?=[A-ZŁŚŻŹĆ])/);
const num = (v: string) => Number(v.replace(/[^\d]/g, ""));

type Datum = {
  id: string;
  value: number;
  display: string;
  caption: string;
  sub?: string;
  detail: string;
  tone: "before" | "after" | "hot" | "cool";
};
type Group = { name: string; items: Datum[] };

const growthGroups: Group[] = (growth?.items ?? []).map((g, gi) => {
  const [fromWhen, toWhen] = g.period.split("→").map((s) => s.trim());
  const para = sentences(growth?.paragraphs[gi]);
  return {
    name: g.name,
    items: [
      {
        id: `${g.name}-from`,
        value: num(g.from),
        display: g.from,
        caption: fromWhen,
        detail: gi === 0 ? para[0] : para[1],
        tone: "before",
      },
      {
        id: `${g.name}-to`,
        value: num(g.to),
        display: g.to,
        caption: toWhen,
        detail: gi === 0 ? para[1] : `${para[0]} ${para[1]}`,
        tone: "after",
      },
    ],
  };
});

const julyGroups: Group[] = [
  {
    name: "",
    items: (comparison?.items ?? []).map((c, i) => ({
      id: `july-${c.name}`,
      value: num(c.primaryValue),
      display: c.primaryValue,
      caption: `${c.name}, ${c.primaryLabel}`,
      sub: `${c.secondaryValue} ${c.secondaryLabel}`,
      detail: comparison?.paragraphs[i] ?? "",
      tone: i === 0 ? "hot" : "cool",
    })),
  },
];

/* ------------------------------------------------------------------ */
/* Pierścień ze znaku Digitilio → rzędy                                 */
/* ------------------------------------------------------------------ */

const TIERS = "bsmsmbsmsbmsmsbmsmsbms".split("") as ("b" | "m" | "s")[];
const RADIUS = { b: 4.6, m: 3.1, s: 1.8 } as const;
const ROW = {
  b: { y: 35, gap: 3.2 },
  m: { y: 51, gap: 2.6 },
  s: { y: 64, gap: 2.4 },
} as const;
const COUNT = { b: 0, m: 0, s: 0 };
TIERS.forEach((t) => COUNT[t]++);
const rowStart = (t: "b" | "m" | "s") => {
  const r = RADIUS[t];
  const width = COUNT[t] * 2 * r + (COUNT[t] - 1) * ROW[t].gap;
  return 50 - width / 2;
};

const ringDots = (() => {
  const seen = { b: 0, m: 0, s: 0 };
  return TIERS.map((tier, i) => {
    const a = (i / TIERS.length) * Math.PI * 2 - Math.PI / 2 + 0.08;
    const R = 40 + (tier === "b" ? 0 : tier === "m" ? 3.4 : -3.2) + ((i * 7) % 3) - 1;
    const r = RADIUS[tier];
    const k = seen[tier]++;
    const row = ROW[tier];
    return {
      i,
      tier,
      r,
      x0: 50 + Math.cos(a) * R,
      y0: 50 + Math.sin(a) * R,
      x1: rowStart(tier) + r + k * (2 * r + row.gap),
      y1: row.y,
      /** Kolejność „sortowania”: najpierw duże kropki, potem średnie i małe. */
      t: (tier === "b" ? 0 : tier === "m" ? 0.35 : 0.7) + (k / COUNT[tier]) * 0.3,
    };
  });
})();

function HeroDot({
  d,
  progress,
  pace,
}: {
  d: (typeof ringDots)[number];
  progress: MotionValue<number>;
  pace: MotionValue<number>;
}) {
  /** 0 = pierścień ze znaku, 1 = uporządkowane rzędy. */
  const mix = useTransform([progress, pace], ([v, k]: number[]) => {
    const from = (0.03 + d.t * 0.22) * k;
    const to = from + 0.24 * k;
    const x = Math.min(1, Math.max(0, (v - from) / (to - from)));
    return x * x * (3 - 2 * x);
  });
  const cx = useTransform(mix, (m) => d.x0 + (d.x1 - d.x0) * m);
  const cy = useTransform(mix, (m) => d.y0 + (d.y1 - d.y0) * m);
  return (
    <motion.circle
      cx={cx}
      cy={cy}
      r={d.r}
      className={`b5-ring__dot b5-ring__dot--${d.tier}`}
      style={{ "--i": d.i } as CSSProperties}
    />
  );
}

function HeroRing({ heroRef }: { heroRef: RefObject<HTMLElement> }) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  // Na szerokim ekranie pierścień stoi wysoko – porządkuje się szybciej, zanim zniknie z widoku.
  const pace = useMotionValue(1);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 960px)");
    const update = () => pace.set(mq.matches ? 0.5 : 1);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [pace]);
  return (
    <svg className="b5-ring" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      {ringDots.map((d) =>
        reduce ? (
          <circle key={d.i} cx={d.x0} cy={d.y0} r={d.r} className={`b5-ring__dot b5-ring__dot--${d.tier}`} />
        ) : (
          <HeroDot key={d.i} d={d} progress={scrollYProgress} pace={pace} />
        ),
      )}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Sekcje                                                              */
/* ------------------------------------------------------------------ */

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="b5-nav">
      <div className="b5-wrap b5-nav__row">
        <a href="#top" className="b5-brand" aria-label={`${brand.name} – strona główna`}>
          <img src={brand.logoNav} alt="" width={44} height={44} />
          <span>
            {brand.name}
            <small>{brand.person}</small>
          </span>
        </a>
        <button
          type="button"
          className="b5-nav__toggle"
          aria-expanded={open}
          aria-controls="b5-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Zamknij" : "Menu"}
        </button>
        <nav id="b5-menu" className={`b5-nav__menu${open ? " is-open" : ""}`} aria-label="Główna">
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
          <button type="button" className="b5-btn b5-btn--small" onClick={openContact}>
            {cta.nav}
          </button>
        </nav>
      </div>
    </header>
  );
}

function Hero({ heroRef, ctaRef }: { heroRef: RefObject<HTMLElement>; ctaRef: RefObject<HTMLDivElement> }) {
  return (
    <section ref={heroRef} className="b5-hero" id="top" aria-labelledby="b5-hero-title">
      <div className="b5-wrap b5-hero__grid">
        <div className="b5-hero__copy">
          <h1 id="b5-hero-title">
            <span className="b5-hero__lead">{hero.titleLead}</span>{" "}
            <span className="b5-hero__main">{hero.titleAccent}</span>
          </h1>
          <div className="b5-cta" ref={ctaRef}>
            <button type="button" className="b5-btn" onClick={openContact}>
              {hero.cta}
            </button>
            <p className="b5-cta__note">{hero.note}</p>
          </div>
        </div>
        <div className="b5-hero__art">
          <HeroRing heroRef={heroRef} />
        </div>
      </div>
    </section>
  );
}

function References() {
  return (
    <section className="b5-refs b5-plane b5-plane--mist" aria-labelledby="b5-refs-title">
      <div className="b5-wrap">
        <h2 id="b5-refs-title" className="b5-refs__title">
          Referencje
        </h2>
        <ul className="b5-refs__list">
          {references.map((r, i) => (
            <li key={r.id} className={`b5-ref${i === 0 ? " b5-ref--lead" : ""}`}>
              <figure>
                <span className="b5-ref__dot" aria-hidden="true" />
                <blockquote>
                  <p>„{r.quote}”</p>
                </blockquote>
                <figcaption>
                  <span className={`b5-ref__logo b5-ref__logo--${r.id}`}>
                    <img src={r.logo} alt={r.company} loading="lazy" />
                  </span>
                  <span className="b5-ref__who">
                    <strong>{r.author}</strong>
                    <span>{r.position}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className="b5-refs__bridge">{hero.lede}</p>
      </div>
    </section>
  );
}

/** Koła o polach proporcjonalnych do wartości; najechanie, fokus lub klik pokazuje opis. */
function DotChart({
  title,
  groups,
  initial,
  footnote,
  className = "",
}: {
  title: string;
  groups: Group[];
  initial: string;
  footnote?: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const figRef = useRef<HTMLElement>(null);
  const inView = useInView(figRef, { once: true, amount: 0.25 });
  const all = groups.flatMap((g) => g.items);
  const [active, setActive] = useState(initial);
  const current = all.find((d) => d.id === active) ?? all[0];
  return (
    <figure ref={figRef} className={`b5-chart ${className}`}>
      <figcaption className="b5-chart__title">{title}</figcaption>
      <div className="b5-chart__groups">
        {groups.map((g) => (
          <div className="b5-chart__group" key={g.name || "g"}>
            {g.name && <p className="b5-chart__name">{g.name}</p>}
            <div className="b5-chart__row">
              {g.items.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  className={`b5-dot b5-dot--${d.tone}`}
                  aria-pressed={d.id === current?.id}
                  onClick={() => setActive(d.id)}
                  onMouseEnter={() => setActive(d.id)}
                  onFocus={() => setActive(d.id)}
                  style={{ "--s": Math.sqrt(d.value) } as CSSProperties}
                >
                  <motion.span
                    className="b5-dot__disc"
                    aria-hidden="true"
                    initial={reduce ? false : { scale: 0 }}
                    animate={reduce || inView ? { scale: 1 } : { scale: 0 }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <span className="b5-dot__value">{d.display}</span>
                  <span className="b5-dot__caption">
                    {g.name && <span className="b5-sr">{g.name}, </span>}
                    {d.caption}
                  </span>
                  {d.sub && <span className="b5-dot__sub">{d.sub}</span>}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="b5-chart__detail" aria-live="polite">
        {current?.detail}
      </p>
      {footnote}
    </figure>
  );
}

function CaseStudy() {
  return (
    <section className="b5-case" aria-labelledby="b5-case-title">
      <div className="b5-wrap">
        <header className="b5-case__head">
          <p className="b5-kicker">Case study</p>
          <h2 id="b5-case-title">{caseStudy.title}</h2>
          <p className="b5-case__meta">
            <span>{caseStudy.industry}</span>
            <span>{caseStudy.period}</span>
          </p>
          <p className="b5-case__lead">{sentences(caseStudy.lead)[0]}</p>
        </header>

        <div className="b5-case__charts">
          <DotChart
            title={`Obserwujący: ${growth?.items[0]?.period ?? ""}`}
            groups={growthGroups}
            initial={growthGroups[0]?.items[1]?.id ?? ""}
            className="b5-chart--growth"
          />
          <DotChart
            title={`Lipiec: ${(comparison?.intro[4] ?? "").replace(/:$/, "").replace(/^./, (c) => c.toLowerCase())}`}
            groups={julyGroups}
            initial={julyGroups[0]?.items[0]?.id ?? ""}
            className="b5-chart--july"
            footnote={
              <div className="b5-chart__foot">
                <p>{comparison?.paragraphs[2]}</p>
                <p>{comparison?.paragraphs[3]}</p>
                <p className="b5-chart__statement">{comparison?.statement}</p>
              </div>
            }
          />
        </div>

        <p className="b5-case__legend">
          <span className="b5-case__legend-dot" aria-hidden="true" />
          Pole każdego koła odpowiada liczbie.
        </p>
        <a className="b5-link" href={caseStudyHref}>
          Przeczytaj całe case study
        </a>
      </div>
    </section>
  );
}

function Problem() {
  return (
    <section className="b5-section b5-problem" aria-labelledby="b5-problem-title">
      <div className="b5-wrap b5-split">
        <header className="b5-head">
          <p className="b5-kicker">{problem.eyebrow}</p>
          <h2 id="b5-problem-title">{problem.title}</h2>
          <p className="b5-lede">{problem.lede}</p>
        </header>
        <ul className="b5-lines">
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

function Services() {
  return (
    <section className="b5-section b5-plane b5-plane--lavender" id="uslugi" aria-labelledby="b5-services-title">
      <div className="b5-wrap">
        <header className="b5-head b5-head--wide">
          <p className="b5-kicker">{services.eyebrow}</p>
          <h2 id="b5-services-title">{services.title}</h2>
          <p className="b5-lede">{services.lede}</p>
        </header>
        <ul className="b5-services">
          {services.items.map((s) => (
            <li key={s.number}>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </li>
          ))}
        </ul>
        <p className="b5-closing">{services.closing}</p>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="b5-section b5-process" id="jak-pracuje" aria-labelledby="b5-process-title">
      <div className="b5-wrap">
        <header className="b5-head b5-head--wide">
          <p className="b5-kicker">{process.eyebrow}</p>
          <h2 id="b5-process-title">{process.title}</h2>
          <p className="b5-lede">{process.lede}</p>
        </header>
        <ol className="b5-steps">
          {process.steps.map((s, i) => (
            <li key={s.number} style={{ "--n": i } as CSSProperties}>
              <span className="b5-steps__dot" aria-hidden="true" />
              <div>
                <p className="b5-steps__num">{s.number}</p>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="b5-closing">{process.closing}</p>
      </div>
    </section>
  );
}

function About() {
  const [first, ...rest] = about.paragraphs;
  const name = brand.person;
  const afterName = first.startsWith(`Nazywam się ${name}`) ? first.slice(`Nazywam się ${name}`.length) : null;
  return (
    <section className="b5-about b5-plane b5-plane--mist" id="o-mnie" aria-labelledby="b5-about-title">
      <div className="b5-wrap b5-about__grid">
        <div className="b5-about__photo">
          <span className="b5-about__disc" aria-hidden="true" />
          <img
            src={photos.portrait.src}
            alt={photos.portrait.alt}
            width={photos.portrait.width}
            height={photos.portrait.height}
            loading="lazy"
          />
        </div>
        <div className="b5-about__copy">
          <p className="b5-kicker">{about.eyebrow}</p>
          <h2 id="b5-about-title">{about.title}</h2>
          <p>
            {afterName !== null ? (
              <>
                Nazywam się <strong>{name}</strong>
                {afterName}
              </>
            ) : (
              first
            )}
          </p>
          {rest.slice(0, 1).map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="b5-about__statement">{about.statement}</p>

          <ul className="b5-stats" aria-label="Doświadczenie w liczbach">
            {stats.map((s, i) => (
              <li key={s.label} className={`b5-stat b5-stat--${i}`}>
                <span
                  className="b5-stat__disc"
                  style={{ "--s": Math.sqrt(num(s.value)) } as CSSProperties}
                  aria-hidden="true"
                >
                  {s.value}
                </span>
                <span className="b5-stat__text">
                  <strong>
                    <span className="b5-sr">{s.value} </span>
                    {s.label}
                  </strong>
                  <span>{s.hint}</span>
                </span>
              </li>
            ))}
          </ul>
          <button type="button" className="b5-btn" onClick={openContact}>
            {about.cta}
          </button>
        </div>
      </div>
    </section>
  );
}

function ForWhom() {
  return (
    <section className="b5-section b5-forwhom" aria-labelledby="b5-forwhom-title">
      <div className="b5-wrap">
        <header className="b5-head b5-head--wide">
          <p className="b5-kicker">{forWhom.eyebrow}</p>
          <h2 id="b5-forwhom-title">{forWhom.title}</h2>
          <p className="b5-lede">{forWhom.lede}</p>
        </header>
        <ul className="b5-situations">
          {forWhom.situations.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </li>
          ))}
        </ul>
        <div className="b5-callout">
          <p className="b5-callout__title">{forWhom.callout.title}</p>
          <p>{forWhom.callout.text}</p>
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section className="b5-section b5-plane b5-plane--lavender" aria-labelledby="b5-benefits-title">
      <div className="b5-wrap b5-split">
        <header className="b5-head">
          <p className="b5-kicker">{benefits.eyebrow}</p>
          <h2 id="b5-benefits-title">{benefits.title}</h2>
          <p className="b5-lede">{benefits.lede}</p>
        </header>
        <dl className="b5-benefits">
          {benefits.items.map((b) => (
            <div key={b.title}>
              <dt>{b.title}</dt>
              <dd>{b.description}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="b5-wrap">
        <p className="b5-closing b5-closing--big">{benefits.closing}</p>
      </div>
    </section>
  );
}

function Articles() {
  return (
    <section className="b5-section b5-articles" aria-labelledby="b5-articles-title">
      <div className="b5-wrap">
        <h2 id="b5-articles-title" className="b5-articles__title">
          Baza wiedzy
        </h2>
        <ul>
          {articles.slice(0, 3).map((a) => (
            <li key={a.slug}>
              <a href={a.href}>
                <span className="b5-articles__name">{a.title}</span>
                <span className="b5-articles__meta">
                  <span>{a.category}</span>
                  <span>{a.readTime}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Contact({ contactRef }: { contactRef: RefObject<HTMLElement> }) {
  return (
    <section ref={contactRef} className="b5-contact" id="kontakt" aria-labelledby="b5-contact-title">
      <svg className="b5-contact__ring" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
        {ringDots.map((d) => (
          <circle key={d.i} cx={d.x0} cy={d.y0} r={d.r} />
        ))}
      </svg>
      <div className="b5-wrap b5-contact__inner">
        <p className="b5-kicker">{contact.eyebrow}</p>
        <h2 id="b5-contact-title">{contact.title}</h2>
        <p className="b5-contact__lede">{contact.lede}</p>
        <button type="button" className="b5-btn b5-btn--light" onClick={openContact}>
          {contact.cta}
        </button>
        <p className="b5-cta__note">{contact.note}</p>
      </div>
    </section>
  );
}

function Footer({ footerRef }: { footerRef: RefObject<HTMLElement> }) {
  return (
    <footer ref={footerRef} className="b5-footer">
      <div className="b5-wrap">
        <div className="b5-footer__grid">
          <div className="b5-footer__brand">
            <img src={brand.logo} alt={brand.name} width={96} height={96} loading="lazy" />
            <p>
              <strong>{brand.person}</strong>
              <span>{brand.role}</span>
            </p>
            <a className="b5-link" href={brand.linkedin}>
              LinkedIn
            </a>
          </div>
          <div className="b5-footer__certs">
            <h2>{certificates.title}</h2>
            <p>{certificates.lede}</p>
            <ul className="b5-certs">
              {certificates.items.map((c) => (
                <li key={c.label}>
                  <a href={c.href}>{c.label}</a>
                </li>
              ))}
            </ul>
            <ul className="b5-badges">
              {certificates.badges.map((b) => (
                <li key={b.alt}>
                  <img src={b.src} alt={b.alt} width={88} height={88} loading="lazy" />
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="b5-footer__base">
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
    <div className={`b5-sticky${show ? " is-on" : ""}`} aria-hidden={!show}>
      <button type="button" className="b5-btn b5-btn--float" onClick={openContact} tabIndex={show ? 0 : -1}>
        <span className="b5-sticky__dot" aria-hidden="true" />
        <span className="b5-sticky__long">{cta.primaryAlt}</span>
        <span className="b5-sticky__short">{cta.nav}</span>
      </button>
    </div>
  );
}

export default function KropkaWDzien() {
  const heroRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const [pastCta, setPastCta] = useState(false);
  const [atContact, setAtContact] = useState(false);
  const [atFooter, setAtFooter] = useState(false);

  useEffect(() => {
    const h = ctaRef.current;
    const c = contactRef.current;
    const f = footerRef.current;
    if (!h || !c || !f) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === h) setPastCta(!e.isIntersecting && e.boundingClientRect.top < 0);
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
    <div className="b5">
      <a className="b5-skip" href="#b5-main">
        Przejdź do treści
      </a>
      <Nav />
      <main id="b5-main">
        <Hero heroRef={heroRef} ctaRef={ctaRef} />
        <References />
        <CaseStudy />
        <Problem />
        <Services />
        <Process />
        <About />
        <ForWhom />
        <Benefits />
        <Articles />
        <Contact contactRef={contactRef} />
      </main>
      <Footer footerRef={footerRef} />
      <StickyCta show={pastCta && !atContact && !atFooter} />
    </div>
  );
}
