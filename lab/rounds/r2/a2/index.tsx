/**
 * r2 · a2 · „Korekta”
 * Profil w magazynie poprawiany przez redaktora: fioletowa okładka z wielkim Bodoni,
 * paginy i linie jak w piśmie, nagietkowe pióro zakreśla, wskazuje i dopisuje notatki.
 * Wszystkie notatki pióra to zdania z kitu.
 */
import { useEffect, useState, type ReactNode } from "react";
import "./style.css";
import {
  about,
  articles,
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

/* ------------------------------------------------------------------ */
/* Dane z case study                                                    */
/* ------------------------------------------------------------------ */

const comparison = caseStudy.sections.find((s) => s.type === "comparison");
const compItems = comparison && comparison.type === "comparison" ? comparison.items : [];
const compIntro = comparison && comparison.type === "comparison" ? comparison.intro[comparison.intro.length - 1].replace(/:$/, "") : "";
const budgetNote = comparison && comparison.type === "comparison" ? comparison.statement : "";
const growth = caseStudy.sections.find((s) => s.type === "growth");
const growthItems = growth && growth.type === "growth" ? growth.items : [];
const leadFirst = caseStudy.lead.split(". ")[0] + ".";

/* ------------------------------------------------------------------ */
/* Pióro redaktora                                                     */
/* ------------------------------------------------------------------ */

function Ring({ className = "" }: { className?: string }) {
  return (
    <svg className={`pen pen-ring ${className}`} viewBox="0 0 200 70" preserveAspectRatio="none" aria-hidden="true" data-draw>
      <path d="M118 6 C 56 1, 6 12, 5 35 C 4 60, 70 68, 122 65 C 172 62, 197 50, 195 32 C 193 13, 152 4, 86 9" pathLength={1} />
    </svg>
  );
}

function ArrowDown({ className = "" }: { className?: string }) {
  return (
    <svg className={`pen pen-arrow ${className}`} viewBox="0 0 120 150" aria-hidden="true" data-draw>
      <path d="M100 6 C 118 50, 92 92, 40 120" pathLength={1} />
      <path d="M56 104 L 36 123 L 62 130" pathLength={1} />
    </svg>
  );
}

function Squiggle({ className = "" }: { className?: string }) {
  return (
    <svg className={`pen pen-squiggle ${className}`} viewBox="0 0 300 16" preserveAspectRatio="none" aria-hidden="true" data-draw>
      <path d="M3 10 C 30 3, 50 14, 80 8 S 130 4, 160 10 S 220 13, 297 6" pathLength={1} />
    </svg>
  );
}

function Folio({ n, label }: { n: number; label: string }) {
  return (
    <div className="folio" aria-hidden="true">
      <span className="folio__n">{n}</span>
      <span className="folio__l">{label}</span>
      <span className="folio__m">{brand.name}</span>
    </div>
  );
}

function Page({ id, n, label, tone = "paper", children, labelledBy, stop }: { id?: string; n: number; label: string; tone?: "paper" | "violet" | "white"; children: ReactNode; labelledBy: string; stop?: boolean }) {
  return (
    <section id={id} className={`page page--${tone}`} aria-labelledby={labelledBy} data-cta-stop={stop ? "" : undefined}>
      <div className="page__in">
        <Folio n={n} label={label} />
        {children}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Zachowanie                                                          */
/* ------------------------------------------------------------------ */

function useDrawOnView() {
  useEffect(() => {
    const marks = Array.from(document.querySelectorAll(".a2 [data-draw]"));
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-drawn");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -15% 0px" },
    );
    marks.forEach((m) => io.observe(m));
    return () => io.disconnect();
  }, []);
}

function useFloatingCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const watched = Array.from(document.querySelectorAll(".a2 [data-cta-stop]"));
    const seen = new Map<Element, boolean>();
    const io = new IntersectionObserver((entries) => {
      // przycisk w hero blokuje pływający przycisk, dopóki jest widoczny albo jeszcze poniżej ekranu
      entries.forEach((e) =>
        seen.set(e.target, e.isIntersecting || (e.target.hasAttribute("data-cta-hero") && e.boundingClientRect.top > 0)),
      );
      setShow(![...seen.values()].some(Boolean));
    });
    watched.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return show;
}

