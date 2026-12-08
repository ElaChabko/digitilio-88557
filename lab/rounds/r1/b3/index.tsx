/**
 * b3 „Kropka” – paleta Midnight Galaxy (theme-factory) rozłożona na płaskie, pełne płaszczyzny.
 * Plakatowa strona: szeroka, rozciągnięta typografia, a kropki ze znaku Digitilio
 * są strukturą – portret w kole, kroki procesu jako kropki na linii, liczby w kołach.
 */
import { useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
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

/** Pierścień kropek jak w znaku Digitilio – rozmiary rytmicznie zmienne, czysto dekoracyjne. */
const ring = Array.from({ length: 22 }, (_, i) => {
  const a = (i / 22) * Math.PI * 2 - Math.PI / 2;
  const wave = [1, 0.45, 0.7, 0.3, 0.85, 0.55, 0.35][i % 7];
  const r = 47 + (i % 3) * 1.8;
  return {
    x: 50 + Math.cos(a) * r,
    y: 50 + Math.sin(a) * r,
    s: 1.2 + wave * 3,
    i,
  };
});

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="b3-nav">
      <div className="b3-nav__bar">
        <a href="#top" className="b3-brand" aria-label={`${brand.name} – strona główna`}>
          <img src={brand.logoNav} alt="" width={40} height={40} />
          <span>{brand.name}</span>
        </a>
        <button
          type="button"
          className="b3-nav__toggle"
          aria-expanded={open}
          aria-controls="b3-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Zamknij" : "Menu"}
        </button>
        <nav id="b3-menu" className={`b3-nav__menu${open ? " is-open" : ""}`} aria-label="Główna">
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
          <button type="button" className="b3-btn b3-btn--small" onClick={openContact}>
            {cta.nav}
          </button>
        </nav>
      </div>
    </header>
  );
}

