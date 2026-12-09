/**
 * f2 „Rozkładówki” – rozwinięcie r1:f2 w stronę koloru.
 * Katalog ui-ux-pro-max: styl Editorial Grid / Magazine (#66) + wzorzec Storytelling-Driven (#27),
 * paleta Subscription Box Service (#26: fiolet + pomarańcz) przesunięta w ultrafiolet, morelę i orchideę,
 * para fontów News Editorial (#14): Newsreader + Roboto.
 * Jedna mocna rzecz: cytaty z referencji i zdania z kitu jako wielkie typograficzne momenty,
 * każda sekcja na własnym polu koloru, jak rozkładówka z grzbietem pośrodku.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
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

/** Rozkładówki „otwierają się” od grzbietu, gdy wejdą w widok. */
function useUnfold() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-unfold]");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-open"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-open");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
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

/** Wielki cytat: słowa wchodzą po kolei, gdy rozkładówka się otworzy. */
function Pull({ text, cite, className = "" }: { text: string; cite?: ReactNode; className?: string }) {
  const words = text.split(" ");
  return (
    <figure className={`r-pull ${className}`}>
      <blockquote>
        <p>
          <span className="r-pull__mark" aria-hidden="true">
            „
          </span>
          {words.map((w, i) => (
            <span key={i} className="r-pull__w" style={{ transitionDelay: `${Math.min(i * 45, 1400)}ms` }}>
              {w}
              {i < words.length - 1 ? " " : ""}
            </span>
          ))}
          <span aria-hidden="true">”</span>
        </p>
      </blockquote>
      {cite && <figcaption>{cite}</figcaption>}
    </figure>
  );
}