/* ------------------------------------------------------------------ */

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <a className="nav__brand" href="#top" aria-label={`${brand.name} – początek strony`}>
        <img src={brand.logoNav} alt="" width={36} height={36} />
        <span>{brand.name}</span>
      </a>
      <button className="nav__toggle" aria-expanded={open} aria-controls="a2-menu" onClick={() => setOpen((v) => !v)}>
        {open ? "Zamknij" : "Menu"}
      </button>
      <nav id="a2-menu" className={`nav__menu${open ? " is-open" : ""}`} aria-label="Główna">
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
        <button className="btn btn--ghost" onClick={openContact}>
          {cta.nav}
        </button>
      </nav>
    </header>
  );
}

function Cover() {
  const accent = hero.titleAccent;
  const phrase = "dobrych decyzji";
  const at = accent.indexOf(phrase);
  const fbGrowth = caseStudy.results[0];
  return (
    <section className="cover" id="top" aria-labelledby="a2-title">
      <div className="galley">
        <div className="galley__slug" aria-hidden="true">
          <span className="folio__n">1</span>
          <span>{brand.person}</span>
          <span className="galley__role">{brand.role}</span>
        </div>
        <div className="galley__body">
          <div className="cover__main">
            <h1 id="a2-title" className="cover__title">
              <span className="cover__lead">{hero.titleLead}</span>{" "}
              {at >= 0 ? (
                <span>
                  {accent.slice(0, at)}
                  <span className="ringed">
                    {phrase}
                    <Ring />
                  </span>
                  {accent.slice(at + phrase.length)}
                </span>
              ) : (
                <span>{accent}</span>
              )}
            </h1>
            <div className="cover__act" data-cta-stop data-cta-hero>
              <ArrowDown className="cover__arrow" />
              <button className="btn btn--ink" onClick={openContact}>
                {hero.cta}
              </button>
              <p className="cover__note hand">{hero.note}</p>
            </div>
          </div>
          <ul className="galley__margin" aria-label="Na marginesie">
            <li>
              <Tick />
              <a className="hand" href="#case">
                {fbGrowth.value} {fbGrowth.label}
              </a>
            </li>
            <li>
              <Tick />
              <a className="hand" href="#referencje">
                Referencje: {references.map((r) => r.company).join(", ")}
              </a>
            </li>
            <li>
              <Tick />
              <a className="hand" href="#o-mnie">
                {stats[0].value} {stats[0].label}, {stats[1].value} {stats[1].label}, {stats[2].value} {stats[2].label}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function Tick() {
  return (
    <svg className="pen pen-tick" viewBox="0 0 40 28" aria-hidden="true" data-draw>
      <path d="M3 14 C 7 17, 10 21, 13 25 C 18 15, 25 7, 37 2" pathLength={1} />
    </svg>
  );
}

function References() {
  const [main, ...rest] = references;
  return (
    <Page id="referencje" n={2} label="Referencje" labelledBy="a2-refs-title">
      <h2 id="a2-refs-title" className="sr-only">
        Referencje
      </h2>
      <div className="refs">
        <figure className="refs__main">
          <blockquote>
            <p>„{main.quote}”</p>
          </blockquote>
          <figcaption>
            <img src={main.logo} alt={main.company} loading="lazy" />
            <span>
              <strong>{main.author}</strong>
              <br />
              {main.position}
            </span>
          </figcaption>
        </figure>
        <a className="refs__letter" href={main.letterImage} aria-label={`List referencyjny ${main.company}`}>
          <img src={main.letterImage} alt={`List referencyjny ${main.company}`} loading="lazy" />
        </a>
        <div className="refs__more">
          {rest.map((r) => (
            <figure key={r.id}>
              <blockquote>
                <p>„{r.quote}”</p>
              </blockquote>
              <figcaption>
                <img src={r.logo} alt={r.company} loading="lazy" />
                <span>
                  <strong>{r.author}</strong>
                  <br />
                  {r.position}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </Page>
  );
}

function CaseFeature() {
  const fb = compItems[0];
  const ig = compItems[1];
  const max = fb && ig ? Math.max(Number(fb.primaryValue), Number(ig.primaryValue)) : 1;
  const ig2 = growthItems[1];
  return (
    <Page id="case" n={3} label="Case study" tone="white" labelledBy="a2-case-title">
      <article className="feature">
        <header className="feature__head">
          <p className="feature__kicker">Case study, {caseStudy.period}</p>
          <h2 id="a2-case-title" className="feature__title">
            {caseStudy.title}
          </h2>
          <p className="feature__stand">{leadFirst}</p>
        </header>

        <div className="feature__big" aria-hidden="true">
          <span className="feature__from">443</span>
          <span className="feature__to">1830</span>
        </div>

        {fb && ig && (
          <figure className="bars">
            <figcaption className="bars__cap">{compIntro}</figcaption>
            {[fb, ig].map((c) => (
              <div className="bars__row" key={c.name}>
                <span className="bars__name">{c.name}</span>
                <span className="bars__track">
                  <span className="bars__fill" style={{ width: `${(Number(c.primaryValue) / max) * 100}%` }} />
                </span>
                <span className="bars__val">
                  <strong>{c.primaryValue}</strong> {c.primaryLabel}
                </span>
                <span className={`bars__cost${c === fb ? " is-marked" : ""}`}>
                  {c.secondaryValue} {c.secondaryLabel}
                  {c === fb && <Ring className="bars__ring" />}
                </span>
              </div>
            ))}
            {budgetNote && <p className="hand bars__note">{budgetNote}</p>}
          </figure>
        )}

        <dl className="feature__facts">
          {ig2 && (
            <div>
              <dt>
                {ig2.from} → {ig2.to}
              </dt>
              <dd>obserwujących na {ig2.name === "Instagram" ? "Instagramie" : ig2.name}</dd>
            </div>
          )}
          {caseStudy.results.slice(2).map((r) => (
            <div key={r.value}>
              <dt>{r.value}</dt>
              <dd>{r.label}</dd>
            </div>
          ))}
        </dl>
        <a className="link feature__more" href={caseStudyHref}>
          Czytaj całe case study
        </a>
      </article>
    </Page>
  );
}

function Profile() {
  const [firstP, secondP] = about.paragraphs;
  const nameAt = firstP.indexOf(brand.person);
  return (
    <Page id="o-mnie" n={4} label="Profil" tone="violet" labelledBy="a2-about-title">
      <div className="profile">
        <figure className="profile__photo">
          <img src={photos.about.src} alt={photos.about.alt} width={photos.about.width} height={photos.about.height} loading="lazy" />
          <figcaption className="hand">{brand.person}</figcaption>
        </figure>
        <div className="profile__text">
          <h2 id="a2-about-title" className="profile__title">
            {about.title}
          </h2>
          <p className="profile__p dropcap">
            {firstP.slice(0, nameAt)}
            <strong>{brand.person}</strong>
            {firstP.slice(nameAt + brand.person.length)}
          </p>
          <p className="profile__p">{secondP}</p>
        </div>
        <dl className="factbox">
          {stats.map((s) => (
            <div key={s.value}>
              <dt>{s.value}</dt>
              <dd>
                <strong>{s.label}</strong>
                <span>{s.hint}</span>
              </dd>
            </div>
          ))}
        </dl>
        <blockquote className="profile__pull">
          <p>{about.statement}</p>
          <Squiggle />
        </blockquote>
      </div>
    </Page>
  );
}

function Problem() {
  return (
    <Page n={5} label={problem.eyebrow} labelledBy="a2-problem-title">
      <div className="split">
        <h2 id="a2-problem-title" className="h2">
          {problem.title}
        </h2>
        <p className="lede dropcap">{problem.lede}</p>
      </div>
      <ul className="grid4">
        {problem.items.map((p) => (
          <li key={p.title}>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
          </li>
        ))}
      </ul>
    </Page>
  );
}

function Services() {
  return (
    <Page id="uslugi" n={6} label="Usługi" tone="white" labelledBy="a2-services-title">
      <div className="split">
        <h2 id="a2-services-title" className="h2">
          {services.title}
        </h2>
        <p className="lede">{services.lede}</p>
      </div>
      <ul className="contents">
        {services.items.map((s) => (
          <li key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.description}</p>
          </li>
        ))}
      </ul>
      <p className="hand margin">{services.closing}</p>
    </Page>
  );
}

function Process() {
  return (
    <Page id="jak-pracuje" n={7} label="Jak pracuję" labelledBy="a2-process-title">
      <div className="split">
        <h2 id="a2-process-title" className="h2">
          {process.title}
        </h2>
        <p className="lede">{process.lede}</p>
      </div>
      <ol className="steps">
        {process.steps.map((s) => (
          <li key={s.number}>
            <span className="steps__n" aria-hidden="true">
              {Number(s.number)}
            </span>
            <h3>{s.title}</h3>
            <p>{s.description}</p>
          </li>
        ))}
      </ol>
      <p className="pull">{process.closing}</p>
    </Page>
  );
}

function ForWhom() {
  return (
    <Page n={8} label={forWhom.eyebrow} tone="white" labelledBy="a2-who-title">
      <h2 id="a2-who-title" className="h2 h2--wide">
        {forWhom.callout.title}
      </h2>
      <p className="lede lede--narrow">{forWhom.lede}</p>
      <ul className="grid4 grid4--who">
        {forWhom.situations.map((s) => (
          <li key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.description}</p>
          </li>
        ))}
      </ul>
      <div className="gains">
        <h3 className="gains__t">{benefits.title}</h3>
        <ul>
          {benefits.items.map((b) => (
            <li key={b.title}>
              <strong>{b.title}</strong>
              <span>{b.description}</span>
            </li>
          ))}
        </ul>
      </div>
    </Page>
  );
}

function Articles() {
  return (
    <Page n={9} label="Baza wiedzy" labelledBy="a2-art-title">
      <div className="arts__head">
        <h2 id="a2-art-title" className="h2">
          Baza wiedzy
        </h2>
        <a className="link" href="/baza-wiedzy">
          Wszystkie artykuły
        </a>
      </div>
      <ul className="arts">
        {articles.slice(0, 3).map((a) => (
          <li key={a.slug}>
            <a href={a.href} className="art">
              <img src={a.image} alt="" loading="lazy" />
              <span className="art__meta">
                {a.category}, {a.readTime}
              </span>
              <span className="art__title">{a.title}</span>
            </a>
          </li>
        ))}
      </ul>
    </Page>
  );
}

function BackCover() {
  return (
    <section className="back" id="kontakt" aria-labelledby="a2-contact-title" data-cta-stop>
      <div className="back__in">
        <p className="back__strap">{contact.eyebrow}</p>
        <h2 id="a2-contact-title" className="back__title">
          {contact.title}
        </h2>
        <p className="back__lede">{contact.lede}</p>
        <div className="back__act">
          <button className="btn btn--gold btn--big" onClick={openContact}>
            {contact.cta}
          </button>
          <p className="hand back__note">{contact.note}</p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="foot" data-cta-stop>
      <div className="foot__in">
        <div className="foot__brand">
          <p className="foot__mast">{brand.name}</p>
          <p>
            {brand.person}, {brand.role}
          </p>
          <a href={brand.linkedin}>LinkedIn</a>
        </div>
        <div>
          <h2 className="foot__h">{certificates.title}</h2>
          <ul>
            {certificates.items.map((c) => (
              <li key={c.label}>
                <a href={c.href}>{c.label}</a>
              </li>
            ))}
          </ul>
          <div className="foot__badges">
            {certificates.badges.map((b) => (
              <img key={b.alt} src={b.src} alt={b.alt} width={60} height={60} loading="lazy" />
            ))}
          </div>
        </div>
        <div>
          <ul>
            {footer.links.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
          <p className="foot__copy">{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}

export default function Korekta() {
  useDrawOnView();
  const showCta = useFloatingCta();
  return (
    <div className="a2">
      <a className="skip" href="#main">
        Przejdź do treści
      </a>
      <Nav />
      <main id="main">
        <Cover />
        <References />
        <CaseFeature />
        <Profile />
        <Problem />
        <Services />
        <Process />
        <ForWhom />
        <Articles />
        <BackCover />
      </main>
      <Footer />
      <button className={`float-cta${showCta ? " is-on" : ""}`} onClick={openContact} tabIndex={showCta ? 0 : -1} aria-hidden={!showCta}>
        <span className="float-cta__long">{cta.primaryAlt}</span>
        <span className="float-cta__short">{cta.nav}</span>
      </button>
    </div>
  );
}
