/**
 * f4 „Zorza” – nowy kierunek z katalogu ui-ux-pro-max.
 * Styl: Gradient Mesh / Aurora Evolved (#65, rodzic Aurora UI #10) w jasnej wersji.
 * Paleta: Wallpaper & Theme App (#159: fiolet + róż + błękit) złagodzona brzoskwinią.
 * Fonty: Fashion Forward (#18) – Syne + Manrope.
 * Jedna mocna rzecz: żywe, miękkie światło zorzy, które idzie za kursorem; reszta spokojna,
 * wyśrodkowana, organiczne kształty zamiast kart.
 */
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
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
import type { CaseStudySection } from "@/content/caseStudies/types";
import "./style.css";

type Growth = Extract<CaseStudySection, { type: "growth" }>;
const growth = caseStudy?.sections.find((s): s is Growth => s.type === "growth");
const num = (v: string) => Number(v.replace(/\s/g, ""));
const maxTo = Math.max(...(growth?.items.map((g) => num(g.to)) ?? [1]));
/** Promień kuli: pole proporcjonalne do liczby. */
const radius = (v: string, max = 46) => Math.sqrt(num(v) / maxTo) * max;

const prefersReduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function useDock(start: React.RefObject<HTMLElement>, ends: React.RefObject<HTMLElement>[]) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const state = new Map<Element, boolean>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const top = e.boundingClientRect.top;
        state.set(e.target, e.isIntersecting || (e.target === start.current ? top > 0 : top < 0));
      }
      let blocked = false;
      state.forEach((v) => (blocked ||= v));
      setShow(!blocked);
    });
    [start, ...ends].forEach((r) => r.current && io.observe(r.current));
    return () => io.disconnect();
  }, [start, ends]);
  return show;
}

/** Zorza w okładce idzie za kursorem (zmienne --mx/--my). */
function usePointerGlow(ref: React.RefObject<HTMLElement>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced()) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
        el.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
      });
    };
    el.addEventListener("pointermove", onMove);
    return () => {
      el.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [ref]);
}

