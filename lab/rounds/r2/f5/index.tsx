/**
 * f5 „Kinetyka” – nowy kierunek z katalogu ui-ux-pro-max.
 * Styl: Kinetic Typography (#48). Paleta: Music Creation & Beat Maker (#129: fiolet + zieleń
 * „waveform”) przeniesiona na jasne tło jako ultrafiolet i limonka. Fonty: Minimalist Portfolio (#44):
 * Archivo (osie szerokości i grubości) + Space Grotesk.
 * Jedna mocna rzecz: nagłówek, który przy przewijaniu dosłownie robi to, co mówi –
 * „przypadkowe działania” chudną i bledną, „dobre decyzje” rosną.
 */
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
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

/** Linie nagłówka z tekstu kitu (bez zmiany treści): każde słowo osobno, dwa pierwsze słowa drugiego zdania razem. */
const leadLines = hero.titleLead.split(" ");
const accentWords = hero.titleAccent.split(" ");
const accentLines = [accentWords.slice(0, 2).join(" "), ...accentWords.slice(2)];

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Postęp przewijania elementu jako zmienna CSS --s (0–1).
 * mode "out": 0 gdy element u góry ekranu, 1 gdy prawie wyjechał.
 * mode "in": rośnie, gdy element wjeżdża w ekran; nie cofa się (rysuje się raz).
 */
function useScrollVar(ref: React.RefObject<HTMLElement>, mode: "out" | "in") {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced()) {
      el.style.setProperty("--s", mode === "in" ? "1" : "0");
      return;
    }
    let raf = 0;
    let best = 0;
    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      let s: number;
      if (mode === "out") {
        s = Math.min(1, Math.max(0, -r.top / (r.height * 0.7)));
      } else {
        s = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.75)));
        best = Math.max(best, s);
        s = best;
      }
      el.style.setProperty("--s", s.toFixed(3));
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
  }, [ref, mode]);
}

/** Licznik: odlicza do wartości, gdy wejdzie w widok. Czytniki dostają od razu pełną liczbę. */
function Count({ value }: { value: string }) {
  const target = Number(value.replace(/\s/g, ""));
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced() || !Number.isFinite(target)) return;
    setShown("0");
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t: number) => {
          const k = Math.min(1, (t - t0) / 1400);
          const eased = 1 - Math.pow(1 - k, 3);
          setShown(String(Math.round(target * eased)));
          if (k < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target]);
  return (
    <span ref={ref} className="t-count">
      <span aria-hidden="true">{shown}</span>
      <span className="t-sr">{value}</span>
    </span>
  );
}

