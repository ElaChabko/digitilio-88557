/**
 * b2 „Pasma” – runda 2, rodzina r1:b2 („Przejrzystość”), wersja odważna kolorem.
 * Motyw (theme-factory, własny) „Violet Bands”: Deep Violet #2E1A5E · Ultraviolet #5B34D6 ·
 * Lilac #CDBDF5 · Paper #FBF9FF · Ink #1C1233 · akcent Lime #D8F26A.
 * Gloock (nagłówki) + Hanken Grotesk (tekst).
 * Strona to stos pełnoszerokich pasm koloru; spokojny szeryf i Ela na pierwszym planie
 * zostają z rundy 1, ale wszystko stoi na pełnych płaszczyznach fioletu i dużych kadrach zdjęć.
 * Jeden moment ruchu: kolor pasma „wjeżdża” (clip-path) przy przewijaniu.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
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
import "./style.css";

type Tone = "paper" | "lilac" | "violet" | "deep";

/**
 * Pasmo koloru. Na pasmach nasyconych kolor tła „wjeżdża” od lewej tuż przed wejściem w widok
 * (jeden, wspólny gest ruchu). Bez JS albo przy ograniczonym ruchu pasmo jest po prostu pełne.
 */
function Band({
  tone,
  id,
  label,
  labelledBy,
  className = "",
  children,
}: {
  tone: Tone;
  id?: string;
  label?: string;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
}) {
  const reduce = useReducedMotion();
  const sweep = !reduce && (tone === "violet" || tone === "deep");
  const bg = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = bg.current;
    if (!sweep || !el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-sweep");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [sweep]);
  return (
    <section
      id={id}
      className={`b2r-band b2r-band--${tone} ${className}`}
      aria-label={label}
      aria-labelledby={labelledBy}
    >
      <div className="b2r-band__bg" aria-hidden="true" ref={bg} />
      <div className="b2r-band__content">{children}</div>
    </section>
  );
}

function Logo() {
  return (
    <a href="#top" className="b2r-brand" aria-label={`${brand.name} – strona główna`}>
      <span className="b2r-brand__tile">
        <img src={brand.logoNav} alt="" width={40} height={40} />
      </span>
      <span className="b2r-brand__text">
        {brand.name}
        <small>{brand.person}</small>
      </span>
    </a>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="b2r-nav">
      <div className="b2r-wrap b2r-nav__row">
        <Logo />
        <button
          type="button"
          className="b2r-nav__toggle"
          aria-expanded={open}
          aria-controls="b2r-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Zamknij" : "Menu"}
        </button>
        <nav id="b2r-menu" className={`b2r-nav__menu${open ? " is-open" : ""}`} aria-label="Główna">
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
          <button type="button" className="b2r-btn b2r-btn--ink" onClick={openContact}>
            {cta.nav}
          </button>
        </nav>
      </div>
    </header>
  );
}