/** Ścieżka procesu rysuje się wraz z przewijaniem sekcji (--p od 0 do 1). */
function useScrollProgress(ref: React.RefObject<HTMLElement>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReduced()) {
      el.style.setProperty("--p", "1");
      return;
    }
    let raf = 0;
    let best = 0;
    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height * 0.6)));
      // rysuje się raz – nie cofa przy przewijaniu w górę
      best = Math.max(best, p);
      el.style.setProperty("--p", best.toFixed(3));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [ref]);
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="z-header">
      <div className="z-wrap z-header__bar">
        <a className="z-brand" href="#top" aria-label={`${brand.name} – strona główna`}>
          <img src={brand.logoNav} alt="" width={40} height={40} />
          <span>{brand.name}</span>
        </a>
        <nav className="z-nav" aria-label="Główna">
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
            <li>
              <a href={languageLink.href} lang="en" aria-label="English">
                {languageLink.label}
              </a>
            </li>
          </ul>
        </nav>
        <button type="button" className="z-btn z-btn--glass z-header__cta" onClick={openContact}>
          {cta.nav}
        </button>
        <button
          type="button"
          className="z-menu"
          aria-expanded={open}
          aria-controls="z-mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X aria-hidden size={22} /> : <Menu aria-hidden size={22} />}
          <span className="z-sr">Menu</span>
        </button>
      </div>
      <nav id="z-mobile-nav" className="z-mobile-nav" aria-label="Główna (telefon)" hidden={!open}>
        <ul className="z-wrap">
          {nav.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a href={languageLink.href} lang="en">
              English
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

function Services() {
  const [open, setOpen] = useState(0);
  return (
    <ul className="z-services">
      {services.items.map((item, i) => {
        const isOpen = open === i;
        return (
          <li key={item.title} className={isOpen ? "is-open" : undefined}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`z-svc-${i}`}
                id={`z-svc-btn-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                <span>{item.title}</span>
                <ChevronDown aria-hidden size={22} />
              </button>
            </h3>
            <div id={`z-svc-${i}`} role="region" aria-labelledby={`z-svc-btn-${i}`} className="z-services__body">
              <p>{item.description}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default function Aurora() {
  useReveal();
  const heroRef = useRef<HTMLElement>(null);
  const processRef = useRef<HTMLElement>(null);
  const heroCta = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const [ends] = useState(() => [contactRef, footerRef]);
  const dock = useDock(heroCta, ends);
  usePointerGlow(heroRef);
  useScrollProgress(processRef);

  const [firstPara, ...restParas] = about.paragraphs;

  return (
    <div className="z" id="top">
      <a className="z-skip" href="#main">
        Przejdź do treści
      </a>
      <div className="z-sky" aria-hidden="true">
        <span className="z-sky__b z-sky__b--1" />
        <span className="z-sky__b z-sky__b--2" />
        <span className="z-sky__b z-sky__b--3" />
      </div>

      <Header />

      <main id="main">
        {/* OKŁADKA */}
        <section className="z-hero" ref={heroRef} aria-labelledby="z-title">
          <div className="z-hero__aurora" aria-hidden="true">
            <span className="z-a z-a--1" />
            <span className="z-a z-a--2" />
            <span className="z-a z-a--3" />
            <span className="z-a z-a--4" />
            <span className="z-a z-a--cursor" />
          </div>
          <div className="z-wrap z-hero__inner">
            <h1 id="z-title" className="z-hero__title">
              <span>{hero.titleLead}</span> <span>{hero.titleAccent}</span>
            </h1>
            <div className="z-hero__cta" ref={heroCta}>
              <button type="button" className="z-btn z-btn--ink z-btn--lg" onClick={openContact}>
                {hero.cta}
              </button>
              <p className="z-note">{hero.note}</p>
            </div>
          </div>
          <div className="z-hero__portrait">
            <span className="z-hero__halo" aria-hidden="true" />
            <img
              src={photos.portrait.src}
              alt={photos.portrait.alt}
              width={photos.portrait.width}
              height={photos.portrait.height}
              loading="eager"
            />
          </div>
        </section>

        {/* REFERENCJE */}
        <section className="z-refs" id="referencje" aria-labelledby="z-refs">
          <div className="z-wrap">
            <h2 id="z-refs" className="z-kicker">
              Referencje
            </h2>
            <ul className="z-refs__list">
              {references.map((r, i) => (
                <li key={r.id} className={`z-ref z-ref--${i}`} data-reveal>
                  <figure>
                    <blockquote>
                      <p>„{r.quote}”</p>
                    </blockquote>
                    <figcaption>
                      <img src={r.logo} alt={r.company} loading="lazy" />
                      <span>
                        <strong>{r.author}</strong>
                        {r.position}
                      </span>
                    </figcaption>
                    <a className="z-link" href={r.letterPdf}>
                      List referencyjny (PDF)
                    </a>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CASE STUDY */}
        {caseStudy && (
          <section className="z-case" id="case-study" aria-labelledby="z-case">
            <div className="z-wrap z-case__inner">
              <p className="z-kicker">Case study</p>
              <h2 id="z-case" className="z-h2 z-h2--center">
                {caseStudy.title}
              </h2>
              <p className="z-meta">{caseStudy.period}</p>
              {growth && (
                <figure className="z-orbs" data-reveal>
                  {growth.items.map((g, gi) => (
                    <div className="z-orbs__pair" key={g.name}>
                      <svg viewBox="0 0 200 110" role="img" aria-label={`${g.name}: z ${g.from} do ${g.to} obserwujących`}>
                        <defs>
                          <radialGradient id={`z-og-${gi}`} cx="35%" cy="30%" r="75%">
                            <stop offset="0%" stopColor="#ffe3d3" />
                            <stop offset="45%" stopColor="#e7a2f5" />
                            <stop offset="100%" stopColor="#7c4dea" />
                          </radialGradient>
                        </defs>
                        <circle className="z-orbs__from" cx="40" cy={104 - radius(g.from)} r={radius(g.from)} />
                        <circle
                          className="z-orbs__to"
                          cx={136}
                          cy={104 - radius(g.to)}
                          r={radius(g.to)}
                          fill={`url(#z-og-${gi})`}
                          style={{ "--d": `${gi * 180}ms` } as CSSProperties}
                        />
                      </svg>
                      <p className="z-orbs__label">
                        <strong>{g.name}</strong>
                        <span>
                          {g.from} <span aria-label="do">→</span> <b>{g.to}</b>
                        </span>
                      </p>
                    </div>
                  ))}
                  <figcaption>Obserwujący, {growth.items[0].period}. Pole kuli odpowiada liczbie obserwujących.</figcaption>
                </figure>
              )}
              <dl className="z-results">
                {caseStudy.results.slice(1).map((r) => (
                  <div key={r.label}>
                    <dt>{r.label}</dt>
                    <dd>{r.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="z-body z-body--center">{caseStudy.lead}</p>
              <a className="z-btn z-btn--glass" href={caseStudyHref}>
                Czytaj case study
              </a>
            </div>
          </section>
        )}

        {/* PROBLEM */}
        <section className="z-section z-wash z-wash--warm" aria-labelledby="z-problem">
          <div className="z-wrap">
            <div className="z-center">
              <p className="z-kicker">{problem.eyebrow}</p>
              <h2 id="z-problem" className="z-h2 z-h2--center">
                {problem.title}
              </h2>
              <p className="z-body z-body--center">{problem.lede}</p>
            </div>
            <ul className="z-drift">
              {problem.items.map((item, i) => (
                <li key={item.title} className={`z-drift__i z-drift__i--${i}`} data-reveal>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* USŁUGI */}
        <section className="z-section z-wash z-wash--cool" id="uslugi" aria-labelledby="z-services">
          <div className="z-wrap z-split">
            <div>
              <p className="z-kicker">{services.eyebrow}</p>
              <h2 id="z-services" className="z-h2">
                {services.title}
              </h2>
              <p className="z-body">{hero.lede}</p>
              <p className="z-body z-muted">{services.lede}</p>
            </div>
            <div>
              <Services />
              <p className="z-aside">{services.closing}</p>
            </div>
          </div>
        </section>

        {/* PROCES */}
        <section className="z-section z-process" id="jak-pracuje" ref={processRef} aria-labelledby="z-process">
          <div className="z-wrap">
            <div className="z-center">
              <p className="z-kicker">{process.eyebrow}</p>
              <h2 id="z-process" className="z-h2 z-h2--center">
                {process.title}
              </h2>
              <p className="z-body z-body--center">{process.lede}</p>
            </div>
            <div className="z-path">
              <svg className="z-path__line" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <linearGradient id="z-pg" x1="0" x2="1">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="50%" stopColor="#e879f9" />
                    <stop offset="100%" stopColor="#fb923c" />
                  </linearGradient>
                </defs>
                <path
                  d="M20 150 C 160 20, 300 20, 380 100 S 600 190, 640 100 S 860 10, 980 60"
                  pathLength="1"
                  fill="none"
                  stroke="url(#z-pg)"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </svg>
              <ol className="z-steps">
                {process.steps.map((s, i) => (
                  <li key={s.title}>
                    <span className="z-steps__n" aria-hidden="true">
                      {i + 1}
                    </span>
                    <h3>{s.title}</h3>
                    <p>{s.description}</p>
                  </li>
                ))}
              </ol>
            </div>
            <p className="z-quote">{process.closing}</p>
          </div>
        </section>

        {/* O MNIE */}
        <section className="z-section z-about z-wash z-wash--rose" id="o-mnie" aria-labelledby="z-about">
          <div className="z-wrap z-about__grid">
            <figure className="z-about__photo" data-reveal>
              <img
                src={photos.about.src}
                alt={photos.about.alt}
                width={photos.about.width}
                height={photos.about.height}
                loading="lazy"
              />
            </figure>
            <div>
              <p className="z-kicker">{about.eyebrow}</p>
              <h2 id="z-about" className="z-h2">
                {about.title}
              </h2>
              <p className="z-body">
                Nazywam się <strong>{brand.person}</strong>
                {firstPara.replace(`Nazywam się ${brand.person}`, "")}
              </p>
              {restParas.map((p) => (
                <p key={p.slice(0, 24)} className="z-body">
                  {p}
                </p>
              ))}
              <p className="z-quote z-quote--left">{about.statement}</p>
              <button type="button" className="z-btn z-btn--ink" onClick={openContact}>
                {about.cta}
              </button>
            </div>
          </div>
          <dl className="z-wrap z-stats">
            {stats.map((s, i) => (
              <div key={s.label} className={`z-stat z-stat--${i}`} data-reveal>
                <dt>
                  {s.label}
                  <span>{s.hint}</span>
                </dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* DLA KOGO + CO ZYSKUJESZ */}
        <section className="z-section" aria-labelledby="z-forwhom">
          <div className="z-wrap">
            <div className="z-center">
              <p className="z-kicker">{forWhom.eyebrow}</p>
              <h2 id="z-forwhom" className="z-h2 z-h2--center">
                {forWhom.title}
              </h2>
            </div>
            <ul className="z-who">
              {forWhom.situations.map((s) => (
                <li key={s.title} data-reveal>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </li>
              ))}
            </ul>
            <div className="z-gain">
              <h3 className="z-h3">{benefits.title}</h3>
              <ul>
                {benefits.items.map((b) => (
                  <li key={b.title}>
                    <strong>{b.title}</strong> {b.description}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* KONTAKT */}
        <section className="z-contact" ref={contactRef} aria-labelledby="z-contact">
          <div className="z-contact__aurora" aria-hidden="true">
            <span className="z-a z-a--1" />
            <span className="z-a z-a--3" />
            <span className="z-a z-a--4" />
          </div>
          <div className="z-wrap z-center">
            <p className="z-contact__pre">{benefits.closing}</p>
            <h2 id="z-contact" className="z-h2 z-h2--center z-h2--big">
              {contact.title}
            </h2>
            <p className="z-body z-body--center">{contact.lede}</p>
            <button type="button" className="z-btn z-btn--ink z-btn--lg" onClick={openContact}>
              {contact.cta}
            </button>
            <p className="z-note">{contact.note}</p>
          </div>
        </section>
      </main>

      <footer className="z-footer" ref={footerRef}>
        <div className="z-wrap z-footer__grid">
          <div>
            <img src={brand.logo} alt="" width={64} height={64} loading="lazy" className="z-footer__logo" />
            <p>
              <strong>{brand.name}</strong>
              <br />
              {brand.person}, {brand.role}
            </p>
            <a href={brand.linkedin}>LinkedIn</a>
          </div>
          <div>
            <h2 className="z-footer__h">{certificates.title}</h2>
            <ul className="z-footer__list">
              {certificates.items.map((c) => (
                <li key={c.label}>
                  <a href={c.href}>{c.label}</a>
                </li>
              ))}
            </ul>
            <ul className="z-badges">
              {certificates.badges.map((b) => (
                <li key={b.alt}>
                  <img src={b.src} alt={b.alt} width={64} height={64} loading="lazy" />
                </li>
              ))}
            </ul>
          </div>
          <div>
            <ul className="z-footer__list">
              {footer.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
            <p className="z-footer__copy">{footer.copyright}</p>
          </div>
        </div>
      </footer>

      <button
        type="button"
        className={`z-dock${dock ? " is-on" : ""}`}
        onClick={openContact}
        aria-hidden={!dock}
        tabIndex={dock ? 0 : -1}
      >
        <span className="z-dock__dot" aria-hidden="true" />
        <span className="z-dock__long">{cta.primaryAlt}</span>
        <span className="z-dock__short">{cta.nav}</span>
      </button>
    </div>
  );
}