function Header({ showCta }: { showCta: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="t-header">
      <div className="t-wrap t-header__bar">
        <a className="t-brand" href="#top" aria-label={`${brand.name} – strona główna`}>
          <img src={brand.logoNav} alt="" width={36} height={36} />
          <span>{brand.name}</span>
        </a>
        <nav className="t-nav" aria-label="Główna">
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
        <button
          type="button"
          className={`t-btn t-btn--lime t-header__cta${showCta ? "" : " is-hidden"}`}
          onClick={openContact}
          tabIndex={showCta ? 0 : -1}
          aria-hidden={!showCta}
        >
          {cta.nav}
        </button>
        <button
          type="button"
          className="t-menu"
          aria-expanded={open}
          aria-controls="t-mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X aria-hidden size={22} /> : <Menu aria-hidden size={22} />}
          <span className="t-sr">Menu</span>
        </button>
      </div>
      <nav id="t-mobile-nav" className="t-mobile-nav" aria-label="Główna (telefon)" hidden={!open}>
        <ul className="t-wrap">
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
    <ul className="t-svc">
      {services.items.map((item, i) => {
        const isOpen = open === i;
        return (
          <li key={item.title} className={isOpen ? "is-open" : undefined}>
            <h3>
              <button
                type="button"
                id={`t-svc-b${i}`}
                aria-expanded={isOpen}
                aria-controls={`t-svc-p${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                {item.title}
              </button>
            </h3>
            <div id={`t-svc-p${i}`} role="region" aria-labelledby={`t-svc-b${i}`} className="t-svc__body">
              <p>{item.description}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default function Kinetic() {
  const heroRef = useRef<HTMLElement>(null);
  const problemRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  useScrollVar(heroRef, "out");
  useScrollVar(problemRef, "in");
  useScrollVar(statsRef, "in");

  // przycisk w przyklejonym nagłówku znika przy kontakcie i stopce
  const [nearEnd, setNearEnd] = useState(false);
  useEffect(() => {
    const seen = new Map<Element, boolean>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) seen.set(e.target, e.isIntersecting || e.boundingClientRect.top < 0);
      let any = false;
      seen.forEach((v) => (any ||= v));
      setNearEnd(any);
    });
    [contactRef, footerRef].forEach((r) => r.current && io.observe(r.current));
    return () => io.disconnect();
  }, []);

  const [firstPara, ...restParas] = about.paragraphs;
  const companies = references.map((r) => r.company);

  return (
    <div className="t" id="top">
      <a className="t-skip" href="#main">
        Przejdź do treści
      </a>
      <Header showCta={!nearEnd} />

      <main id="main">
        {/* OKŁADKA: tekst robi to, co mówi */}
        <section className="t-hero" ref={heroRef} aria-labelledby="t-title">
          <div className="t-wrap">
            <h1 id="t-title" className="t-hero__title">
              <span className="t-less">
                {leadLines.map((l, i) => (
                  <span key={l} className="t-line" style={{ animationDelay: `${i * 90}ms` }}>
                    {l}{" "}
                  </span>
                ))}
              </span>{" "}
              <span className="t-more">
                {accentLines.map((l, i) => (
                  <span key={l} className="t-line" style={{ animationDelay: `${300 + i * 90}ms` }}>
                    {l}{" "}
                  </span>
                ))}
              </span>
            </h1>
            <div className="t-hero__cta">
              <button type="button" className="t-btn t-btn--ink t-btn--lg" onClick={openContact}>
                {hero.cta}
              </button>
              <p className="t-note">{hero.note}</p>
            </div>
          </div>
        </section>

        {/* REFERENCJE */}
        <section className="t-refs" id="referencje" aria-labelledby="t-refs">
          <div className="t-marquee" aria-hidden="true">
            <div className="t-marquee__track">
              {[0, 1, 2, 3].map((k) => (
                <span key={k}>
                  {companies.map((c) => (
                    <span key={c} className="t-marquee__item">
                      {c}
                    </span>
                  ))}
                </span>
              ))}
            </div>
          </div>
          <div className="t-wrap">
            <h2 id="t-refs" className="t-label">
              Referencje
            </h2>
            <ul className="t-refs__list">
              {references.map((r, i) => (
                <li key={r.id} className={i === 0 ? "t-ref t-ref--lead" : "t-ref"}>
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
                    <a className="t-link" href={r.letterPdf}>
                      List referencyjny (PDF)
                    </a>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CASE STUDY – limonka */}
        {caseStudy && (
          <section className="t-case" id="case-study" aria-labelledby="t-case">
            <div className="t-wrap">
              <p className="t-label">Case study, {caseStudy.period}</p>
              {growth && (
                <ul className="t-growth">
                  {growth.items.map((g) => (
                    <li key={g.name}>
                      <span className="t-growth__name">{g.name}, obserwujący</span>
                      <span className="t-growth__row">
                        <span className="t-growth__from">{g.from}</span>
                        <span className="t-growth__arrow" aria-label="do">
                          →
                        </span>
                        <span className="t-growth__to">
                          <Count value={g.to} />
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              <div className="t-case__foot">
                <h2 id="t-case" className="t-h2">
                  {caseStudy.title}
                </h2>
                <div>
                  <dl className="t-results">
                    {caseStudy.results.slice(1).map((r) => (
                      <div key={r.label}>
                        <dt>{r.label}</dt>
                        <dd>{r.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <a className="t-btn t-btn--ink" href={caseStudyHref}>
                    Czytaj case study
                  </a>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* PROBLEM: rozjechane hasła układają się w linię */}
        <section className="t-problem" ref={problemRef} aria-labelledby="t-problem">
          <div className="t-wrap">
            <p className="t-label">{problem.eyebrow}</p>
            <h2 id="t-problem" className="t-h2 t-h2--xl">
              {problem.title}
            </h2>
            <p className="t-body t-body--lead">{problem.lede}</p>
            <ul className="t-scatter">
              {problem.items.map((item, i) => (
                <li key={item.title} className={`t-scatter__i t-scatter__i--${i}`}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* USŁUGI: tytuły rozciągają się po wybraniu */}
        <section className="t-services" id="uslugi" aria-labelledby="t-services">
          <div className="t-wrap">
            <p className="t-label">{services.eyebrow}</p>
            <h2 id="t-services" className="t-h2">
              {services.title}
            </h2>
            <p className="t-body">{hero.lede}</p>
            <Services />
            <p className="t-body t-muted">
              {services.lede} {services.closing}
            </p>
          </div>
        </section>

        {/* PROCES */}
        <section className="t-process" id="jak-pracuje" aria-labelledby="t-process">
          <div className="t-wrap">
            <p className="t-label">{process.eyebrow}</p>
            <h2 id="t-process" className="t-h2">
              {process.title}
            </h2>
            <p className="t-body">{process.lede}</p>
            <ol className="t-steps">
              {process.steps.map((s, i) => (
                <li key={s.title}>
                  <span className="t-steps__n" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <p className="t-band">{process.closing}</p>
        </section>

        {/* LICZBY */}
        <section className="t-stats" ref={statsRef} aria-label="Ela Chabko w liczbach">
          <dl className="t-wrap t-stats__list">
            {stats.map((s) => (
              <div key={s.label}>
                <dt>
                  {s.label}
                  <span>{s.hint}</span>
                </dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* O MNIE */}
        <section className="t-about" id="o-mnie" aria-labelledby="t-about">
          <div className="t-wrap t-about__grid">
            <figure className="t-about__photo">
              <img
                src={photos.portrait.src}
                alt={photos.portrait.alt}
                width={photos.portrait.width}
                height={photos.portrait.height}
                loading="lazy"
              />
            </figure>
            <div>
              <p className="t-label">{about.eyebrow}</p>
              <h2 id="t-about" className="t-h2">
                {about.title}
              </h2>
              <p className="t-body">
                Nazywam się <strong>{brand.person}</strong>
                {firstPara.replace(`Nazywam się ${brand.person}`, "")}
              </p>
              {restParas.map((p) => (
                <p key={p.slice(0, 24)} className="t-body">
                  {p}
                </p>
              ))}
              <p className="t-statement">{about.statement}</p>
              <button type="button" className="t-btn t-btn--ink" onClick={openContact}>
                {about.cta}
              </button>
            </div>
          </div>
        </section>

        {/* DLA KOGO + CO ZYSKUJESZ */}
        <section className="t-who" aria-labelledby="t-who">
          <div className="t-wrap">
            <p className="t-label">{forWhom.eyebrow}</p>
            <h2 id="t-who" className="t-h2">
              {forWhom.title}
            </h2>
            <ul className="t-who__list">
              {forWhom.situations.map((s) => (
                <li key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </li>
              ))}
            </ul>
            <div className="t-gain">
              <h3>{benefits.title}</h3>
              <ul>
                {benefits.items.map((b) => (
                  <li key={b.title}>
                    <strong>{b.title}</strong>
                    <span>{b.description}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* KONTAKT */}
        <section className="t-contact" ref={contactRef} aria-labelledby="t-contact">
          <div className="t-wrap">
            <p className="t-contact__pre">{benefits.closing}</p>
            <h2 id="t-contact" className="t-contact__title">
              {contact.title}
            </h2>
            <p className="t-body">{contact.lede}</p>
            <button type="button" className="t-btn t-btn--lime t-btn--lg" onClick={openContact}>
              {contact.cta}
            </button>
            <p className="t-note">{contact.note}</p>
          </div>
        </section>
      </main>

      <footer className="t-footer" ref={footerRef}>
        <div className="t-wrap t-footer__grid">
          <div>
            <img src={brand.logo} alt="" width={64} height={64} loading="lazy" className="t-footer__logo" />
            <p>
              <strong>{brand.name}</strong>
              <br />
              {brand.person}, {brand.role}
            </p>
            <a href={brand.linkedin}>LinkedIn</a>
          </div>
          <div>
            <h2 className="t-footer__h">{certificates.title}</h2>
            <ul className="t-footer__list">
              {certificates.items.map((c) => (
                <li key={c.label}>
                  <a href={c.href}>{c.label}</a>
                </li>
              ))}
            </ul>
            <ul className="t-badges">
              {certificates.badges.map((b) => (
                <li key={b.alt}>
                  <img src={b.src} alt={b.alt} width={64} height={64} loading="lazy" />
                </li>
              ))}
            </ul>
          </div>
          <div>
            <ul className="t-footer__list">
              {footer.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
            <p className="t-footer__copy">{footer.copyright}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
