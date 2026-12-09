/**
 * f1 „Wydanie: ametyst” – rozwinięcie r1:f2.
 * Katalog ui-ux-pro-max: styl Editorial Grid / Magazine (#66),
 * paleta Testimonial & Social Proof (#191: fiolet zaufania + złoto cytatu) przesunięta w śliwkę i ametyst,
 * para fontów Magazine Style (#35): Libre Bodoni + Public Sans.
 * Jedna mocna rzecz: okładka – winieta „Digitilio”, na którą wchodzi wycięta z tła Ela,
 * a nagłówek nachodzi na portret.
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
const toNum = (v: string) => Number(v.replace(/\s/g, ""));
const maxGrowth = Math.max(...(growth?.items.map((g) => toNum(g.to)) ?? [1]));

/** Elementy z data-reveal dostają klasę is-in, gdy wejdą w widok (raz). */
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

/** Pływający przycisk: widoczny, gdy przycisk z okładki zniknął, a kontakt i stopka są jeszcze daleko. */
function useDock(start: React.RefObject<HTMLElement>, ends: React.RefObject<HTMLElement>[]) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const state = new Map<Element, boolean>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const top = e.boundingClientRect.top;
        // start blokuje, póki jest w widoku albo jeszcze pod nim; końce – gdy są w widoku albo już minięte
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

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="w-header">
      <div className="w-wrap w-header__bar">
        <a className="w-brand" href="#top" aria-label={`${brand.name} – strona główna`}>
          <img src={brand.logoNav} alt="" width={40} height={40} />
          <span>{brand.name}</span>
        </a>
        <nav className="w-nav" aria-label="Główna">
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
        <button type="button" className="w-btn w-btn--ink w-header__cta" onClick={openContact}>
          {cta.nav}
        </button>
        <button
          type="button"
          className="w-menu"
          aria-expanded={open}
          aria-controls="w-mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X aria-hidden size={22} /> : <Menu aria-hidden size={22} />}
          <span className="w-sr">Menu</span>
        </button>
      </div>
      <nav id="w-mobile-nav" className="w-mobile-nav" aria-label="Główna (telefon)" hidden={!open}>
        <ul className="w-wrap">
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