function Hero({ ctaRef }: { ctaRef: React.RefObject<HTMLDivElement> }) {
  return (
    <section className="b2r-hero" id="top" aria-labelledby="b2r-hero-title">
      <figure className="b2r-hero__photo">
        <img
          src={photos.about.src}
          alt={photos.about.alt}
          width={photos.about.width}
          height={photos.about.height}
          loading="eager"
        />
      </figure>
      <div className="b2r-hero__plane">
        <div className="b2r-hero__copy">
          <h1 id="b2r-hero-title">
            <span className="b2r-hero__lead">{hero.titleLead}</span>
            <span className="b2r-hero__accent">{hero.titleAccent}</span>
          </h1>
          <div className="b2r-cta" ref={ctaRef}>
            <button type="button" className="b2r-btn b2r-btn--lime b2r-btn--lg" onClick={openContact}>
              {hero.cta}
            </button>
            <p className="b2r-cta__note">{hero.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function References() {
  const [active, setActive] = useState(0);
  const ref = references[active];
  return (
    <Band tone="lilac" className="b2r-refs" labelledBy="b2r-refs-title">
      <div className="b2r-wrap">
        <h2 id="b2r-refs-title" className="b2r-kicker">
          Referencje
        </h2>
        <div className="b2r-refs__grid">
          <figure className="b2r-refs__quote" aria-live="polite">
            <blockquote key={ref.id}>
              <p>„{ref.quote}”</p>
            </blockquote>
            <figcaption>
              <strong>{ref.author}</strong>
              <span>{ref.position}</span>
              <a href={ref.letterPdf} className="b2r-link">
                List referencyjny {ref.company}
              </a>
            </figcaption>
          </figure>
          <div className="b2r-refs__pick" role="group" aria-label="Wybierz referencję">
            {references.map((r, i) => (
              <button
                key={r.id}
                type="button"
                className="b2r-refs__logo"
                aria-pressed={i === active}
                onClick={() => setActive(i)}
              >
                <img src={r.logo} alt={r.company} loading="lazy" />
              </button>
            ))}
          </div>
        </div>
        <p className="b2r-refs__desc">{ref.description}</p>
      </div>
    </Band>
  );
}

const growth = caseStudy.sections.find(
  (s): s is Extract<(typeof caseStudy.sections)[number], { type: "growth" }> => s.type === "growth",
);
const comparison = caseStudy.sections.find(
  (s): s is Extract<(typeof caseStudy.sections)[number], { type: "comparison" }> =>
    s.type === "comparison",
);

const toNum = (v: string) => Number(v.replace(/\s/g, "").replace(",", "."));

function GrowthBars({ from, to, max }: { from: number; to: number; max: number }) {
  const w = 100;
  const fromW = (from / max) * w;
  const toW = (to / max) * w;
  return (
    <svg className="b2r-bars" viewBox="0 0 100 18" preserveAspectRatio="none" aria-hidden="true">
      <rect x="0" y="0" width={w} height="7" className="b2r-bars__track" />
      <rect x="0" y="0" width={fromW} height="7" className="b2r-bars__from" />
      <rect x="0" y="11" width={w} height="7" className="b2r-bars__track" />
      <rect x="0" y="11" width={toW} height="7" className="b2r-bars__to" />
    </svg>
  );
}

function CaseStudy() {
  const items = growth?.items ?? [];
  const max = Math.max(...items.map((i) => toNum(i.to)), 1);
  const [lead, ...results] = caseStudy.results;
  return (
    <Band tone="deep" className="b2r-case" labelledBy="b2r-case-title">
      <div className="b2r-wrap">
        <p className="b2r-kicker">Case study</p>
        <h2 id="b2r-case-title" className="b2r-case__title">
          {caseStudy.title}
        </h2>
        <p className="b2r-case__period">{caseStudy.period}</p>

        <div className="b2r-case__growth">
          {items.map((item) => (
            <figure key={item.name} className="b2r-growth">
              <figcaption>
                <span className="b2r-growth__name">{item.name}</span>
                <span className="b2r-growth__nums">
                  {item.from} <span aria-hidden="true">→</span>
                  <span className="b2r-sr"> do </span> {item.to}
                </span>
                <span className="b2r-growth__label">obserwujących, {item.period}</span>
              </figcaption>
              <GrowthBars from={toNum(item.from)} to={toNum(item.to)} max={max} />
              {item.name === "Facebook" && <p className="b2r-case__lead-desc">{lead.description}</p>}
            </figure>
          ))}
        </div>

        {comparison && (
          <div className="b2r-case__compare">
            <p className="b2r-case__compare-intro">{comparison.intro[comparison.intro.length - 1]}</p>
            <dl>
              {comparison.items.map((c) => (
                <div key={c.name}>
                  <dt>{c.name}</dt>
                  <dd>
                    <strong>{c.primaryValue}</strong> {c.primaryLabel}
                    {c.secondaryValue && (
                      <span>
                        {" "}
                        po {c.secondaryValue}
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            {comparison.statement && <p className="b2r-case__statement">{comparison.statement}</p>}
          </div>
        )}

        <ul className="b2r-case__results">
          {results.map((r) => (
            <li key={r.label}>
              <strong>{r.value}</strong>
              <span>{r.label}</span>
            </li>
          ))}
        </ul>
        <a href={caseStudyHref} className="b2r-link b2r-link--light">
          Przeczytaj całe case study
        </a>
      </div>
    </Band>
  );
}

function Problem() {
  return (
    <Band tone="paper" className="b2r-problem" labelledBy="b2r-problem-title">
      <div className="b2r-wrap b2r-split">
        <header className="b2r-head">
          <p className="b2r-kicker">{problem.eyebrow}</p>
          <h2 id="b2r-problem-title">{problem.title}</h2>
          <p className="b2r-lede">{problem.lede}</p>
        </header>
        <ul className="b2r-problem__list">
          {problem.items.map((item) => (
            <li key={item.number}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </Band>
  );
}

function Services() {
  return (
    <Band tone="lilac" id="uslugi" className="b2r-services" labelledBy="b2r-services-title">
      <div className="b2r-wrap">
        <header className="b2r-head b2r-head--wide">
          <p className="b2r-kicker">{services.eyebrow}</p>
          <h2 id="b2r-services-title">{services.title}</h2>
          <p className="b2r-lede">{services.lede}</p>
        </header>
        <ul className="b2r-services__list">
          {services.items.map((s) => (
            <li key={s.number}>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </li>
          ))}
        </ul>
        <p className="b2r-closing">{services.closing}</p>
      </div>
    </Band>
  );
}

function Process() {
  return (
    <Band tone="paper" id="jak-pracuje" className="b2r-process" labelledBy="b2r-process-title">
      <div className="b2r-wrap">
        <header className="b2r-head b2r-head--wide">
          <p className="b2r-kicker">{process.eyebrow}</p>
          <h2 id="b2r-process-title">{process.title}</h2>
          <p className="b2r-lede">{process.lede}</p>
        </header>
        <ol className="b2r-process__steps">
          {process.steps.map((s) => (
            <li key={s.number}>
              <span className="b2r-process__num" aria-hidden="true">
                {s.number}
              </span>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </li>
          ))}
        </ol>
        <p className="b2r-closing">{process.closing}</p>
      </div>
    </Band>
  );
}

function About() {
  const [first, ...rest] = about.paragraphs;
  const name = brand.person;
  const firstRest = first.startsWith(`Nazywam się ${name}`) ? first.slice(`Nazywam się ${name}`.length) : null;
  return (
    <Band tone="deep" id="o-mnie" className="b2r-about" labelledBy="b2r-about-title">
      <div className="b2r-about__grid">
        <figure className="b2r-about__photo">
          <img
            src={photos.desk.src}
            alt={photos.desk.alt}
            width={photos.desk.width}
            height={photos.desk.height}
            loading="lazy"
          />
        </figure>
        <div className="b2r-about__copy">
          <p className="b2r-kicker">{about.eyebrow}</p>
          <h2 id="b2r-about-title">{about.title}</h2>
          <p className="b2r-about__stats" aria-label="Ela Chabko w liczbach">
            {stats.map((s, i) => (
              <span key={s.label} className="b2r-stat">
                <span className="b2r-stat__value">{s.value}</span> {s.label}
                {i < stats.length - 1 ? "," : "."}
                <span className="b2r-stat__hint">{s.hint}</span>
              </span>
            ))}
          </p>
          <div className="b2r-about__text">
            <p>
              {firstRest !== null ? (
                <>
                  Nazywam się <strong>{name}</strong>
                  {firstRest}
                </>
              ) : (
                first
              )}
            </p>
            {rest.slice(0, 1).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <blockquote className="b2r-about__statement">
            <p>{about.statement}</p>
          </blockquote>
          <button type="button" className="b2r-btn b2r-btn--lime" onClick={openContact}>
            {about.cta}
          </button>
        </div>
      </div>
    </Band>
  );
}

function ForWhom() {
  return (
    <Band tone="lilac" className="b2r-whom" labelledBy="b2r-whom-title">
      <div className="b2r-wrap">
        <header className="b2r-head b2r-head--wide">
          <p className="b2r-kicker">{forWhom.eyebrow}</p>
          <h2 id="b2r-whom-title">{forWhom.title}</h2>
          <p className="b2r-lede">{forWhom.lede}</p>
        </header>
        <ul className="b2r-whom__list">
          {forWhom.situations.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </li>
          ))}
        </ul>
        <p className="b2r-whom__callout">{forWhom.callout.title}</p>
      </div>
    </Band>
  );
}

function Benefits() {
  return (
    <Band tone="paper" className="b2r-benefits" labelledBy="b2r-benefits-title">
      <div className="b2r-wrap b2r-split">
        <header className="b2r-head">
          <p className="b2r-kicker">{benefits.eyebrow}</p>
          <h2 id="b2r-benefits-title">{benefits.title}</h2>
          <p className="b2r-lede">{benefits.lede}</p>
        </header>
        <dl className="b2r-benefits__list">
          {benefits.items.map((b) => (
            <div key={b.title}>
              <dt>{b.title}</dt>
              <dd>{b.description}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="b2r-wrap">
        <p className="b2r-benefits__closing">{benefits.closing}</p>
      </div>
    </Band>
  );
}

function Contact({ sectionRef }: { sectionRef: React.RefObject<HTMLDivElement> }) {
  return (
    <div ref={sectionRef}>
      <Band tone="violet" id="kontakt" className="b2r-contact" labelledBy="b2r-contact-title">
        <div className="b2r-wrap b2r-contact__grid">
          <div className="b2r-contact__copy">
            <p className="b2r-kicker">{contact.eyebrow}</p>
            <h2 id="b2r-contact-title">{contact.title}</h2>
            <p className="b2r-lede">{contact.lede}</p>
            <div className="b2r-cta">
              <button type="button" className="b2r-btn b2r-btn--lime b2r-btn--lg" onClick={openContact}>
                {contact.cta}
              </button>
              <p className="b2r-cta__note">{contact.note}</p>
            </div>
          </div>
          <figure className="b2r-contact__portrait">
            <img
              src={photos.portrait.src}
              alt={photos.portrait.alt}
              width={photos.portrait.width}
              height={photos.portrait.height}
              loading="lazy"
            />
          </figure>
        </div>
      </Band>
    </div>
  );
}

function Footer({ footerRef }: { footerRef: React.RefObject<HTMLElement> }) {
  return (
    <footer className="b2r-footer" ref={footerRef}>
      <div className="b2r-wrap">
        <div className="b2r-footer__top">
          <Logo />
          <nav aria-label="Stopka">
            <ul>
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
              <li>
                <a href={brand.linkedin} rel="noopener">
                  LinkedIn
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <div className="b2r-footer__certs">
          <h2>{certificates.title}</h2>
          <p>{certificates.lede}</p>
          <ul className="b2r-footer__certlist">
            {certificates.items.map((c) => (
              <li key={c.label}>
                <a href={c.href}>{c.label}</a>
              </li>
            ))}
          </ul>
          <ul className="b2r-footer__badges">
            {certificates.badges.map((b) => (
              <li key={b.alt}>
                <img src={b.src} alt={b.alt} width={88} height={88} loading="lazy" />
              </li>
            ))}
          </ul>
        </div>
        <div className="b2r-footer__bottom">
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

/** Przycisk rozmowy, który jedzie z czytelnikiem: po zniknięciu przycisku z hero, do sekcji kontaktu. */
function StickyCta({
  heroCta,
  contactRef,
  footerRef,
}: {
  heroCta: React.RefObject<HTMLDivElement>;
  contactRef: React.RefObject<HTMLDivElement>;
  footerRef: React.RefObject<HTMLElement>;
}) {
  const [show, setShow] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const state = { heroVisible: true, endVisible: false };
    const visible = new Map<Element, boolean>();
    const update = () => {
      state.heroVisible = !!(heroCta.current && visible.get(heroCta.current));
      state.endVisible =
        !!(contactRef.current && visible.get(contactRef.current)) ||
        !!(footerRef.current && visible.get(footerRef.current));
      setShow(!state.heroVisible && !state.endVisible);
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => visible.set(e.target, e.isIntersecting));
      update();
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
    <div className={`b2r-sticky${show ? " is-on" : ""}`} aria-hidden={!show}>
      <button ref={btn} type="button" className="b2r-btn b2r-sticky__btn" onClick={openContact} tabIndex={show ? 0 : -1}>
        <span className="b2r-sticky__dot" aria-hidden="true" />
        {cta.primaryAlt}
      </button>
    </div>
  );
}

export default function Pasma() {
  const heroCta = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  return (
    <div className="b2r">
      <a className="b2r-skip" href="#b2r-main">
        Przejdź do treści
      </a>
      <Nav />
      <main id="b2r-main">
        <Hero ctaRef={heroCta} />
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
      <StickyCta heroCta={heroCta} contactRef={contactRef} footerRef={footerRef} />
    </div>
  );
}
