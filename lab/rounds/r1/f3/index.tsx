/**
 * f3 „Tablica” – Bento Box Grid (katalog ui-ux-pro-max).
 * Paleta: Mood Tracker (#138) – fiolet + bursztyn „wniosku” na granatowej nocy (ciemny motyw domyślny
 * w ciemnym systemie, jasny w jasnym).
 * Typografia: Fashion Forward (#18) – Syne (nagłówki) + Manrope (tekst).
 * Gęsto, dowody od razu w pierwszej tablicy, elementy interaktywne (zakładki usług, rozwijane case study)
 * i przycisk rozmowy, który zostaje z czytelnikiem podczas przewijania.
 */
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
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
const maxTo = Math.max(...(growth?.items.map((g) => Number(g.to)) ?? [1]));

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="f3-header">
      <div className="f3-wrap f3-header__bar">
        <a className="f3-brand" href="#top" aria-label={`${brand.name} – strona główna`}>
          <img src={brand.logoNav} alt="" width={40} height={40} />
          <span>{brand.name}</span>
        </a>
        <nav className="f3-nav" aria-label="Główna">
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
        <button type="button" className="f3-btn f3-btn--violet f3-btn--sm" onClick={openContact}>
          {cta.nav}
        </button>
        <button
          type="button"
          className="f3-menu"
          aria-expanded={open}
          aria-controls="f3-mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X aria-hidden size={22} /> : <Menu aria-hidden size={22} />}
          <span className="f3-sr">Menu</span>
        </button>
      </div>
      <nav id="f3-mobile-nav" className="f3-mobile-nav" aria-label="Główna (telefon)" hidden={!open}>
        <ul className="f3-wrap">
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

