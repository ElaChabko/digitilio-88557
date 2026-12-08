/**
 * b2 „Przejrzystość” – motyw Arctic Frost (theme-factory).
 * Jasna, chłodna i spokojna strona prowadzona przez osobę: Ela w łuku z lodowego błękitu,
 * szeryfowe nagłówki, miękkie „oszronione” tafle zamiast linii i kart.
 */
import { useId, useRef, useState, type KeyboardEvent } from "react";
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
import "./style.css";

const [leadRef, ...otherRefs] = references;

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="b2-nav">
      <div className="b2-wrap b2-nav__row">
        <a href="#top" className="b2-brand" aria-label={`${brand.name} – strona główna`}>
          <img src={brand.logoNav} alt="" width={44} height={44} />
          <span>
            {brand.name}
            <small>{brand.person}</small>
          </span>
        </a>
        <button
          type="button"
          className="b2-nav__toggle"
          aria-expanded={open}
          aria-controls="b2-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Zamknij" : "Menu"}
        </button>
        <nav id="b2-menu" className={`b2-nav__menu${open ? " is-open" : ""}`} aria-label="Główna">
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
          <button type="button" className="b2-btn b2-btn--ghost" onClick={openContact}>
            {cta.nav}
          </button>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="b2-hero" id="top" aria-labelledby="b2-hero-title">
      <div className="b2-wrap b2-hero__grid">
        <div className="b2-hero__copy">
          <h1 id="b2-hero-title">
            <span>{hero.titleLead}</span> <span>{hero.titleAccent}</span>
          </h1>
          <p className="b2-hero__lede">{hero.lede}</p>
          <div className="b2-cta">
            <button type="button" className="b2-btn" onClick={openContact}>
              {hero.cta}
            </button>
            <p className="b2-cta__note">{hero.note}</p>
          </div>
        </div>
        <figure className="b2-figure">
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

