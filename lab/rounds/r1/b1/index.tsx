/**
 * b1 „Głębia” – motyw Ocean Depths (theme-factory).
 * Strona schodzi od jasnej powierzchni (szum działań) w głąb (decyzje):
 * każda kolejna sekcja leży „głębiej” w palecie granat / morski / piana.
 */
import { useEffect, useRef, useState, type CSSProperties } from "react";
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

/* ---------- dane pomocnicze ---------- */

/** Dzieli opis usługi na pierwsze zdanie („Gdy…”) i resztę – tekst bez zmian. */
const splitFirstSentence = (text: string) => {
  const i = text.indexOf(". ");
  return i === -1 ? [text, ""] : [text.slice(0, i + 1), text.slice(i + 2)];
};

const growth = caseStudy?.sections.find(
  (s): s is Extract<typeof s, { type: "growth" }> => s.type === "growth",
);

/**
 * Kropki na powierzchni wody w hero – rytm rozmiarów jak w znaku Digitilio.
 * Przy przewijaniu toną wzdłuż sondy (CSS scroll-driven), a w sekcji „Jak pracuję?”
 * osiadają jako cztery kroki procesu.
 */
const SURFACE_Y = 170;
const PLUMB_X = 300;
const floaters = [6, 11, 4, 15, 8, 5, 12, 7, 18, 6, 10, 4, 13, 8, 5, 9].map((r, i, all) => {
  const x = 40 + (i / (all.length - 1)) * 520 + (i % 2 ? 6 : -6);
  const y = SURFACE_Y - r * 0.45 + (i % 3) * 2;
  return {
    x,
    y,
    r,
    tone: i % 3 === 1 ? "strong" : "soft",
    style: {
      "--sx": `${PLUMB_X - x}px`,
      "--sy": `${150 + ((i * 37) % 190)}px`,
      "--fade": i % 4 === 0 ? 0.55 : 0,
    } as CSSProperties,
  };
});

/* ---------- komponenty ---------- */

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="b1-nav" data-depth="0">
      <div className="b1-wrap b1-nav__row">
        <a href="#top" className="b1-brand" aria-label={`${brand.name} – strona główna`}>
          <img src={brand.logoNav} alt="" width={40} height={40} />
          <span>{brand.name}</span>
        </a>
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
          <button type="button" className="b1-btn b1-btn--small" onClick={openContact}>
            {cta.nav}
          </button>
        </nav>
      </div>
    </header>
  );
}

function SoundingVisual() {
  return (
    <figure className="b1-sounding" aria-hidden="true">
      <svg viewBox="0 0 600 540" role="presentation">
        <defs>
          <radialGradient id="b1-water" cx="0.5" cy="0" r="0.5" fx="0.5" fy="0">
            <stop offset="0" className="b1-water__top" />
            <stop offset="0.55" className="b1-water__mid" />
            <stop offset="1" className="b1-water__deep" />
          </radialGradient>
        </defs>
        <rect className="b1-sounding__water" x="0" y={SURFACE_Y} width="600" height={540 - SURFACE_Y} />
        <line className="b1-sounding__plumb" x1={PLUMB_X} x2={PLUMB_X} y1={SURFACE_Y} y2={540} />
        {[250, 320, 390, 460].map((y) => (
          <line key={y} className="b1-sounding__tick" x1={PLUMB_X - 10} x2={PLUMB_X + 10} y1={y} y2={y} />
        ))}
        <line className="b1-sounding__surface" x1="0" x2="600" y1={SURFACE_Y} y2={SURFACE_Y} />
        {floaters.map((d, i) => (
          <circle
            key={i}
            className={`b1-sounding__dot b1-sounding__dot--${d.tone}`}
            cx={d.x}
            cy={d.y}
            r={d.r}
            style={d.style}
          />
        ))}
      </svg>
    </figure>
  );
}

