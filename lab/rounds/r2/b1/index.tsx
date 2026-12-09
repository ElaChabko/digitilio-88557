/**
 * r2/b1 „Przejrzystość: ametyst” – rodzina r1:b2, wersja dopracowana.
 * Motyw (theme-factory, własny) „Amethyst Frost”: Arctic Frost przeniesiony w fiolet.
 * Frost White #F7F4FC · Lavender Band #E4DAF6 · Lilac #B7A3E4 · Amethyst #5B3F9E · Ink Violet #241A3D
 * Newsreader (nagłówki, lekkie odcięcia) + Familjen Grotesk (tekst).
 *
 * Ela (wycięty portret) stoi na lawendowym pasie, który ciągnie się od krawędzi do krawędzi
 * i niesie referencje. Szron (backdrop-filter) tylko w dwóch miejscach: główna referencja
 * i zamknięcie strony. Reszta to czysta typografia na cienkich liniach.
 */
import { useEffect, useRef, useState } from "react";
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
  articles,
  footer,
  openContact,
} from "@lab/kit";
import type { CaseStudySection } from "@/content/caseStudies/types";
import "./style.css";

const [leadRef, ...otherRefs] = references;

type Growth = Extract<CaseStudySection, { type: "growth" }>;
type Comparison = Extract<CaseStudySection, { type: "comparison" }>;
const growth = caseStudy?.sections.find((s): s is Growth => s.type === "growth");
const comparison = caseStudy?.sections.find((s): s is Comparison => s.type === "comparison");
const [periodFrom, periodTo] = (caseStudy?.period ?? "").split(" – ");
const num = (v: string) => Number(v.replace(/\s/g, "").replace(",", "."));

/* ------------------------------------------------------------------ */

function Brand({ label }: { label: string }) {
  return (
    <a href="#top" className="b1-brand" aria-label={label}>
      <span className="b1-brand__tile">
        <img src={brand.logoNav} alt="" width={40} height={40} />
      </span>
      <span className="b1-brand__name">
        {brand.name}
        <small>{brand.person}</small>
      </span>
    </a>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="b1-nav">
      <div className="b1-wrap b1-nav__row">
        <Brand label={`${brand.name} – strona główna`} />
        <button
          type="button"
          className="b1-nav__toggle"
          aria-expanded={open}
          aria-controls="b1-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Zamknij" : "Menu"}
        </button>
        <nav id="b1-menu" className={`b1-nav__menu${open ? " is-open" : ""}`} aria-label="Główna">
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
          <button type="button" className="b1-btn b1-btn--line" onClick={openContact}>
            {cta.nav}
          </button>
        </nav>
      </div>
    </header>
  );
}

function Hero({ ctaRef }: { ctaRef: React.RefObject<HTMLDivElement> }) {
  return (
    <section className="b1-hero" id="top" aria-labelledby="b1-hero-title">
      <div className="b1-hero__band" aria-hidden="true" />
      <div className="b1-wrap b1-hero__grid">
        <div className="b1-hero__copy">
          <h1 id="b1-hero-title">
            <span className="b1-hero__lead">{hero.titleLead}</span>{" "}
            <span className="b1-hero__accent">{hero.titleAccent}</span>
          </h1>
          <div className="b1-cta" ref={ctaRef}>
            <button type="button" className="b1-btn" onClick={openContact}>
              {hero.cta}
            </button>
            <p className="b1-cta__note">{hero.note}</p>
          </div>
        </div>
        <figure className="b1-hero__figure">
          <img
            src={photos.portrait.src}
            alt={photos.portrait.alt}
            width={photos.portrait.width}
            height={photos.portrait.height}
            loading="eager"
          />
        </figure>
      </div>
    </section>
  );
}