/* Zakładki usług (wzorzec ARIA tabs, strzałki zmieniają zakładkę) */
function ServiceTabs() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const n = services.items.length;
    let next = active;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (active + 1) % n;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (active - 1 + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    else return;
    e.preventDefault();
    e.stopPropagation();
    setActive(next);
    tabs.current[next]?.focus();
  };
  const item = services.items[active];
  return (
    <div className="f3-tabs">
      <div className="f3-tabs__list" role="tablist" aria-label="Usługi" aria-orientation="vertical" onKeyDown={onKey}>
        {services.items.map((s, i) => (
          <button
            key={s.title}
            ref={(el) => (tabs.current[i] = el)}
            type="button"
            role="tab"
            id={`f3-tab-${i}`}
            aria-selected={i === active}
            aria-controls="f3-tabpanel"
            tabIndex={i === active ? 0 : -1}
            className="f3-tab"
            onClick={() => setActive(i)}
          >
            {s.title}
          </button>
        ))}
      </div>
      <div
        className="f3-tile f3-tabs__panel"
        role="tabpanel"
        id="f3-tabpanel"
        aria-labelledby={`f3-tab-${active}`}
        tabIndex={0}
      >
        <div key={active} className="f3-tabs__content">
          <h3 className="f3-h3 f3-h3--lg">{item.title}</h3>
          <p>{item.description}</p>
        </div>
        <div className="f3-tabs__foot">
          <p>{services.closing}</p>
          <button type="button" className="f3-btn f3-btn--violet" onClick={openContact}>
            {cta.primaryAlt}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function BentoBoard() {
  const heroCta = useRef<HTMLButtonElement>(null);
  const contactRef = useRef<HTMLElement>(null);
  const [showDock, setShowDock] = useState(false);

  useEffect(() => {
    const seen = { hero: true, contact: false };
    const update = () => setShowDock(!seen.hero && !seen.contact);
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === heroCta.current) seen.hero = e.isIntersecting;
        if (e.target === contactRef.current) seen.contact = e.isIntersecting || e.boundingClientRect.top < 0;
      }
      update();
    });
    if (heroCta.current) io.observe(heroCta.current);
    if (contactRef.current) io.observe(contactRef.current);
    return () => io.disconnect();
  }, []);

  const [ideo, idg, vaya] = references;

  return (
    <div className="f3" id="top">
      <a className="f3-skip" href="#main">
        Przejdź do treści
      </a>
      <Header />

      <main id="main" className="f3-wrap">
        {/* TABLICA STARTOWA */}
        <section className="f3-bento f3-bento--hero" aria-labelledby="f3-title">
          <div className="f3-tile f3-tile--violet f3-hero">
            <h1 id="f3-title" className="f3-hero__title">
              <span>{hero.titleLead}</span> <span>{hero.titleAccent}</span>
            </h1>
            <p className="f3-hero__lede">{hero.lede}</p>
            <div className="f3-hero__cta">
              <button ref={heroCta} type="button" className="f3-btn f3-btn--amber f3-btn--lg" onClick={openContact}>
                {hero.cta}
              </button>
              <p className="f3-hero__note">{hero.note}</p>
            </div>
          </div>

          <figure className="f3-tile f3-tile--amber f3-portrait">
            <img
              src={photos.portrait.src}
              alt={photos.portrait.alt}
              width={photos.portrait.width}
              height={photos.portrait.height}
            />
            <figcaption>
              <strong>{brand.person}</strong>
              <span>{brand.role}</span>
            </figcaption>
          </figure>

          {caseStudy && growth && (
            <div className="f3-tile f3-casecard">
              <p className="f3-chip">Case study</p>
              <p className="f3-casecard__lead">{caseStudy.industry}</p>
              <ul className="f3-growth">
                {growth.items.map((g) => (
                  <li key={g.name}>
                    <span className="f3-growth__name">{g.name}</span>
                    <span className="f3-growth__nums">
                      {g.from} <span aria-label="do">→</span> <strong>{g.to}</strong>
                    </span>
                    <span className="f3-growth__track" aria-hidden>
                      <span className="f3-growth__from" style={{ width: `${(Number(g.from) / maxTo) * 100}%` }} />
                      <span className="f3-growth__to" style={{ width: `${(Number(g.to) / maxTo) * 100}%` }} />
                    </span>
                    {g.name === "Facebook" && (
                      <span className="f3-growth__note">{caseStudy.results[0].description}</span>
                    )}
                  </li>
                ))}
              </ul>
              <a className="f3-link" href="#case">
                Więcej o tym case study <ChevronDown aria-hidden size={18} />
              </a>
            </div>
          )}

          <figure className="f3-tile f3-quote f3-quote--wide">
            <img className="f3-quote__logo" src={ideo.logo} alt={ideo.company} loading="lazy" />
            <blockquote>
              <p>{ideo.quote}</p>
            </blockquote>
            <figcaption>
              <strong>{ideo.author}</strong>
              <span>{ideo.position}</span>
            </figcaption>
          </figure>

          {[idg, vaya].map((r) => (
            <figure key={r.id} className="f3-tile f3-quote">
              <img className="f3-quote__logo" src={r.logo} alt={r.company} loading="lazy" />
              <blockquote>
                <p>{r.quote}</p>
              </blockquote>
              <figcaption>
                <strong>{r.author}</strong>
                <span>{r.position}</span>
              </figcaption>
            </figure>
          ))}

          <div className="f3-tile f3-letters">
            <h2 className="f3-h3">Referencje</h2>
            <ul>
              {references.map((r) => (
                <li key={r.id}>
                  <a href={r.letterPdf}>
                    <img src={r.letterImage} alt="" loading="lazy" />
                    <span>{r.company}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* PROBLEM */}
        <section className="f3-block" aria-labelledby="f3-problem">
          <div className="f3-tile f3-tile--big f3-split">
            <header className="f3-split__head">
              <p className="f3-kicker">{problem.eyebrow}</p>
              <h2 id="f3-problem" className="f3-h2">
                {problem.title}
              </h2>
              <p className="f3-muted f3-lede">{problem.lede}</p>
            </header>
            <ul className="f3-list f3-list--2">
              {problem.items.map((item) => (
                <li key={item.title}>
                  <h3 className="f3-h3">{item.title}</h3>
                  <p className="f3-muted">{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* USŁUGI */}
        <section className="f3-block" id="uslugi" aria-labelledby="f3-services">
          <header className="f3-head f3-head--top">
            <p className="f3-kicker">{services.eyebrow}</p>
            <h2 id="f3-services" className="f3-h2">
              {services.title}
            </h2>
            <p className="f3-muted">{services.lede}</p>
          </header>
          <ServiceTabs />
        </section>

        {/* PROCES */}
        <section className="f3-block" id="jak-pracuje" aria-labelledby="f3-process">
          <div className="f3-tile f3-tile--big f3-process">
            <header className="f3-process__head">
              <p className="f3-kicker">{process.eyebrow}</p>
              <h2 id="f3-process" className="f3-h2">
                {process.title}
              </h2>
              <p className="f3-muted f3-lede">{process.lede}</p>
            </header>
            <ol className="f3-list f3-list--4 f3-steps">
              {process.steps.map((step, i) => (
                <li key={step.title}>
                  <span className="f3-step__n" aria-hidden>
                    {i + 1}
                  </span>
                  <h3 className="f3-h3">{step.title}</h3>
                  <p className="f3-muted">{step.description}</p>
                </li>
              ))}
            </ol>
            <p className="f3-process__closing">{process.closing}</p>
          </div>
        </section>

        {/* CASE STUDY – rozwijane */}
        {caseStudy && (
          <section className="f3-block" id="case" aria-labelledby="f3-case">
            <div className="f3-tile f3-tile--deep f3-case">
              <p className="f3-chip f3-chip--onDeep">Case study, {caseStudy.period}</p>
              <h2 id="f3-case" className="f3-h2 f3-h2--case">
                {caseStudy.title}
              </h2>
              <dl className="f3-results">
                {caseStudy.results.map((r) => (
                  <div key={r.label}>
                    <dt>{r.label}</dt>
                    <dd>{r.value}</dd>
                  </div>
                ))}
              </dl>
              <details className="f3-details">
                <summary>
                  Jak do tego doszliśmy <ChevronDown aria-hidden size={20} />
                </summary>
                <div className="f3-details__body">
                  <p>{caseStudy.lead}</p>
                  <ul>
                    {caseStudy.results.map((r) =>
                      r.description ? (
                        <li key={r.label}>
                          <strong>{r.value}</strong> {r.description}
                        </li>
                      ) : null,
                    )}
                  </ul>
                  <p className="f3-details__scope">
                    <strong>Zakres:</strong> {caseStudy.scope}
                  </p>
                  <a className="f3-link f3-link--onDeep" href={caseStudyHref}>
                    Czytaj całe case study <ArrowUpRight aria-hidden size={18} />
                  </a>
                </div>
              </details>
            </div>
          </section>
        )}

        {/* O MNIE */}
        <section className="f3-bento f3-block" id="o-mnie" aria-labelledby="f3-about">
          <figure className="f3-tile f3-about__photo">
            <img
              src={photos.about.src}
              alt={photos.about.alt}
              width={photos.about.width}
              height={photos.about.height}
              loading="lazy"
            />
          </figure>
          <div className="f3-tile f3-tile--big f3-about__text">
            <p className="f3-kicker">{about.eyebrow}</p>
            <h2 id="f3-about" className="f3-h2">
              {about.title}
            </h2>
            {about.paragraphs.map((p, i) =>
              i === 0 ? (
                <p key={i}>
                  Nazywam się <strong>{brand.person}</strong>
                  {p.replace(`Nazywam się ${brand.person}`, "")}
                </p>
              ) : (
                <p key={i} className="f3-muted">
                  {p}
                </p>
              ),
            )}
            <dl className="f3-stats">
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
          </div>
          <div className="f3-tile f3-tile--violet f3-statement">
            <p>{about.statement}</p>
            <button type="button" className="f3-btn f3-btn--amber" onClick={openContact}>
              {about.cta}
            </button>
          </div>
        </section>

        {/* DLA KOGO + CO ZYSKUJESZ */}
        <section className="f3-bento f3-block" aria-labelledby="f3-forwhom">
          <div className="f3-tile f3-tile--big f3-forwhom">
            <header className="f3-split__head">
              <p className="f3-kicker">{forWhom.eyebrow}</p>
              <h2 id="f3-forwhom" className="f3-h2">
                {forWhom.title}
              </h2>
              <p className="f3-muted f3-lede">{forWhom.lede}</p>
            </header>
            <ul className="f3-list f3-list--2">
              {forWhom.situations.map((s) => (
                <li key={s.title}>
                  <p className="f3-list__tag">{s.eyebrow}</p>
                  <h3 className="f3-h3">{s.title}</h3>
                  <p className="f3-muted">{s.description}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="f3-tile f3-tile--amber f3-callout">
            <h3 className="f3-h3 f3-h3--lg">{forWhom.callout.title}</h3>
            <p>{forWhom.callout.text}</p>
          </div>
          <div className="f3-tile f3-benefits">
            <h3 className="f3-h3 f3-h3--lg">{benefits.title}</h3>
            <dl>
              {benefits.items.map((b) => (
                <div key={b.title}>
                  <dt>{b.title}</dt>
                  <dd className="f3-muted">{b.description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* KONTAKT */}
        <section ref={contactRef} className="f3-bento f3-block f3-contact" aria-labelledby="f3-contact">
          <div className="f3-tile f3-tile--violet f3-contact__main">
            <p className="f3-kicker f3-kicker--onViolet">{contact.eyebrow}</p>
            <h2 id="f3-contact" className="f3-h2 f3-h2--contact">
              {contact.title}
            </h2>
            <p>{contact.lede}</p>
            <div className="f3-hero__cta">
              <button type="button" className="f3-btn f3-btn--amber f3-btn--lg" onClick={openContact}>
                {contact.cta}
              </button>
              <p className="f3-hero__note">{contact.note}</p>
            </div>
          </div>
          <figure className="f3-tile f3-contact__photo">
            <img
              src={photos.desk.src}
              alt={photos.desk.alt}
              width={photos.desk.width}
              height={photos.desk.height}
              loading="lazy"
            />
          </figure>
        </section>
      </main>

      <footer className="f3-footer">
        <div className="f3-wrap f3-footer__grid">
          <div className="f3-footer__brand">
            <img src={brand.logo} alt="" width={64} height={64} loading="lazy" />
            <p>
              <strong>{brand.name}</strong>
              <br />
              {brand.person}, {brand.role}
            </p>
            <a className="f3-link" href={brand.linkedin}>
              LinkedIn <ArrowUpRight aria-hidden size={16} />
            </a>
          </div>
          <div className="f3-footer__certs">
            <h2 className="f3-h3">{certificates.title}</h2>
            <ul className="f3-certs">
              {certificates.items.map((c) => (
                <li key={c.label}>
                  <a href={c.href}>{c.label}</a>
                </li>
              ))}
            </ul>
            <ul className="f3-badges">
              {certificates.badges.map((b) => (
                <li key={b.alt}>
                  <img src={b.src} alt={b.alt} width={160} height={160} loading="lazy" />
                </li>
              ))}
            </ul>
          </div>
          <div className="f3-footer__legal">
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

      {/* Przycisk rozmowy, który zostaje przy przewijaniu */}
      <div className={`f3-dock${showDock ? " is-on" : ""}`} aria-hidden={!showDock}>
        <button type="button" className="f3-btn f3-btn--amber" onClick={openContact} tabIndex={showDock ? 0 : -1}>
          {cta.primaryAlt}
          <span className="f3-dock__note">{cta.noteShort}</span>
        </button>
      </div>
    </div>
  );
}