function Hero() {
  return (
    <section className="b1-hero" data-depth="0" id="top" aria-labelledby="b1-hero-title">
      <div className="b1-wrap b1-hero__grid">
        <div className="b1-hero__copy">
          <h1 id="b1-hero-title" className="b1-hero__title">
            <span className="b1-hero__lead">{hero.titleLead}</span>{" "}
            <span className="b1-hero__accent">{hero.titleAccent}</span>
          </h1>
          <p className="b1-hero__lede">{hero.lede}</p>
          <div className="b1-cta">
            <button type="button" className="b1-btn" onClick={openContact}>
              {hero.cta}
            </button>
            <p className="b1-cta__note">{hero.note}</p>
          </div>
        </div>
        <SoundingVisual />
      </div>
      <div className="b1-wrap b1-proofstrip">
        <p className="b1-proofstrip__label">
          <a href="#referencje">Referencje</a>
        </p>
        <ul>
          {references.map((r) => (
            <li key={r.id}>
              <img src={r.logo} alt={r.company} loading="eager" />
            </li>
          ))}
        </ul>
        <p className="b1-proofstrip__stats">
          {stats.map((s) => (
            <span key={s.label}>
              <strong>{s.value}</strong> {s.label}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

function Problem() {
  return (
    <section className="b1-section" data-depth="1" aria-labelledby="b1-problem">
      <div className="b1-wrap b1-split">
        <header className="b1-head">
          <p className="b1-eyebrow">{problem.eyebrow}</p>
          <h2 id="b1-problem">{problem.title}</h2>
          <p className="b1-lede">{problem.lede}</p>
        </header>
        <ul className="b1-problems">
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
  return (
    <section className="b1-section" data-depth="1" id="uslugi" aria-labelledby="b1-services">
      <div className="b1-wrap">
        <header className="b1-head b1-head--wide">
          <p className="b1-eyebrow">{services.eyebrow}</p>
          <h2 id="b1-services">{services.title}</h2>
          <p className="b1-lede">{services.lede}</p>
        </header>
        <ol className="b1-services">
          {services.items.map((s) => {
            const [when, rest] = splitFirstSentence(s.description);
            return (
              <li key={s.number}>
                <p className="b1-services__when">{when}</p>
                <div className="b1-services__what">
                  <h3>{s.title}</h3>
                  {rest && <p>{rest}</p>}
                </div>
              </li>
            );
          })}
        </ol>
        <p className="b1-closing">{services.closing}</p>
      </div>
    </section>
  );
}

function CaseStudy() {
  if (!caseStudy) return null;
  const items = growth?.items ?? [];
  const max = 2000;
  const W = 520;
  const H = 300;
  const pad = { l: 16, r: 16, t: 24, b: 40 };
  const y = (v: number) => pad.t + (1 - v / max) * (H - pad.t - pad.b);
  const toNum = (v: string) => Number(v.replace(/\s/g, ""));
  const lead = caseStudy.lead.split(". ")[0] + ".";
  return (
    <section className="b1-section b1-case" data-depth="2" aria-labelledby="b1-case">
      <div className="b1-wrap">
        <div className="b1-case__grid">
          <header className="b1-head">
            <p className="b1-eyebrow">Case study, {caseStudy.period}</p>
            <h2 id="b1-case" className="b1-case__title">
              {caseStudy.title}
            </h2>
            <p className="b1-lede">{lead}</p>
            <a className="b1-link" href={caseStudyHref}>
              Czytaj case study
            </a>
          </header>
          <figure className="b1-chart">
            <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="b1-chart-cap">
              {[0, 500, 1000, 1500, 2000].map((v) => (
                <g key={v} className="b1-chart__grid">
                  <line x1={pad.l} x2={W - pad.r} y1={y(v)} y2={y(v)} />
                </g>
              ))}
              {items.map((it, i) => {
                const a = toNum(it.from);
                const b = toNum(it.to);
                const x1 = pad.l + 70;
                const x2 = W - pad.r - 70;
                return (
                  <g key={it.name} className={`b1-chart__series b1-chart__series--${i}`}>
                    <line x1={x1} x2={x2} y1={y(a)} y2={y(b)} />
                    <circle cx={x1} cy={y(a)} r={6}>
                      <title>{`${it.name}: ${it.from}`}</title>
                    </circle>
                    <circle cx={x2} cy={y(b)} r={6}>
                      <title>{`${it.name}: ${it.to}`}</title>
                    </circle>
                    <text x={x1 - 12} y={y(a) + 5} textAnchor="end" className="b1-chart__val">
                      {it.from}
                    </text>
                    <text x={x2 + 12} y={y(b) + 5} className="b1-chart__val">
                      {it.to}
                    </text>
                    <text
                      x={(x1 + x2) / 2}
                      y={(y(a) + y(b)) / 2 - 14}
                      textAnchor="middle"
                      className="b1-chart__name"
                      transform={`rotate(${i === 0 ? -24 : -19} ${(x1 + x2) / 2} ${(y(a) + y(b)) / 2 - 14})`}
                    >
                      {it.name}
                    </text>
                  </g>
                );
              })}
              <text x={pad.l + 70} y={H - 10} textAnchor="middle" className="b1-chart__axis">
                grudzień 2025
              </text>
              <text x={W - pad.r - 70} y={H - 10} textAnchor="middle" className="b1-chart__axis">
                lipiec 2026
              </text>
            </svg>
            <figcaption id="b1-chart-cap">
              Obserwujący: {items.map((it) => `${it.name} ${it.from} → ${it.to}`).join(", ")} (
              {items[0]?.period}).
            </figcaption>
          </figure>
        </div>
        <dl className="b1-results">
          {caseStudy.results.map((r) => (
            <div key={r.label}>
              <dt>{r.label}</dt>
              <dd>
                <strong>{r.value}</strong>
                {r.description && <span>{r.description}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Process() {
  const listRef = useRef<HTMLOListElement>(null);
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSettled(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section className="b1-section b1-process" data-depth="3" id="jak-pracuje" aria-labelledby="b1-process">
      <div className="b1-wrap">
        <header className="b1-head b1-head--wide">
          <p className="b1-eyebrow">{process.eyebrow}</p>
          <h2 id="b1-process">{process.title}</h2>
          <p className="b1-lede">{process.lede}</p>
        </header>
        <ol ref={listRef} className={`b1-steps${settled ? " is-settled" : ""}`}>
          {process.steps.map((s, i) => (
            <li key={s.number} style={{ "--step": i } as CSSProperties}>
              <span className="b1-steps__num" aria-hidden="true">
                {s.number}
              </span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="b1-closing b1-closing--big">{process.closing}</p>
      </div>
    </section>
  );
}

function References() {
  return (
    <section className="b1-section" data-depth="3" id="referencje" aria-labelledby="b1-refs">
      <div className="b1-wrap">
        <h2 id="b1-refs" className="b1-refs__title">
          Referencje
        </h2>
        <ul className="b1-refs">
          {references.map((r) => (
            <li key={r.id}>
              <figure>
                <blockquote>
                  <p>„{r.quote}”</p>
                </blockquote>
                <p className="b1-refs__desc">{r.description}</p>
                <figcaption>
                  <span className="b1-refs__logo">
                    <img src={r.logo} alt={r.company} loading="lazy" />
                  </span>
                  <span>
                    <strong>{r.author}</strong>
                    <span>{r.position}</span>
                  </span>
                </figcaption>
                <a className="b1-link" href={r.letterImage}>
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
  const nameAt = first.indexOf(name);
  return (
    <section className="b1-section b1-about" data-depth="4" id="o-mnie" aria-labelledby="b1-about">
      <div className="b1-wrap b1-about__grid">
        <div className="b1-about__media">
          <img
            src={photos.about.src}
            alt={photos.about.alt}
            width={photos.about.width}
            height={photos.about.height}
            loading="lazy"
          />
          <dl className="b1-stats">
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
        <div className="b1-about__copy">
          <p className="b1-eyebrow">{about.eyebrow}</p>
          <h2 id="b1-about">{about.title}</h2>
          <p>
            {nameAt >= 0 ? (
              <>
                {first.slice(0, nameAt)}
                <strong>{name}</strong>
                {first.slice(nameAt + name.length)}
              </>
            ) : (
              first
            )}
          </p>
          {rest.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
          <blockquote className="b1-about__statement">
            <p>{about.statement}</p>
          </blockquote>
          <div className="b1-cta">
            <button type="button" className="b1-btn" onClick={openContact}>
              {about.cta}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ForWhom() {
  return (
    <section className="b1-section" data-depth="4" aria-labelledby="b1-forwhom">
      <div className="b1-wrap">
        <div className="b1-split">
          <header className="b1-head">
            <p className="b1-eyebrow">{forWhom.eyebrow}</p>
            <h2 id="b1-forwhom">{forWhom.title}</h2>
            <p className="b1-lede">{forWhom.lede}</p>
          </header>
          <ul className="b1-situations">
            {forWhom.situations.map((s) => (
              <li key={s.title}>
                <p className="b1-tag">{s.eyebrow}</p>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="b1-benefits">
          <h2 className="b1-benefits__title">{benefits.title}</h2>
          <ul>
            {benefits.items.map((b) => (
              <li key={b.title}>
                <h3>{b.title}</h3>
                <p>{b.description}</p>
              </li>
            ))}
          </ul>
          <p className="b1-closing b1-closing--big">{benefits.closing}</p>
        </div>
      </div>
    </section>
  );
}

function Articles() {
  const list = articles.slice(0, 3);
  return (
    <section className="b1-section" data-depth="4" aria-labelledby="b1-articles">
      <div className="b1-wrap">
        <div className="b1-articles__head">
          <h2 id="b1-articles">Baza wiedzy</h2>
          <a className="b1-link" href="/baza-wiedzy">
            Wszystkie artykuły
          </a>
        </div>
        <ul className="b1-articles">
          {list.map((a) => (
            <li key={a.slug}>
              <a href={a.href}>
                <img src={a.image} alt="" loading="lazy" />
                <span className="b1-articles__meta">
                  {a.category}, {a.readTime}
                </span>
                <span className="b1-articles__title">{a.title}</span>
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
    <section className="b1-section b1-contact" data-depth="5" aria-labelledby="b1-contact">
      <div className="b1-wrap b1-contact__grid">
        <div>
          <p className="b1-eyebrow">{contact.eyebrow}</p>
          <h2 id="b1-contact">{contact.title}</h2>
          <p className="b1-lede">{contact.lede}</p>
          <div className="b1-cta">
            <button type="button" className="b1-btn" onClick={openContact}>
              {contact.cta}
            </button>
            <p className="b1-cta__note">{contact.note}</p>
          </div>
        </div>
        <img
          className="b1-contact__photo"
          src={photos.desk.src}
          alt={photos.desk.alt}
          width={photos.desk.width}
          height={photos.desk.height}
          loading="lazy"
        />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="b1-footer" data-depth="5">
      <div className="b1-wrap">
        <div className="b1-footer__grid">
          <div className="b1-footer__brand">
            <img src={brand.logoNav} alt="" width={48} height={48} />
            <p>
              <strong>{brand.name}</strong>
              <span>
                {brand.person}, {brand.role}
              </span>
            </p>
            <a className="b1-link" href={brand.linkedin}>
              LinkedIn
            </a>
          </div>
          <div className="b1-footer__certs">
            <h2>{certificates.title}</h2>
            <p>{certificates.lede}</p>
            <ul className="b1-certs">
              {certificates.items.map((c) => (
                <li key={c.label}>
                  <a href={c.href}>{c.label}</a>
                </li>
              ))}
            </ul>
            <ul className="b1-badges">
              {certificates.badges.map((b) => (
                <li key={b.alt}>
                  <img src={b.src} alt={b.alt} width={88} height={88} loading="lazy" />
                </li>
              ))}
            </ul>
          </div>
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

export default function Glebia() {
  const [js, setJs] = useState(false);
  useEffect(() => setJs(true), []);
  return (
    <div className={`b1${js ? " b1-js" : ""}`}>
      <a className="b1-skip" href="#b1-main">
        Przejdź do treści
      </a>
      <Nav />
      <main id="b1-main">
        <Hero />
        <Problem />
        <Services />
        <CaseStudy />
        <Process />
        <References />
        <About />
        <ForWhom />
        <Articles />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
