/**
 * f3 „Wycinanka” – hybryda r1:f2 (magazyn) × r1:c1 (plakat z ciętego papieru).
 * Katalog ui-ux-pro-max: Editorial Grid / Magazine (#66) × Flat Design (#12),
 * paleta AI Photo & Avatar Generator (#131: fiolet + róż) zaostrzona do fioletu i plakatowej róży,
 * para fontów Retro Vintage (#10): Abril Fatface + Merriweather.
 * Jedna mocna rzecz: plakat na okładce – splątana wstęga działań przechodzi przez nożyczki
 * i wychodzi jako trzy proste paski.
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
import { CutPoster, PaperBars, StepArt } from "./art";
import "./style.css";

type Growth = Extract<CaseStudySection, { type: "growth" }>;
const growth = caseStudy?.sections.find((s): s is Growth => s.type === "growth");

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
      { rootMargin: "0px 0px -10% 0px" },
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

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="k-header">
      <div className="k-wrap k-header__bar">
        <a className="k-brand" href="#top" aria-label={`${brand.name} – strona główna`}>
          <img src={brand.logoNav} alt="" width={40} height={40} />
          <span>{brand.name}</span>
        </a>
        <nav className="k-nav" aria-label="Główna">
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
        <button type="button" className="k-btn k-btn--cream k-header__cta" onClick={openContact}>
          {cta.nav}
        </button>
        <button
          type="button"
          className="k-menu"
          aria-expanded={open}
          aria-controls="k-mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X aria-hidden size={22} /> : <Menu aria-hidden size={22} />}
          <span className="k-sr">Menu</span>
        </button>
      </div>
      <nav id="k-mobile-nav" className="k-mobile-nav" aria-label="Główna (telefon)" hidden={!open}>
        <ul className="k-wrap">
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

export default function Cutout() {
  useReveal();
  const heroCta = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const [ends] = useState(() => [contactRef, footerRef]);
  const dock = useDock(heroCta, ends);

  const [lead, ...otherRefs] = references;
  const [firstPara, ...restParas] = about.paragraphs;

  return (
    <div className="k" id="top">
      <a className="k-skip" href="#main">
        Przejdź do treści
      </a>

      <div className="k-plane k-plane--violet">
        <Header />
        <main id="main">
          {/* OKŁADKA-PLAKAT */}
          <section className="k-wrap k-hero" aria-labelledby="k-title">
            <div className="k-hero__text">
              <p className="k-hero__folio" aria-hidden="true">
                <span>{brand.name}</span>
                <span>{brand.person}</span>
              </p>
              <h1 id="k-title" className="k-hero__title">
                <span>{hero.titleLead}</span> <span>{hero.titleAccent}</span>
              </h1>
              <div className="k-hero__cta" ref={heroCta}>
                <button type="button" className="k-btn k-btn--rose k-btn--lg" onClick={openContact}>
                  {hero.cta}
                </button>
                <p className="k-note">{hero.note}</p>
              </div>
            </div>
            <div className="k-hero__art">
              <CutPoster />
            </div>
          </section>
        </main>
      </div>

      {/* REFERENCJE */}
      <section className="k-plane k-plane--paper k-refs" id="referencje" aria-labelledby="k-refs">
        <div className="k-wrap">
          <h2 id="k-refs" className="k-label">
            Referencje
          </h2>
          <figure className="k-lead" data-reveal>
            <span className="k-lead__mark" aria-hidden="true" />
            <blockquote>
              <p>„{lead.quote}”</p>
            </blockquote>
            <figcaption>
              <img src={lead.logo} alt={lead.company} loading="lazy" />
              <span>
                <strong>{lead.author}</strong>
                {lead.position}
              </span>
              <a href={lead.letterPdf}>List referencyjny (PDF)</a>
            </figcaption>
          </figure>
          <div className="k-refs__pair">
            {otherRefs.map((r, i) => (
              <figure key={r.id} className={`k-ref k-ref--${i}`} data-reveal>
                <blockquote>
                  <p>„{r.quote}”</p>
                </blockquote>
                <figcaption>
                  <img src={r.logo} alt={r.company} loading="lazy" />
                  <span>
                    <strong>{r.author}</strong>
                    {r.position}
                  </span>
                  <a href={r.letterPdf}>List referencyjny (PDF)</a>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CASE STUDY */}
      {caseStudy && (
        <section className="k-plane k-plane--lav k-case" id="case-study" aria-labelledby="k-case">
          <div className="k-wrap k-case__grid">
            <div>
              <p className="k-label">Case study</p>
              <h2 id="k-case" className="k-h2">
                {caseStudy.title}
              </h2>
              <p className="k-meta">{caseStudy.period}</p>
              <p className="k-body">{caseStudy.lead}</p>
              <a className="k-btn k-btn--violet" href={caseStudyHref}>
                Czytaj case study
              </a>
            </div>
            <div className="k-case__art" data-reveal>
              {growth && (
                <figure>
                  <PaperBars items={growth.items} />
                  <figcaption>Obserwujący, {growth.items[0].period}</figcaption>
                </figure>
              )}
              <dl className="k-results">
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

      {/* PROBLEM – róża */}
      <section className="k-plane k-plane--rose k-problem" aria-labelledby="k-problem">
        <div className="k-wrap">
          <p className="k-label">{problem.eyebrow}</p>
          <h2 id="k-problem" className="k-h2 k-h2--poster">
            {problem.title}
          </h2>
          <div className="k-problem__grid">
            <p className="k-body k-body--lead">{problem.lede}</p>
            <ul className="k-scraps">
              {problem.items.map((item, i) => (
                <li key={item.title} className={`k-scrap k-scrap--${i}`} data-reveal>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* USŁUGI */}
      <section className="k-plane k-plane--paper" id="uslugi" aria-labelledby="k-services">
        <div className="k-wrap k-section">
          <header className="k-head">
            <p className="k-label">{services.eyebrow}</p>
            <h2 id="k-services" className="k-h2">
              {services.title}
            </h2>
            <p className="k-body">{hero.lede}</p>
          </header>
          <ul className="k-columns">
            {services.items.map((item) => (
              <li key={item.title} data-reveal>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ul>
          <p className="k-aside">
            {services.lede} {services.closing}
          </p>
        </div>
      </section>

      {/* PROCES */}
      <section className="k-plane k-plane--lav" id="jak-pracuje" aria-labelledby="k-process">
        <div className="k-wrap k-section">
          <header className="k-head">
            <p className="k-label">{process.eyebrow}</p>
            <h2 id="k-process" className="k-h2">
              {process.title}
            </h2>
            <p className="k-body">{process.lede}</p>
          </header>
          <ol className="k-steps">
            {process.steps.map((s, i) => (
              <li key={s.title} data-reveal>
                <StepArt i={i} />
                <span className="k-steps__n" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </li>
            ))}
          </ol>
          <p className="k-pull">{process.closing}</p>
        </div>
      </section>

      {/* O MNIE */}
      <section className="k-plane k-plane--violet" id="o-mnie" aria-labelledby="k-about">
        <div className="k-wrap k-section k-about">
          <div className="k-about__media">
            <figure className="k-about__photo" data-reveal>
              <img
                src={photos.about.src}
                alt={photos.about.alt}
                width={photos.about.width}
                height={photos.about.height}
                loading="lazy"
              />
            </figure>
            <dl className="k-stats">
              {stats.map((s, i) => (
                <div key={s.label} className={`k-stat k-stat--${i}`} data-reveal>
                  <dt>
                    {s.label}
                    <span>{s.hint}</span>
                  </dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="k-about__text">
            <p className="k-label">{about.eyebrow}</p>
            <h2 id="k-about" className="k-h2">
              {about.title}
            </h2>
            <p className="k-body k-dropcap">
              Nazywam się <strong>{brand.person}</strong>
              {firstPara.replace(`Nazywam się ${brand.person}`, "")}
            </p>
            {restParas.map((p) => (
              <p key={p.slice(0, 24)} className="k-body">
                {p}
              </p>
            ))}
            <p className="k-pull k-pull--left">{about.statement}</p>
            <button type="button" className="k-btn k-btn--rose" onClick={openContact}>
              {about.cta}
            </button>
          </div>
        </div>
      </section>

      {/* DLA KOGO + CO ZYSKUJESZ */}
      <section className="k-plane k-plane--paper" aria-labelledby="k-forwhom">
        <div className="k-wrap k-section">
          <header className="k-head">
            <p className="k-label">{forWhom.eyebrow}</p>
            <h2 id="k-forwhom" className="k-h2">
              {forWhom.title}
            </h2>
            <p className="k-body">{forWhom.lede}</p>
          </header>
          <ul className="k-columns">
            {forWhom.situations.map((s) => (
              <li key={s.title} data-reveal>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </li>
            ))}
          </ul>
          <div className="k-benefits">
            <h3 className="k-h3">{benefits.title}</h3>
            <ul>
              {benefits.items.map((b) => (
                <li key={b.title} data-reveal>
                  <strong>{b.title}</strong>
                  <span>{b.description}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* KONTAKT */}
      <section className="k-plane k-plane--rose k-contact" ref={contactRef} aria-labelledby="k-contact">
        <div className="k-wrap k-section">
          <div className="k-bubble" data-reveal>
            <h2 id="k-contact" className="k-h2">
              {contact.title}
            </h2>
            <p className="k-body">{contact.lede}</p>
            <button type="button" className="k-btn k-btn--violet k-btn--lg" onClick={openContact}>
              {contact.cta}
            </button>
            <p className="k-note">{contact.note}</p>
          </div>
          <p className="k-contact__after">{benefits.closing}</p>
        </div>
      </section>

      <footer className="k-plane k-plane--ink k-footer" ref={footerRef}>
        <div className="k-wrap k-footer__grid">
          <div>
            <img src={brand.logo} alt="" width={64} height={64} loading="lazy" className="k-footer__logo" />
            <p>
              <strong>{brand.name}</strong>
              <br />
              {brand.person}, {brand.role}
            </p>
            <a href={brand.linkedin}>LinkedIn</a>
          </div>
          <div>
            <h2 className="k-footer__h">{certificates.title}</h2>
            <ul className="k-footer__list">
              {certificates.items.map((c) => (
                <li key={c.label}>
                  <a href={c.href}>{c.label}</a>
                </li>
              ))}
            </ul>
            <ul className="k-badges">
              {certificates.badges.map((b) => (
                <li key={b.alt}>
                  <img src={b.src} alt={b.alt} width={64} height={64} loading="lazy" />
                </li>
              ))}
            </ul>
          </div>
          <div>
            <ul className="k-footer__list">
              {footer.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
            <p className="k-footer__copy">{footer.copyright}</p>
          </div>
        </div>
      </footer>

      <button
        type="button"
        className={`k-sticker${dock ? " is-on" : ""}`}
        onClick={openContact}
        aria-hidden={!dock}
        tabIndex={dock ? 0 : -1}
      >
        {cta.nav}
      </button>
    </div>
  );
}