/** Zdanie z kitu (nie cytat Klienta): prosty krój, bez cudzysłowu i podpisu. */
function Statement({ text, className = "" }: { text: string; className?: string }) {
  const words = text.split(" ");
  return (
    <p className={`r-statement ${className}`}>
      {words.map((w, i) => (
        <span key={i} className="r-pull__w" style={{ transitionDelay: `${Math.min(i * 45, 1400)}ms` }}>
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="r-header">
      <div className="r-header__bar">
        <a className="r-brand" href="#top" aria-label={`${brand.name} – strona główna`}>
          <img src={brand.logoNav} alt="" width={40} height={40} />
          <span>{brand.name}</span>
        </a>
        <nav className="r-nav" aria-label="Główna">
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
        <button type="button" className="r-btn r-btn--ghost r-header__cta" onClick={openContact}>
          {cta.nav}
        </button>
        <button
          type="button"
          className="r-menu"
          aria-expanded={open}
          aria-controls="r-mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X aria-hidden size={22} /> : <Menu aria-hidden size={22} />}
          <span className="r-sr">Menu</span>
        </button>
      </div>
      <nav id="r-mobile-nav" className="r-mobile-nav" aria-label="Główna (telefon)" hidden={!open}>
        <ul>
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

export default function Spreads() {
  useUnfold();
  const heroCta = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const [ends] = useState(() => [contactRef, footerRef]);
  const dock = useDock(heroCta, ends);
  const [lettersOpen, setLettersOpen] = useState(false);

  const [lead, ...otherRefs] = references;
  const [firstPara, ...restParas] = about.paragraphs;

  return (
    <div className="r" id="top">
      <a className="r-skip" href="#main">
        Przejdź do treści
      </a>

      <div className="pl-uv">
        <Header />
      </div>
      <main id="main">
        {/* 1. OKŁADKOWA ROZKŁADÓWKA */}
        <section className="r-spread r-hero" aria-labelledby="r-title">
          <div className="r-page pl-uv r-hero__left">
            <div className="r-hero__copy">
              <h1 id="r-title" className="r-hero__title">
                <span>{hero.titleLead}</span> <span>{hero.titleAccent}</span>
              </h1>
              <div className="r-hero__cta" ref={heroCta}>
                <button type="button" className="r-btn r-btn--accent r-btn--lg" onClick={openContact}>
                  {hero.cta}
                </button>
                <p className="r-note">{hero.note}</p>
              </div>
            </div>
          </div>
          <div className="r-page pl-apricot r-hero__right">
            <span className="r-hero__glyph" aria-hidden="true">
              „
            </span>
            <img
              className="r-hero__portrait"
              src={photos.portrait.src}
              alt={photos.portrait.alt}
              width={photos.portrait.width}
              height={photos.portrait.height}
              loading="eager"
            />
            <p className="r-hero__caption">
              <strong>{brand.person}</strong>
              <span>{brand.role}</span>
            </p>
          </div>
        </section>

        {/* 2. REFERENCJE – zaraz pod okładką */}
        <section className="r-spread" id="referencje" aria-labelledby="r-refs" data-unfold>
          <div className="r-page pl-lav r-refs__lead">
            <h2 id="r-refs" className="r-folio">
              Referencje
            </h2>
            <Pull
              text={lead.quote}
              className="r-pull--xl"
              cite={
                <>
                  <img src={lead.logo} alt={lead.company} loading="lazy" />
                  <span>
                    <strong>{lead.author}</strong>
                    {lead.position}
                  </span>
                </>
              }
            />
          </div>
          <div className="r-page pl-paper r-refs__more">
            {otherRefs.map((r) => (
              <figure key={r.id} className="r-ref">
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
              </figure>
            ))}
            <div className="r-letters">
              <button
                type="button"
                className="r-btn r-btn--line"
                aria-expanded={lettersOpen}
                aria-controls="r-letters"
                onClick={() => setLettersOpen((v) => !v)}
              >
                {lettersOpen ? "Zwiń listy referencyjne" : "Zobacz listy referencyjne"}
              </button>
              <ul id="r-letters" className="r-letters__list" hidden={!lettersOpen}>
                {references.map((r) => (
                  <li key={r.id}>
                    <a href={r.letterPdf}>
                      <img src={r.letterImage} alt={`List referencyjny ${r.company}`} loading="lazy" />
                      <span>{r.company} (PDF)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 3. CASE STUDY */}
        {caseStudy && (
          <section className="r-spread" id="case-study" aria-labelledby="r-case" data-unfold>
            <div className="r-page pl-orchid r-case__text">
              <p className="r-folio">Case study</p>
              <h2 id="r-case" className="r-h2">
                {caseStudy.title}
              </h2>
              <p className="r-meta">{caseStudy.period}</p>
              <p className="r-body">{caseStudy.lead}</p>
              <a className="r-btn r-btn--accent" href={caseStudyHref}>
                Czytaj case study
              </a>
            </div>
            <div className="r-page pl-plum r-case__data">
              {growth && (
                <ul className="r-growth">
                  {growth.items.map((g) => (
                    <li key={g.name}>
                      <span className="r-growth__name">{g.name}, obserwujący</span>
                      <span className="r-growth__nums">
                        <span className="r-growth__from">{g.from}</span>
                        <span aria-label="do"> → </span>
                        <span className="r-growth__to">{g.to}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              <dl className="r-results">
                {caseStudy.results.slice(1).map((r) => (
                  <div key={r.label}>
                    <dt>{r.label}</dt>
                    <dd>{r.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        )}

        {/* 4. PROBLEM */}
        <section className="r-spread" aria-labelledby="r-problem" data-unfold>
          <div className="r-page pl-peach r-problem__head">
            <p className="r-folio">{problem.eyebrow}</p>
            <h2 id="r-problem" className="r-h2 r-h2--big">
              {problem.title}
            </h2>
          </div>
          <div className="r-page pl-paper">
            <p className="r-body r-body--lead">{problem.lede}</p>
            <ul className="r-items">
              {problem.items.map((item) => (
                <li key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 5. ZDANIE – lede z okładki jako wielki cytat */}
        <section className="r-spread r-spread--single pl-lilac" aria-label="Jak pomagam" data-unfold>
          <div className="r-page">
            <Statement text={hero.lede} className="r-statement--wide" />
          </div>
        </section>

        {/* 6. USŁUGI */}
        <section className="r-spread" id="uslugi" aria-labelledby="r-services" data-unfold>
          <div className="r-page pl-plum r-services__head">
            <h2 id="r-services" className="r-h2 r-h2--big">
              {services.title}
            </h2>
            <p className="r-body">{services.lede}</p>
          </div>
          <div className="r-page pl-uv-soft">
            <ul className="r-services">
              {services.items.map((item) => (
                <li key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </li>
              ))}
            </ul>
            <p className="r-aside">{services.closing}</p>
          </div>
        </section>

        {/* 7. PROCES */}
        <section className="r-spread r-spread--single pl-lav" id="jak-pracuje" aria-labelledby="r-process" data-unfold>
          <div className="r-page">
            <header className="r-process__head">
                <h2 id="r-process" className="r-h2 r-h2--big">
                {process.title}
              </h2>
              <p className="r-body">{process.lede}</p>
            </header>
            <ol className="r-steps">
              {process.steps.map((s, i) => (
                <li key={s.title}>
                  <span className="r-steps__n" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 8. ZDANIE */}
        <section className="r-spread r-spread--single pl-apricot" aria-label="Strategia w praktyce" data-unfold>
          <div className="r-page">
            <Statement text={process.closing} className="r-statement--wide" />
          </div>
        </section>

        {/* 9. O MNIE */}
        <section className="r-spread" id="o-mnie" aria-labelledby="r-about" data-unfold>
          <div className="r-page pl-uv r-about__photo">
            <img
              src={photos.about.src}
              alt={photos.about.alt}
              width={photos.about.width}
              height={photos.about.height}
              loading="lazy"
            />
          </div>
          <div className="r-page pl-paper r-about__text">
            <h2 id="r-about" className="r-h2">
              {about.title}
            </h2>
            <p className="r-body r-dropcap">
              Nazywam się <strong>{brand.person}</strong>
              {firstPara.replace(`Nazywam się ${brand.person}`, "")}
            </p>
            {restParas.map((p) => (
              <p key={p.slice(0, 24)} className="r-body">
                {p}
              </p>
            ))}
            <button type="button" className="r-btn r-btn--ink" onClick={openContact}>
              {about.cta}
            </button>
          </div>
        </section>

        {/* 10. LICZBY */}
        <section className="r-spread r-spread--single pl-orchid" aria-label="Ela Chabko w liczbach" data-unfold>
          <div className="r-page">
            <dl className="r-stats">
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
            <Statement text={about.statement} />
          </div>
        </section>

        {/* 11. DLA KOGO + CO ZYSKUJESZ */}
        <section className="r-spread" aria-labelledby="r-forwhom" data-unfold>
          <div className="r-page pl-paper">
            <h2 id="r-forwhom" className="r-h2">
              {forWhom.title}
            </h2>
            <ul className="r-items r-items--one">
              {forWhom.situations.map((s) => (
                <li key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="r-page pl-peach">
            <h2 className="r-h2">{benefits.title}</h2>
            <dl className="r-benefits">
              {benefits.items.map((b) => (
                <div key={b.title}>
                  <dt>{b.title}</dt>
                  <dd>{b.description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* 12. KONTAKT */}
        <section className="r-spread" ref={contactRef} aria-labelledby="r-contact" data-unfold>
          <div className="r-page pl-lilac r-contact__quote">
            <Statement text={benefits.closing} />
          </div>
          <div className="r-page pl-uv r-contact">
            <h2 id="r-contact" className="r-h2 r-h2--big">
              {contact.title}
            </h2>
            <p className="r-body">{contact.lede}</p>
            <button type="button" className="r-btn r-btn--accent r-btn--lg" onClick={openContact}>
              {contact.cta}
            </button>
            <p className="r-note">{contact.note}</p>
          </div>
        </section>
      </main>

      <footer className="r-footer pl-plum" ref={footerRef}>
        <div className="r-footer__grid">
          <div>
            <img src={brand.logo} alt="" width={64} height={64} loading="lazy" className="r-footer__logo" />
            <p>
              <strong>{brand.name}</strong>
              <br />
              {brand.person}, {brand.role}
            </p>
            <a href={brand.linkedin}>LinkedIn</a>
          </div>
          <div>
            <h2 className="r-footer__h">{certificates.title}</h2>
            <ul className="r-footer__list">
              {certificates.items.map((c) => (
                <li key={c.label}>
                  <a href={c.href}>{c.label}</a>
                </li>
              ))}
            </ul>
            <ul className="r-badges">
              {certificates.badges.map((b) => (
                <li key={b.alt}>
                  <img src={b.src} alt={b.alt} width={64} height={64} loading="lazy" />
                </li>
              ))}
            </ul>
          </div>
          <div>
            <ul className="r-footer__list">
              {footer.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
            <p className="r-footer__copy">{footer.copyright}</p>
          </div>
        </div>
      </footer>

      <button
        type="button"
        className={`r-dock${dock ? " is-on" : ""}`}
        onClick={openContact}
        aria-hidden={!dock}
        tabIndex={dock ? 0 : -1}
      >
        {cta.nav}
      </button>
    </div>
  );
}