function References() {
  return (
    <section className="b1-refs" aria-labelledby="b1-refs-title">
      <div className="b1-wrap">
        <h2 id="b1-refs-title" className="b1-sr">
          Referencje
        </h2>
        <figure className="b1-frost b1-refs__lead">
          <blockquote>
            <p>„{leadRef.quote}”</p>
          </blockquote>
          <figcaption>
            <span className="b1-logo">
              <img src={leadRef.logo} alt={leadRef.company} width={96} height={62} />
            </span>
            <span className="b1-person">
              <strong>{leadRef.author}</strong>
              <span>{leadRef.position}</span>
            </span>
          </figcaption>
        </figure>
        <ul className="b1-refs__list">
          {otherRefs.map((r) => (
            <li key={r.id}>
              <figure>
                <blockquote>
                  <p>„{r.quote}”</p>
                </blockquote>
                <figcaption>
                  <span className="b1-logo">
                    <img src={r.logo} alt={r.company} loading="lazy" />
                  </span>
                  <span className="b1-person">
                    <strong>{r.author}</strong>
                    <span>{r.position}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className="b1-refs__letters">
          Listy referencyjne:{" "}
          {references.map((r, i) => (
            <span key={r.id}>
              <a href={r.letterImage}>{r.company}</a>
              {i < references.length - 1 ? ", " : ""}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

function Problem() {
  return (
    <section className="b1-section b1-problem" aria-labelledby="b1-problem">
      <div className="b1-wrap">
        <p className="b1-statement">{hero.lede}</p>
        <div className="b1-split">
          <header className="b1-head">
            <p className="b1-kicker">{problem.eyebrow}</p>
            <h2 id="b1-problem">{problem.title}</h2>
            <p className="b1-lede">{problem.lede}</p>
          </header>
          <ul className="b1-lines">
            {problem.items.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Dwie linie wzrostu na wspólnej skali: start i koniec okresu współpracy. */
function GrowthLines() {
  if (!growth) return null;
  const max = Math.max(...growth.items.map((g) => num(g.to)));
  const W = 320;
  const H = 120;
  const y = (v: number) => H - 8 - (v / max) * (H - 24);
  return (
    <figure className="b1-growth">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="b1-growth-cap" preserveAspectRatio="none">
        <line x1="0" x2={W} y1={H - 8} y2={H - 8} className="b1-growth__base" />
        {growth.items.map((g, i) => (
          <g key={g.name} className={`b1-growth__s b1-growth__s--${i}`}>
            <line x1="10" x2={W - 10} y1={y(num(g.from))} y2={y(num(g.to))} vectorEffect="non-scaling-stroke" />
            <circle cx="10" cy={y(num(g.from))} r="3.5" />
            <circle cx={W - 10} cy={y(num(g.to))} r="4.5" />
          </g>
        ))}
      </svg>
      <figcaption id="b1-growth-cap">
        <span>{periodFrom}</span>
        <span className="b1-growth__legend">
          {growth.items.map((g, i) => (
            <span key={g.name} className={`b1-growth__key b1-growth__key--${i}`}>
              {g.name}: {g.from} → {g.to}
            </span>
          ))}
        </span>
        <span>{periodTo}</span>
      </figcaption>
    </figure>
  );
}

function CaseStudy() {
  if (!caseStudy) return null;
  const fb = growth?.items[0];
  const ig = growth?.items[1];
  const [cmpFb, cmpIg] = comparison?.items ?? [];
  return (
    <section className="b1-section b1-case" id="wspolprace" aria-labelledby="b1-case">
      <div className="b1-wrap">
        <header className="b1-case__head">
          <p className="b1-kicker">
            Case study, {caseStudy.period}
          </p>
          <h2 id="b1-case">{caseStudy.title}</h2>
        </header>
        <div className="b1-case__grid">
          <dl className="b1-case__growth">
            {fb && (
              <div>
                <dt>obserwujących na Facebooku</dt>
                <dd>
                  {fb.from} <span aria-hidden="true">→</span>
                  <span className="b1-sr"> do </span> {fb.to}
                </dd>
              </div>
            )}
            {ig && (
              <div>
                <dt>obserwujących na Instagramie</dt>
                <dd>
                  {ig.from} <span aria-hidden="true">→</span>
                  <span className="b1-sr"> do </span> {ig.to}
                </dd>
              </div>
            )}
          </dl>
          <GrowthLines />
        </div>
        <div className="b1-case__more">
          <p className="b1-case__lead">{caseStudy.lead}</p>
          {cmpFb && cmpIg && (
            <dl className="b1-case__compare" aria-label="Lipiec: przy niemal identycznym wydatku">
              <div>
                <dt>{cmpFb.name}</dt>
                <dd>
                  <strong>{cmpFb.primaryValue}</strong> {cmpFb.primaryLabel}, {cmpFb.secondaryValue}{" "}
                  {cmpFb.secondaryLabel}
                </dd>
              </div>
              <div>
                <dt>{cmpIg.name}</dt>
                <dd>
                  <strong>{cmpIg.primaryValue}</strong> {cmpIg.primaryLabel}, {cmpIg.secondaryValue}{" "}
                  {cmpIg.secondaryLabel}
                </dd>
              </div>
              <div>
                <dt>{caseStudy.results[2].value}</dt>
                <dd>
                  {caseStudy.results[2].label}. {caseStudy.results[2].description}
                </dd>
              </div>
            </dl>
          )}
          {comparison?.statement && <p className="b1-case__statement">{comparison.statement}</p>}
          <a className="b1-link" href={caseStudyHref}>
            Przeczytaj całe case study
          </a>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const [open, setOpen] = useState(0);
  return (
    <section className="b1-section b1-plane b1-services" id="uslugi" aria-labelledby="b1-services">
      <div className="b1-wrap b1-split">
        <header className="b1-head">
          <p className="b1-kicker">{services.eyebrow}</p>
          <h2 id="b1-services">{services.title}</h2>
          <p className="b1-lede">{services.lede}</p>
          <p className="b1-services__closing">{services.closing}</p>
        </header>
        <ul className="b1-acc">
          {services.items.map((s, i) => {
            const isOpen = open === i;
            return (
              <li key={s.title} className={isOpen ? "is-open" : undefined}>
                <h3>
                  <button
                    type="button"
                    id={`b1-acc-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`b1-acc-panel-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span>{s.title}</span>
                    <span className="b1-acc__icon" aria-hidden="true" />
                  </button>
                </h3>
                <div
                  id={`b1-acc-panel-${i}`}
                  role="region"
                  aria-labelledby={`b1-acc-${i}`}
                  className="b1-acc__panel"
                  hidden={!isOpen}
                >
                  <p>{s.description}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Process() {
  const reduce = useReducedMotion();
  return (
    <section className="b1-section b1-process" id="jak-pracuje" aria-labelledby="b1-process">
      <div className="b1-wrap">
        <header className="b1-head b1-head--wide">
          <p className="b1-kicker">{process.eyebrow}</p>
          <h2 id="b1-process">{process.title}</h2>
          <p className="b1-lede">{process.lede}</p>
        </header>
        <div className="b1-timeline">
          <motion.span
            className="b1-timeline__line b1-timeline__line--v"
            aria-hidden="true"
            initial={reduce ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.span
            className="b1-timeline__line b1-timeline__line--h"
            aria-hidden="true"
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          />
          <ol>
            {process.steps.map((s) => (
              <li key={s.number}>
                <span className="b1-timeline__dot" aria-hidden="true" />
                <span className="b1-timeline__num">{s.number}</span>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </li>
            ))}
          </ol>
        </div>
        <p className="b1-pull">{process.closing}</p>
      </div>
    </section>
  );
}

function About() {
  const [first, ...rest] = about.paragraphs;
  const name = "Ela Chabko";
  const at = first.indexOf(name);
  return (
    <section className="b1-section b1-about" id="o-mnie" aria-labelledby="b1-about">
      <div className="b1-wrap">
        <div className="b1-about__grid">
          <figure className="b1-about__photo">
            <img
              src={photos.desk.src}
              alt={photos.desk.alt}
              width={photos.desk.width}
              height={photos.desk.height}
              loading="lazy"
            />
          </figure>
          <div className="b1-about__copy">
            <p className="b1-kicker">{about.eyebrow}</p>
            <h2 id="b1-about">{about.title}</h2>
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
        <dl className="b1-stats" aria-label="Doświadczenie w liczbach">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="b1-sr">{s.label}</dt>
              <dd>
                <span className="b1-stats__value">{s.value}</span>{" "}
                <span className="b1-stats__label">{s.label}</span>
                <span className="b1-stats__hint">{s.hint}</span>
              </dd>
            </div>
          ))}
        </dl>
        <div className="b1-about__close">
          <blockquote className="b1-about__statement">
            <p>{about.statement}</p>
          </blockquote>
          <button type="button" className="b1-btn" onClick={openContact}>
            {about.cta}
          </button>
        </div>
      </div>
    </section>
  );
}

function ForWhom() {
  return (
    <section className="b1-section b1-plane b1-forwhom" aria-labelledby="b1-forwhom">
      <div className="b1-wrap">
        <header className="b1-head b1-head--wide">
          <p className="b1-kicker">{forWhom.eyebrow}</p>
          <h2 id="b1-forwhom">{forWhom.title}</h2>
          <p className="b1-lede">{forWhom.lede}</p>
        </header>
        <ul className="b1-lines b1-lines--two">
          {forWhom.situations.map((s) => (
            <li key={s.title}>
              <p className="b1-lines__tag">{s.eyebrow}</p>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </li>
          ))}
        </ul>
        <div className="b1-callout">
          <p className="b1-callout__title">{forWhom.callout.title}</p>
          <p>{forWhom.callout.text}</p>
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section className="b1-section b1-benefits" aria-labelledby="b1-benefits">
      <div className="b1-wrap">
        <header className="b1-head b1-head--wide">
          <p className="b1-kicker">{benefits.eyebrow}</p>
          <h2 id="b1-benefits">{benefits.title}</h2>
          <p className="b1-lede">{benefits.lede}</p>
        </header>
        <dl className="b1-words">
          {benefits.items.map((b) => (
            <div key={b.title}>
              <dt>{b.title}</dt>
              <dd>{b.description}</dd>
            </div>
          ))}
        </dl>
        <p className="b1-pull">{benefits.closing}</p>
      </div>
    </section>
  );
}

function Articles() {
  return (
    <section className="b1-section b1-articles" aria-labelledby="b1-articles">
      <div className="b1-wrap">
        <div className="b1-articles__head">
          <h2 id="b1-articles">Baza wiedzy</h2>
          <a className="b1-link" href="/baza-wiedzy">
            Wszystkie artykuły
          </a>
        </div>
        <ul className="b1-articles__list">
          {articles.map((a) => (
            <li key={a.slug}>
              <a href={a.href}>
                <span className="b1-articles__title">{a.title}</span>
                <span className="b1-articles__meta">
                  {a.category}, {a.readTime}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Contact({ sectionRef }: { sectionRef: React.RefObject<HTMLElement> }) {
  return (
    <section className="b1-contact" id="kontakt" aria-labelledby="b1-contact" ref={sectionRef}>
      <div className="b1-wrap">
        <div className="b1-frost b1-contact__panel">
          <img
            className="b1-contact__photo"
            src={photos.about.src}
            alt={photos.about.alt}
            width={photos.about.width}
            height={photos.about.height}
            loading="lazy"
          />
          <div className="b1-contact__copy">
            <p className="b1-kicker">{contact.eyebrow}</p>
            <h2 id="b1-contact">{contact.title}</h2>
            <p className="b1-lede">{contact.lede}</p>
            <div className="b1-cta">
              <button type="button" className="b1-btn" onClick={openContact}>
                {contact.cta}
              </button>
              <p className="b1-cta__note">{contact.note}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer({ footerRef }: { footerRef: React.RefObject<HTMLElement> }) {
  return (
    <footer className="b1-footer" ref={footerRef}>
      <div className="b1-wrap">
        <div className="b1-footer__grid">
          <div>
            <Brand label={`${brand.name} – do góry`} />
            <p className="b1-footer__role">{brand.role}</p>
            <a className="b1-link" href={brand.linkedin}>
              LinkedIn
            </a>
          </div>
          <div>
            <h2 className="b1-footer__title">{certificates.title}</h2>
            <p className="b1-footer__lede">{certificates.lede}</p>
            <ul className="b1-certs">
              {certificates.items.map((c) => (
                <li key={c.label}>
                  <a href={c.href}>{c.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <ul className="b1-badges">
            {certificates.badges.map((b) => (
              <li key={b.alt}>
                <img src={b.src} alt={b.alt} width={96} height={96} loading="lazy" />
              </li>
            ))}
          </ul>
        </div>
        <div className="b1-footer__base">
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

/** Przycisk rozmowy jadący z czytelnikiem: po zniknięciu CTA z hero, chowa się przy kontakcie i stopce. */
function StickyCta({
  heroCta,
  contactRef,
  footerRef,
}: {
  heroCta: React.RefObject<HTMLElement>;
  contactRef: React.RefObject<HTMLElement>;
  footerRef: React.RefObject<HTMLElement>;
}) {
  const [show, setShow] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const state = { hero: true, end: false };
    const seen = new Map<Element, boolean>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) seen.set(e.target, e.isIntersecting);
      state.hero = heroCta.current ? seen.get(heroCta.current) ?? state.hero : false;
      state.end = [contactRef.current, footerRef.current].some((el) => el && seen.get(el));
      setShow(!state.hero && !state.end);
    });
    [heroCta.current, contactRef.current, footerRef.current].forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [heroCta, contactRef, footerRef]);
  useEffect(() => {
    const el = btn.current?.parentElement;
    if (!el) return;
    if (show) el.removeAttribute("inert");
    else el.setAttribute("inert", "");
  }, [show]);
  return (
    <div className={`b1-sticky${show ? " is-on" : ""}`} aria-hidden={!show}>
      <button ref={btn} type="button" className="b1-btn b1-sticky__btn" onClick={openContact} tabIndex={show ? 0 : -1}>
        <span className="b1-sticky__long">{cta.primaryAlt}</span>
        <span className="b1-sticky__short">{cta.nav}</span>
      </button>
    </div>
  );
}

export default function PrzejrzystoscAmetyst() {
  const heroCta = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  return (
    <div className="b1">
      <a className="b1-skip" href="#b1-main">
        Przejdź do treści
      </a>
      <Nav />
      <main id="b1-main">
        <Hero ctaRef={heroCta} />
        <References />
        <Problem />
        <CaseStudy />
        <Services />
        <Process />
        <About />
        <ForWhom />
        <Benefits />
        <Articles />
        <Contact sectionRef={contactRef} />
      </main>
      <Footer footerRef={footerRef} />
      <StickyCta heroCta={heroCta} contactRef={contactRef} footerRef={footerRef} />
    </div>
  );
}