export default function AmethystIssue() {
  useReveal();
  const heroCta = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const [ends] = useState(() => [contactRef, footerRef]);
  const dock = useDock(heroCta, ends);

  const [lead, ...otherRefs] = references;
  const [firstPara, ...restParas] = about.paragraphs;
  const fb = caseStudy?.results[0];

  return (
    <div className="w" id="top">
      <a className="w-skip" href="#main">
        Przejdź do treści
      </a>

      <div className="w-cover">
        <Header />
        <main id="main">
          {/* OKŁADKA */}
          <section className="w-hero" aria-labelledby="w-title">
            <div className="w-wrap w-hero__folio" aria-hidden="true">
              <span>{brand.role}</span>
              <span>{brand.person}</span>
            </div>
            <p className="w-mast" aria-hidden="true">
              {brand.name}
            </p>
            <figure className="w-hero__portrait">
              <img
                src={photos.portrait.src}
                alt={photos.portrait.alt}
                width={photos.portrait.width}
                height={photos.portrait.height}
                loading="eager"
              />
            </figure>
            <nav className="w-coverlines" aria-label="W tym wydaniu">
              {fb && (
                <a href="#case-study">
                  <strong>{fb.value}</strong>
                  <span>{fb.label}</span>
                </a>
              )}
              <a href="#referencje">
                <em>Referencje</em>
                <span>{references.map((r) => r.company).join(", ")}</span>
              </a>
            </nav>
            <div className="w-wrap w-hero__text">
              <h1 id="w-title" className="w-hero__title">
                <span>{hero.titleLead}</span> <span>{hero.titleAccent}</span>
              </h1>
              <div className="w-hero__cta" ref={heroCta}>
                <button type="button" className="w-btn w-btn--gold w-btn--lg" onClick={openContact}>
                  {hero.cta}
                </button>
                <p className="w-note">{hero.note}</p>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* REFERENCJE – tuż pod okładką */}
      <section className="w-refs" id="referencje" aria-labelledby="w-refs-title">
        <div className="w-wrap">
          <div className="w-rubric" data-reveal>
            <h2 id="w-refs-title">Referencje</h2>
          </div>
          <div className="w-refs__lead">
            <figure className="w-quote w-quote--lead">
              <blockquote>
                <p>{lead.quote}</p>
              </blockquote>
              <figcaption>
                <img src={lead.logo} alt={lead.company} loading="lazy" />
                <span>
                  <strong>{lead.author}</strong>
                  {lead.position}
                </span>
              </figcaption>
            </figure>
            <a className="w-letter" href={lead.letterPdf}>
              <img src={lead.letterImage} alt={`List referencyjny ${lead.company}`} loading="lazy" />
              <span>List referencyjny {lead.company} (PDF)</span>
            </a>
          </div>
          <div className="w-refs__pair">
            {otherRefs.map((r) => (
              <figure key={r.id} className="w-quote" data-reveal>
                <blockquote>
                  <p>{r.quote}</p>
                </blockquote>
                <figcaption>
                  <img src={r.logo} alt={r.company} loading="lazy" />
                  <span>
                    <strong>{r.author}</strong>
                    {r.position}
                  </span>
                </figcaption>
                <a className="w-link" href={r.letterPdf}>
                  List referencyjny (PDF)
                </a>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CASE STUDY – temat numeru */}
      {caseStudy && (
        <section className="w-feature" id="case-study" aria-labelledby="w-case">
          <div className="w-wrap w-feature__grid">
            <header className="w-feature__head">
              <p className="w-kicker w-kicker--gold">Case study</p>
              <h2 id="w-case" className="w-feature__title">
                {caseStudy.title}
              </h2>
              <p className="w-feature__meta">
                {caseStudy.period}, {caseStudy.industry}
              </p>
              <p className="w-feature__lead">{caseStudy.lead}</p>
              <a className="w-btn w-btn--gold" href={caseStudyHref}>
                Czytaj case study
              </a>
            </header>
            <div className="w-feature__data">
              {fb && (
                <p className="w-bigfig" data-reveal>
                  <span className="w-bigfig__n">{fb.value}</span>
                  <span className="w-bigfig__l">{fb.label}</span>
                </p>
              )}
              {growth && (
                <figure className="w-bars" data-reveal>
                  <figcaption>Obserwujący, {growth.items[0].period}</figcaption>
                  {growth.items.map((g) => (
                    <div className="w-bars__row" key={g.name}>
                      <span className="w-bars__name">{g.name}</span>
                      <span className="w-bars__track" aria-hidden="true">
                        <span className="w-bars__to" style={{ width: `${(toNum(g.to) / maxGrowth) * 100}%` }} />
                        <span className="w-bars__from" style={{ width: `${(toNum(g.from) / maxGrowth) * 100}%` }} />
                      </span>
                      <span className="w-bars__val">
                        {g.from} <span aria-label="do">→</span> {g.to}
                      </span>
                    </div>
                  ))}
                </figure>
              )}
              <dl className="w-results">
                {caseStudy.results.slice(1).map((r) => (
                  <div key={r.label}>
                    <dt>{r.label}</dt>
                    <dd>{r.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      )}

      {/* PROBLEM – list od redakcji */}
      <section className="w-section" aria-labelledby="w-problem">
        <div className="w-wrap w-split">
          <header data-reveal>
            <p className="w-kicker">{problem.eyebrow}</p>
            <h2 id="w-problem" className="w-h2">
              {problem.title}
            </h2>
          </header>
          <div>
            <p className="w-dropcap">{problem.lede}</p>
            <ul className="w-notes">
              {problem.items.map((item) => (
                <li key={item.title} data-reveal>
                  <h3 className="w-h3">{item.title}</h3>
                  <p>{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* USŁUGI – spis treści na lila polu */}
      <section className="w-section w-plane" id="uslugi" aria-labelledby="w-services">
        <div className="w-wrap">
          <header className="w-head" data-reveal>
            <p className="w-kicker">{services.eyebrow}</p>
            <h2 id="w-services" className="w-h2">
              {services.title}
            </h2>
            <p className="w-standfirst">{hero.lede}</p>
          </header>
          <ul className="w-contents">
            {services.items.map((item) => (
              <li key={item.title} data-reveal>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ul>
          <p className="w-aside">
            {services.lede} {services.closing}
          </p>
        </div>
      </section>

      {/* PROCES */}
      <section className="w-section" id="jak-pracuje" aria-labelledby="w-process">
        <div className="w-wrap">
          <header className="w-head" data-reveal>
            <p className="w-kicker">{process.eyebrow}</p>
            <h2 id="w-process" className="w-h2">
              {process.title}
            </h2>
            <p className="w-lede">{process.lede}</p>
          </header>
          <ol className="w-steps">
            {process.steps.map((step, i) => (
              <li key={step.title} data-reveal>
                <span className="w-steps__n" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="w-h3">{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
          <p className="w-pull" data-reveal>
            {process.closing}
          </p>
        </div>
      </section>

      {/* LICZBY */}
      <section className="w-stats" aria-label="Ela Chabko w liczbach">
        <dl className="w-wrap w-stats__list">
          {stats.map((s) => (
            <div key={s.label} data-reveal>
              <dt>
                {s.label}
                <span>{s.hint}</span>
              </dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* O MNIE – profil */}
      <section className="w-section w-about" id="o-mnie" aria-labelledby="w-about">
        <div className="w-wrap w-about__grid">
          <div className="w-about__side">
            <figure className="w-about__photo" data-reveal>
              <img
                src={photos.desk.src}
                alt={photos.desk.alt}
                width={photos.desk.width}
                height={photos.desk.height}
                loading="lazy"
              />
            </figure>
          </div>
          <div className="w-about__text">
            <p className="w-kicker">{about.eyebrow}</p>
            <h2 id="w-about" className="w-h2">
              {about.title}
            </h2>
            <p className="w-dropcap">
              Nazywam się <strong>{brand.person}</strong>
              {firstPara.replace(`Nazywam się ${brand.person}`, "")}
            </p>
            {restParas.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <p className="w-pull w-pull--left" data-reveal>
              {about.statement}
            </p>
            <button type="button" className="w-btn w-btn--ink" onClick={openContact}>
              {about.cta}
            </button>
          </div>
        </div>
      </section>

      {/* DLA KOGO + CO ZYSKUJESZ */}
      <section className="w-section w-forwhom" aria-labelledby="w-forwhom">
        <div className="w-wrap">
          <header className="w-head" data-reveal>
            <p className="w-kicker">{forWhom.eyebrow}</p>
            <h2 id="w-forwhom" className="w-h2">
              {forWhom.title}
            </h2>
            <p className="w-lede">{forWhom.lede}</p>
          </header>
          <ul className="w-situations">
            {forWhom.situations.map((s) => (
              <li key={s.title} data-reveal>
                <h3 className="w-h3">{s.title}</h3>
                <p>{s.description}</p>
              </li>
            ))}
          </ul>
          <div className="w-benefits" data-reveal>
            <h3 className="w-benefits__title">{benefits.title}</h3>
            <dl>
              {benefits.items.map((b) => (
                <div key={b.title}>
                  <dt>{b.title}</dt>
                  <dd>{b.description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* KONTAKT – tylna okładka */}
      <section className="w-contact" ref={contactRef} aria-labelledby="w-contact">
        <div className="w-wrap w-contact__inner">
          <p className="w-contact__pre">{benefits.closing}</p>
          <h2 id="w-contact" className="w-contact__title">
            {contact.title}
          </h2>
          <p className="w-contact__lede">{contact.lede}</p>
          <button type="button" className="w-btn w-btn--gold w-btn--lg" onClick={openContact}>
            {contact.cta}
          </button>
          <p className="w-note">{contact.note}</p>
        </div>
      </section>

      <footer className="w-footer" ref={footerRef}>
        <div className="w-wrap w-footer__grid">
          <div className="w-footer__brand">
            <img src={brand.logo} alt="" width={72} height={72} loading="lazy" />
            <p>
              <strong>{brand.name}</strong>
              <br />
              {brand.person}, {brand.role}
            </p>
            <a className="w-link" href={brand.linkedin}>
              LinkedIn
            </a>
          </div>
          <div>
            <h2 className="w-footer__h">{certificates.title}</h2>
            <ul className="w-footer__certs">
              {certificates.items.map((c) => (
                <li key={c.label}>
                  <a href={c.href}>{c.label}</a>
                </li>
              ))}
            </ul>
            <ul className="w-badges">
              {certificates.badges.map((b) => (
                <li key={b.alt}>
                  <img src={b.src} alt={b.alt} width={80} height={80} loading="lazy" />
                </li>
              ))}
            </ul>
          </div>
          <div className="w-footer__legal">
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

      <button
        type="button"
        className={`w-dock${dock ? " is-on" : ""}`}
        onClick={openContact}
        aria-hidden={!dock}
        tabIndex={dock ? 0 : -1}
      >
        <span className="w-dock__long">{cta.primaryAlt}</span>
        <span className="w-dock__short">{cta.nav}</span>
      </button>
    </div>
  );
}