function Hero({ heroRef }: { heroRef: RefObject<HTMLElement> }) {
  return (
    <section ref={heroRef} className="b3-hero b3-plane b3-plane--silver" id="top" aria-labelledby="b3-hero-title">
      <div className="b3-wrap">
        <h1 id="b3-hero-title" className="b3-hero__title">
          <span className="b3-hero__lead">{hero.titleLead}</span>
          <span className="b3-hero__accent">{hero.titleAccent}</span>
        </h1>
        <div className="b3-hero__row">
          <div className="b3-hero__copy">
            <p className="b3-hero__lede">{hero.lede}</p>
            <div className="b3-cta">
              <button type="button" className="b3-btn" onClick={openContact}>
                {hero.cta}
              </button>
              <p className="b3-cta__note">{hero.note}</p>
            </div>
          </div>
          <figure className="b3-orbit">
            <svg className="b3-orbit__ring" viewBox="0 0 100 100" aria-hidden="true">
              {ring.map((d) => (
                <circle
                  key={d.i}
                  cx={d.x}
                  cy={d.y}
                  r={d.s}
                  style={{ "--d": d.i } as CSSProperties}
                />
              ))}
            </svg>
            <div className="b3-orbit__disc">
              <img
                src={photos.portrait.src}
                alt={photos.portrait.alt}
                width={photos.portrait.width}
                height={photos.portrait.height}
              />
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}

function Problem() {
  return (
    <section className="b3-section b3-plane b3-plane--deep" aria-labelledby="b3-problem">
      <div className="b3-wrap">
        <p className="b3-eyebrow">{problem.eyebrow}</p>
        <h2 id="b3-problem" className="b3-h2">
          {problem.title}
        </h2>
        <div className="b3-problem__body">
          <p className="b3-lede">{problem.lede}</p>
          <ul className="b3-dots">
            {problem.items.map((item) => (
              <li key={item.number}>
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

function Services() {
  return (
    <section className="b3-section b3-plane b3-plane--blue" id="uslugi" aria-labelledby="b3-services">
      <div className="b3-wrap">
        <div className="b3-headrow">
          <div>
            <p className="b3-eyebrow">{services.eyebrow}</p>
            <h2 id="b3-services" className="b3-h2">
              {services.title}
            </h2>
          </div>
          <p className="b3-lede">{services.lede}</p>
        </div>
        <ul className="b3-pills">
          {services.items.map((s) => (
            <li key={s.number}>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </li>
          ))}
        </ul>
        <p className="b3-closing">{services.closing}</p>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="b3-section b3-plane b3-plane--silver" id="jak-pracuje" aria-labelledby="b3-process">
      <div className="b3-wrap">
        <div className="b3-headrow">
          <div>
            <p className="b3-eyebrow">{process.eyebrow}</p>
            <h2 id="b3-process" className="b3-h2">
              {process.title}
            </h2>
          </div>
          <p className="b3-lede">{process.lede}</p>
        </div>
        <ol className="b3-track">
          {process.steps.map((s) => (
            <li key={s.number}>
              <span className="b3-track__dot" aria-hidden="true">
                {s.number}
              </span>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </li>
          ))}
        </ol>
        <p className="b3-statement">{process.closing}</p>
      </div>
    </section>
  );
}

function CaseStudy() {
  if (!caseStudy) return null;
  const [hero1, ...rest] = caseStudy.results;
  const growth = caseStudy.sections.find(
    (s): s is Extract<typeof s, { type: "growth" }> => s.type === "growth",
  );
  const fb = growth?.items[0];
  const [fromWhen, toWhen] = (fb?.period ?? "").split("→").map((t) => t.trim());
  const toNum = (v: string) => Number(v.replace(/\s/g, ""));
  return (
    <section className="b3-section b3-plane b3-plane--deep" aria-labelledby="b3-case">
      <div className="b3-wrap">
        <p className="b3-eyebrow">Case study, {caseStudy.period}</p>
        <h2 id="b3-case" className="b3-case__title">
          {caseStudy.title}
        </h2>
        <div className="b3-case__grid">
          <div className="b3-case__big">
            {fb ? (
              <figure
                className="b3-case__dots"
                role="img"
                aria-label={`${fb.name}: ${fb.from} → ${fb.to} (${fb.period})`}
                style={{ "--ratio": Math.sqrt(toNum(fb.from) / toNum(fb.to)) } as CSSProperties}
              >
                <div className="b3-case__col">
                  <span className="b3-case__dot b3-case__dot--from">{fb.from}</span>
                  <span className="b3-case__when">{fromWhen}</span>
                </div>
                <div className="b3-case__col">
                  <span className="b3-case__dot b3-case__dot--to">{fb.to}</span>
                  <span className="b3-case__when">{toWhen}</span>
                </div>
              </figure>
            ) : (
              <p className="b3-case__value">{hero1.value}</p>
            )}
            <p className="b3-case__label">{hero1.label}</p>
            {hero1.description && <p className="b3-case__desc">{hero1.description}</p>}
          </div>
          <dl className="b3-case__rest">
            {rest.map((r) => (
              <div key={r.label}>
                <dd>{r.value}</dd>
                <dt>{r.label}</dt>
              </div>
            ))}
          </dl>
        </div>
        <a className="b3-link" href={caseStudyHref}>
          Czytaj case study
        </a>
      </div>
    </section>
  );
}

function References() {
  return (
    <section className="b3-section b3-plane b3-plane--silver" aria-labelledby="b3-refs">
      <div className="b3-wrap">
        <h2 id="b3-refs" className="b3-h2 b3-h2--small">
          Referencje
        </h2>
        <ul className="b3-refs">
          {references.map((r) => (
            <li key={r.id}>
              <figure>
                <span className="b3-refs__logo">
                  <img src={r.logo} alt={r.company} loading="lazy" />
                </span>
                <blockquote>
                  <p>„{r.quote}”</p>
                </blockquote>
                <figcaption>
                  <strong>{r.author}</strong>
                  <span>{r.position}</span>
                </figcaption>
                <a className="b3-link b3-link--small" href={r.letterImage}>
                  List referencyjny
                </a>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function About() {
  const [first, ...rest] = about.paragraphs;
  const name = "Ela Chabko";
  const at = first.indexOf(name);
  return (
    <section className="b3-section b3-plane b3-plane--blue" id="o-mnie" aria-labelledby="b3-about">
      <div className="b3-wrap">
        <div className="b3-about__grid">
          <figure className="b3-about__photo">
            <img
              src={photos.about.src}
              alt={photos.about.alt}
              width={photos.about.width}
              height={photos.about.height}
              loading="lazy"
            />
          </figure>
          <div className="b3-about__copy">
            <p className="b3-eyebrow">{about.eyebrow}</p>
            <h2 id="b3-about" className="b3-h2">
              {about.title}
            </h2>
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
        <dl className="b3-stats">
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
        <div className="b3-about__end">
          <p className="b3-statement">{about.statement}</p>
          <button type="button" className="b3-btn" onClick={openContact}>
            {about.cta}
          </button>
        </div>
      </div>
    </section>
  );
}

function ForWhom() {
  return (
    <section className="b3-section b3-plane b3-plane--silver" aria-labelledby="b3-forwhom">
      <div className="b3-wrap">
        <p className="b3-eyebrow">{forWhom.eyebrow}</p>
        <h2 id="b3-forwhom" className="b3-h2">
          {forWhom.title}
        </h2>
        <p className="b3-lede b3-lede--narrow">{forWhom.lede}</p>
        <ul className="b3-situations">
          {forWhom.situations.map((s) => (
            <li key={s.title}>
              <p className="b3-chip">{s.eyebrow}</p>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </li>
          ))}
        </ul>
        <div className="b3-callout">
          <p className="b3-callout__title">{forWhom.callout.title}</p>
          <p>{forWhom.callout.text}</p>
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section className="b3-section b3-plane b3-plane--deep" aria-labelledby="b3-benefits">
      <div className="b3-wrap">
        <div className="b3-headrow">
          <div>
            <p className="b3-eyebrow">{benefits.eyebrow}</p>
            <h2 id="b3-benefits" className="b3-h2">
              {benefits.title}
            </h2>
          </div>
          <p className="b3-lede">{benefits.lede}</p>
        </div>
        <ul className="b3-poster">
          {benefits.items.map((b) => (
            <li key={b.title}>
              <h3>{b.title}</h3>
              <p>{b.description}</p>
            </li>
          ))}
        </ul>
        <p className="b3-statement">{benefits.closing}</p>
      </div>
    </section>
  );
}

function Articles() {
  return (
    <section className="b3-section b3-plane b3-plane--silver" aria-labelledby="b3-articles">
      <div className="b3-wrap">
        <div className="b3-articles__head">
          <h2 id="b3-articles" className="b3-h2 b3-h2--small">
            Baza wiedzy
          </h2>
          <a className="b3-link" href="/baza-wiedzy">
            Wszystkie artykuły
          </a>
        </div>
        <ul className="b3-articles">
          {articles.slice(0, 3).map((a) => (
            <li key={a.slug}>
              <a href={a.href}>
                <img src={a.image} alt="" loading="lazy" />
                <span className="b3-chip">{a.category}</span>
                <span className="b3-articles__title">{a.title}</span>
                <span className="b3-articles__meta">{a.readTime}</span>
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
    <section ref={contactRef} className="b3-section b3-plane b3-plane--blue b3-contact" aria-labelledby="b3-contact">
      <div className="b3-wrap">
        <p className="b3-eyebrow">{contact.eyebrow}</p>
        <h2 id="b3-contact" className="b3-contact__title">
          {contact.title}
        </h2>
        <div className="b3-contact__row">
          <p className="b3-lede">{contact.lede}</p>
          <div className="b3-cta">
            <button type="button" className="b3-btn b3-btn--big" onClick={openContact}>
              {contact.cta}
            </button>
            <p className="b3-cta__note">{contact.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer({ footerRef }: { footerRef: RefObject<HTMLElement> }) {
  return (
    <footer ref={footerRef} className="b3-footer b3-plane b3-plane--deep">
      <div className="b3-wrap">
        <div className="b3-footer__grid">
          <div className="b3-footer__brand">
            <img src={brand.logo} alt="" width={120} height={120} loading="lazy" />
            <p>
              <strong>{brand.person}</strong>
              <span>{brand.role}</span>
            </p>
            <a className="b3-link b3-link--small" href={brand.linkedin}>
              LinkedIn
            </a>
          </div>
          <div>
            <h2 className="b3-footer__title">{certificates.title}</h2>
            <p className="b3-footer__lede">{certificates.lede}</p>
            <ul className="b3-certs">
              {certificates.items.map((c) => (
                <li key={c.label}>
                  <a href={c.href}>{c.label}</a>
                </li>
              ))}
            </ul>
            <ul className="b3-badges">
              {certificates.badges.map((b) => (
                <li key={b.alt}>
                  <img src={b.src} alt={b.alt} width={120} height={120} loading="lazy" />
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="b3-footer__base">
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

/** Przycisk rozmowy przyklejony do dołu ekranu: pojawia się za hero, chowa przy sekcji kontaktu. */
function StickyCta({ show }: { show: boolean }) {
  return (
    <div className={`b3-sticky${show ? " is-on" : ""}`} aria-hidden={!show}>
      <button type="button" className="b3-btn b3-btn--float" onClick={openContact} tabIndex={show ? 0 : -1}>
        {cta.primaryAlt}
      </button>
    </div>
  );
}

export default function Kropka() {
  const heroRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const [pastHero, setPastHero] = useState(false);
  const [atContact, setAtContact] = useState(false);
  const [atFooter, setAtFooter] = useState(false);

  useEffect(() => {
    const h = heroRef.current;
    const c = contactRef.current;
    const f = footerRef.current;
    if (!h || !c || !f) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === h) setPastHero(!e.isIntersecting);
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
    <div className="b3">
      <a className="b3-skip" href="#b3-main">
        Przejdź do treści
      </a>
      <Nav />
      <main id="b3-main">
        <Hero heroRef={heroRef} />
        <Problem />
        <Services />
        <Process />
        <CaseStudy />
        <References />
        <About />
        <ForWhom />
        <Benefits />
        <Articles />
        <Contact contactRef={contactRef} />
      </main>
      <Footer footerRef={footerRef} />
      <StickyCta show={pastHero && !atContact && !atFooter} />
    </div>
  );
}