function LeadQuote() {
  return (
    <section className="b2-leadquote" aria-label="Referencja">
      <div className="b2-wrap">
        <figure className="b2-leadquote__inner">
          <blockquote>
            <p>„{leadRef.quote}”</p>
          </blockquote>
          <figcaption>
            <img src={leadRef.logo} alt={leadRef.company} width={120} height={78} />
            <span>
              <strong>{leadRef.author}</strong>
              <span>{leadRef.position}</span>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function Problem() {
  return (
    <section className="b2-section" aria-labelledby="b2-problem">
      <div className="b2-wrap">
        <header className="b2-head">
          <p className="b2-eyebrow">{problem.eyebrow}</p>
          <h2 id="b2-problem">{problem.title}</h2>
          <p className="b2-lede">{problem.lede}</p>
        </header>
        <ul className="b2-plain-grid">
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
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();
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
    <section className="b2-section b2-services" id="uslugi" aria-labelledby="b2-services">
      <div className="b2-wrap">
        <header className="b2-head">
          <p className="b2-eyebrow">{services.eyebrow}</p>
          <h2 id="b2-services">{services.title}</h2>
          <p className="b2-lede">{services.lede}</p>
        </header>
        <div className="b2-tabs">
          <div
            className="b2-tabs__list"
            role="tablist"
            aria-label="Zakres współpracy"
            aria-orientation="vertical"
            onKeyDown={onKey}
          >
            {services.items.map((s, i) => (
              <button
                key={s.number}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${uid}-tab-${i}`}
                aria-selected={i === active}
                aria-controls={`${uid}-panel`}
                tabIndex={i === active ? 0 : -1}
                className="b2-tabs__tab"
                onClick={() => setActive(i)}
              >
                <span className="b2-tabs__num" aria-hidden="true">
                  {s.number}
                </span>
                {s.title}
              </button>
            ))}
          </div>
          <div
            className="b2-tabs__panel"
            role="tabpanel"
            id={`${uid}-panel`}
            aria-labelledby={`${uid}-tab-${active}`}
            tabIndex={0}
          >
            <div key={active} className="b2-tabs__content">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
            <p className="b2-tabs__closing">{services.closing}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="b2-section b2-process" id="jak-pracuje" aria-labelledby="b2-process">
      <div className="b2-wrap">
        <header className="b2-head b2-head--split">
          <div>
            <p className="b2-eyebrow">{process.eyebrow}</p>
            <h2 id="b2-process">{process.title}</h2>
          </div>
          <p className="b2-lede">{process.lede}</p>
        </header>
        <ol className="b2-steps">
          {process.steps.map((s) => (
            <li key={s.number}>
              <span className="b2-steps__num" aria-hidden="true">
                {s.number}
              </span>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </li>
          ))}
        </ol>
        <p className="b2-pull">{process.closing}</p>
      </div>
    </section>
  );
}

function About() {
  const [first, ...rest] = about.paragraphs;
  const name = "Ela Chabko";
  const at = first.indexOf(name);
  return (
    <section className="b2-section b2-about" id="o-mnie" aria-labelledby="b2-about">
      <div className="b2-wrap b2-about__grid">
        <figure className="b2-about__photo">
          <img
            src={photos.desk.src}
            alt={photos.desk.alt}
            width={photos.desk.width}
            height={photos.desk.height}
            loading="lazy"
          />
        </figure>
        <div className="b2-about__copy">
          <p className="b2-eyebrow">{about.eyebrow}</p>
          <h2 id="b2-about">{about.title}</h2>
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
          <dl className="b2-stats">
            {stats.map((s) => (
              <div key={s.label}>
                <dd>{s.value}</dd>
                <dt>
                  {s.label}
                  <span>{s.hint}</span>
                </dt>
              </div>
            ))}
          </dl>
          <blockquote className="b2-about__statement">
            <p>{about.statement}</p>
          </blockquote>
          <div className="b2-cta">
            <button type="button" className="b2-btn" onClick={openContact}>
              {about.cta}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Proof() {
  return (
    <section className="b2-section b2-proof" aria-labelledby="b2-proof">
      <div className="b2-wrap">
        <h2 id="b2-proof" className="b2-proof__title">
          Współprace
        </h2>
        {caseStudy && (
          <article className="b2-case">
            <div className="b2-case__head">
              <p className="b2-eyebrow">
                Case study, {caseStudy.period}
              </p>
              <h3>{caseStudy.title}</h3>
              <a className="b2-link" href={caseStudyHref}>
                Czytaj case study
              </a>
            </div>
            <dl className="b2-case__results">
              {caseStudy.results.map((r) => (
                <div key={r.label}>
                  <dd>{r.value}</dd>
                  <dt>{r.label}</dt>
                </div>
              ))}
            </dl>
          </article>
        )}
        <ul className="b2-refs">
          {otherRefs.map((r) => (
            <li key={r.id}>
              <figure>
                <blockquote>
                  <p>„{r.quote}”</p>
                </blockquote>
                <p className="b2-refs__desc">{r.description}</p>
                <figcaption>
                  <span className="b2-refs__logo">
                    <img src={r.logo} alt={r.company} loading="lazy" />
                  </span>
                  <span>
                    <strong>{r.author}</strong>
                    <span>{r.position}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <div className="b2-letters">
          <p className="b2-letters__label">Listy referencyjne</p>
          <ul>
            {references.map((r) => (
              <li key={r.id}>
                <a href={r.letterImage}>
                  <img src={r.letterImage} alt={`List referencyjny ${r.company}`} loading="lazy" />
                  <span>{r.company}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function ForWhom() {
  return (
    <section className="b2-section" aria-labelledby="b2-forwhom">
      <div className="b2-wrap">
        <header className="b2-head">
          <p className="b2-eyebrow">{forWhom.eyebrow}</p>
          <h2 id="b2-forwhom">{forWhom.title}</h2>
          <p className="b2-lede">{forWhom.lede}</p>
        </header>
        <ul className="b2-sits">
          {forWhom.situations.map((s) => (
            <li key={s.title}>
              <p className="b2-sits__label">{s.eyebrow}</p>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </li>
          ))}
        </ul>
        <div className="b2-callout">
          <p className="b2-callout__title">{forWhom.callout.title}</p>
          <p>{forWhom.callout.text}</p>
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section className="b2-section b2-benefits" aria-labelledby="b2-benefits">
      <div className="b2-wrap">
        <header className="b2-head b2-head--split">
          <div>
            <p className="b2-eyebrow">{benefits.eyebrow}</p>
            <h2 id="b2-benefits">{benefits.title}</h2>
          </div>
          <p className="b2-lede">{benefits.lede}</p>
        </header>
        <ul className="b2-benefits__list">
          {benefits.items.map((b) => (
            <li key={b.title}>
              <h3>{b.title}</h3>
              <p>{b.description}</p>
            </li>
          ))}
        </ul>
        <p className="b2-pull">{benefits.closing}</p>
      </div>
    </section>
  );
}

function Articles() {
  return (
    <section className="b2-section b2-articles" aria-labelledby="b2-articles">
      <div className="b2-wrap">
        <div className="b2-articles__head">
          <h2 id="b2-articles">Baza wiedzy</h2>
          <a className="b2-link" href="/baza-wiedzy">
            Wszystkie artykuły
          </a>
        </div>
        <ul className="b2-articles__list">
          {articles.map((a) => (
            <li key={a.slug}>
              <a href={a.href}>
                <img src={a.image} alt="" loading="lazy" />
                <span className="b2-articles__meta">
                  {a.category}, {a.readTime}
                </span>
                <span className="b2-articles__title">{a.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="b2-section b2-contact" aria-labelledby="b2-contact">
      <div className="b2-wrap">
        <div className="b2-contact__panel">
          <img
            className="b2-contact__photo"
            src={photos.about.src}
            alt={photos.about.alt}
            width={photos.about.width}
            height={photos.about.height}
            loading="lazy"
          />
          <div>
            <p className="b2-eyebrow">{contact.eyebrow}</p>
            <h2 id="b2-contact">{contact.title}</h2>
            <p className="b2-lede">{contact.lede}</p>
            <div className="b2-cta">
              <button type="button" className="b2-btn" onClick={openContact}>
                {contact.cta}
              </button>
              <p className="b2-cta__note">{contact.note}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="b2-footer">
      <div className="b2-wrap">
        <div className="b2-footer__grid">
          <div>
            <a href="#top" className="b2-brand" aria-label={`${brand.name} – do góry`}>
              <img src={brand.logoNav} alt="" width={44} height={44} />
              <span>
                {brand.name}
                <small>{brand.person}</small>
              </span>
            </a>
            <p className="b2-footer__role">{brand.role}</p>
            <a className="b2-link" href={brand.linkedin}>
              LinkedIn
            </a>
          </div>
          <div>
            <h2 className="b2-footer__title">{certificates.title}</h2>
            <p className="b2-footer__lede">{certificates.lede}</p>
            <ul className="b2-certs">
              {certificates.items.map((c) => (
                <li key={c.label}>
                  <a href={c.href}>{c.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <ul className="b2-badges">
            {certificates.badges.map((b) => (
              <li key={b.alt}>
                <img src={b.src} alt={b.alt} width={120} height={120} loading="lazy" />
              </li>
            ))}
          </ul>
        </div>
        <div className="b2-footer__base">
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

export default function Przejrzystosc() {
  return (
    <div className="b2">
      <a className="b2-skip" href="#b2-main">
        Przejdź do treści
      </a>
      <Nav />
      <main id="b2-main">
        <Hero />
        <LeadQuote />
        <Problem />
        <Services />
        <Process />
        <About />
        <Proof />
        <ForWhom />
        <Benefits />
        <Articles />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
