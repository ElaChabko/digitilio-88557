/**
 * b4 „Śliwkowy sad” – nowy motyw (theme-factory, własny: „Plum Orchard”).
 * Ciepła, jasna strona redakcyjna: śliwka jako ciepła odmiana fioletu Digitilio,
 * morela i szafran na różowawym papierze. Fraunces (miękki, „krzywy” krój) + Karla.
 * Ilustracje-wycinanki otwierają sekcje i prowadzą przez proces.
 */
import { useEffect, useRef, useState, type RefObject } from "react";
import { motion, useReducedMotion } from "framer-motion";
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
  footer,
  openContact,
} from "@lab/kit";
import { PlumBranch, Magnifier, Sieve, Notebook, Loop, Teacups, PlumMark, draw } from "./Illustrations";
import "./style.css";

/* ---------------- dane case study (tylko z kitu) ---------------- */

type Section = (typeof caseStudy.sections)[number];
const pick = <T extends Section["type"]>(type: T) =>
  caseStudy.sections.find((s) => s.type === type) as Extract<Section, { type: T }> | undefined;

const growth = pick("growth");
const comparison = pick("comparison");
const toNum = (v: string) => Number(v.replace(/\s/g, "").replace(",", "."));
const leadSentence = caseStudy.lead.split(". ")[0] + ".";
const otherResults = caseStudy.results.filter((r) => r.value === "2335" || r.value === "1 mln");

/* ---------------- nawigacja ---------------- */

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="b4-nav">
      <div className="b4-wrap b4-nav__row">
        <a href="#top" className="b4-brand" aria-label={`${brand.name} – strona główna`}>
          <img src={brand.logoNav} alt="" width={48} height={48} className="b4-brand__logo" />
          <span className="b4-brand__name">
            {brand.name}
            <small>{brand.person}</small>
          </span>
        </a>
        <button
          type="button"
          className="b4-nav__toggle"
          aria-expanded={open}
          aria-controls="b4-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Zamknij" : "Menu"}
        </button>
        <nav id="b4-menu" className={`b4-nav__menu${open ? " is-open" : ""}`} aria-label="Główna">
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
          <button type="button" className="b4-btn b4-btn--small" onClick={openContact}>
            {cta.nav}
          </button>
        </nav>
      </div>
    </header>
  );
}

/* ---------------- hero ---------------- */

function Hero({ ctaRef }: { ctaRef: RefObject<HTMLDivElement> }) {
  return (
    <section className="b4-hero" id="top" aria-labelledby="b4-hero-title">
      <div className="b4-wrap b4-hero__grid">
        <div className="b4-hero__text">
          <h1 id="b4-hero-title">
            <span className="b4-hero__l1">{hero.titleLead}</span>{" "}
            <em className="b4-hero__l2">{hero.titleAccent}</em>
          </h1>
          <div className="b4-hero__cta" ref={ctaRef}>
            <button type="button" className="b4-btn" onClick={openContact}>
              {hero.cta}
            </button>
            <p className="b4-note">{hero.note}</p>
          </div>
        </div>
        <div className="b4-hero__art">
          <figure className="b4-hero__photo">
            <img
              src={photos.about.src}
              alt={photos.about.alt.replace(" - ", " – ")}
              width={photos.about.width}
              height={photos.about.height}
              loading="eager"
            />
          </figure>
          <PlumBranch className="b4-hero__branch" />
        </div>
      </div>
    </section>
  );
}

/* ---------------- referencje ---------------- */

function References() {
  const [lead, ...rest] = references;
  return (
    <section className="b4-refs" aria-labelledby="b4-refs-title">
      <div className="b4-wrap">
        <h2 id="b4-refs-title" className="b4-kicker">
          Referencje
        </h2>
        <figure className="b4-refs__lead">
          <blockquote cite={lead.website}>
            <p>„{lead.quote}”</p>
          </blockquote>
          <figcaption className="b4-sign">
            <span className="b4-sign__logo">
              <img src={lead.logo} alt={lead.company} loading="lazy" />
            </span>
            <span className="b4-sign__who">
              <strong>{lead.author}</strong>
              <span>{lead.position}</span>
              <a href={lead.letterPdf}>List referencyjny (PDF)</a>
            </span>
          </figcaption>
        </figure>
        <div className="b4-refs__more">
          {rest.map((r) => (
            <figure key={r.id} className="b4-refs__item">
              <blockquote cite={r.website}>
                <p>„{r.quote}”</p>
              </blockquote>
              <figcaption className="b4-sign">
                <span className="b4-sign__logo">
                  <img src={r.logo} alt={r.company} loading="lazy" />
                </span>
                <span className="b4-sign__who">
                  <strong>{r.author}</strong>
                  <span>{r.position}</span>
                  <a href={r.letterPdf}>List referencyjny (PDF)</a>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- case study ---------------- */

function GrowthChart() {
  const reduced = useReducedMotion();
  const items = growth?.items ?? [];
  const W = 600;
  const H = 360;
  const x0 = 92;
  const x1 = 400;
  const yBase = 300;
  const yTop = 40;
  const max = 2000;
  const y = (v: number) => yBase - (v / max) * (yBase - yTop);
  const [from, to] = (items[0]?.period ?? "").split(" → ");
  const series = items.map((it, i) => ({
    ...it,
    a: y(toNum(it.from)),
    b: y(toNum(it.to)),
    cls: i === 0 ? "b4-chart__fb" : "b4-chart__ig",
  }));
  const anim = reduced ? {} : { initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.4 } };
  return (
    <figure className="b4-chart">
      <figcaption className="b4-chart__cap">Obserwujący, {items[0]?.period}</figcaption>
      <motion.svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={items.map((it) => `${it.name}: ${it.from} → ${it.to}`).join(", ")}
        {...anim}
      >
        <defs>
          <filter id="b4-rough" x="-5%" y="-20%" width="110%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="4" />
            <feDisplacementMap in="SourceGraphic" scale="3" />
          </filter>
        </defs>
        <path className="b4-chart__axis" d={`M${x0 - 30} ${yBase + 1} L ${x1 + 40} ${yBase - 2}`} filter="url(#b4-rough)" />
        <path className="b4-chart__stem" d={`M${x0} ${yBase} L ${x0} ${yBase + 12} M${x1} ${yBase} L ${x1} ${yBase + 12}`} />
        <text className="b4-chart__tick" x={x0} y={yBase + 40} textAnchor="middle">
          {from}
        </text>
        <text className="b4-chart__tick" x={x1} y={yBase + 40} textAnchor="middle">
          {to}
        </text>
        {series.map((s, i) => (
          <g key={s.name} className={s.cls}>
            <motion.path className="b4-chart__line" d={`M${x0} ${s.a} L ${x1} ${s.b}`} variants={draw} custom={i * 2} />
            <circle className="b4-chart__dot" cx={x0} cy={s.a} r={8} />
            <circle className="b4-chart__dot" cx={x1} cy={s.b} r={11} />
            <text className="b4-chart__from" x={x0 - 18} y={s.a + 8} textAnchor="end">
              {s.from}
            </text>
            <text className="b4-chart__to" x={x1 + 24} y={s.b + 8}>
              {s.to}
            </text>
            <text className="b4-chart__name" x={x1 + 26} y={s.b + 38}>
              {s.name}
            </text>
          </g>
        ))}
      </motion.svg>
    </figure>
  );
}

function CaseStudy() {
  const items = comparison?.items ?? [];
  const maxVisits = Math.max(...items.map((it) => toNum(it.primaryValue)), 1);
  return (
    <section className="b4-case" aria-labelledby="b4-case-title">
      <div className="b4-wrap">
        <div className="b4-case__top">
          <div className="b4-case__intro">
            <p className="b4-kicker">Case study</p>
            <h2 id="b4-case-title">{caseStudy.title}</h2>
            <p className="b4-case__lead">{leadSentence}</p>
            <dl className="b4-case__meta">
              <div>
                <dt>Branża</dt>
                <dd>{caseStudy.industry}</dd>
              </div>
              <div>
                <dt>Okres</dt>
                <dd>{caseStudy.period}</dd>
              </div>
            </dl>
          </div>
          <div className="b4-case__chartcol">
            <GrowthChart />
            <ul className="b4-case__growth">
              {(growth?.items ?? []).map((it) => (
                <li key={it.name}>
                  <span className="b4-case__big">
                    {it.from} → {it.to}
                  </span>
                  <span>obserwujących, {it.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {comparison && (
          <div className="b4-compare">
            <div className="b4-compare__head">
              <h3>{comparison.title}</h3>
              <p>{comparison.intro[comparison.intro.length - 1]}</p>
            </div>
            <ul className="b4-compare__bars">
              {items.map((it, i) => (
                <li key={it.name}>
                  <div className="b4-compare__label">
                    <strong>{it.name}</strong>
                    <span>
                      <b>{it.primaryValue}</b> {it.primaryLabel}
                    </span>
                    <span>
                      <b>{it.secondaryValue}</b> {it.secondaryLabel}
                    </span>
                  </div>
                  <div className="b4-compare__track" aria-hidden="true">
                    <span
                      className={`b4-compare__bar${i ? " is-second" : ""}`}
                      style={{ width: `${(toNum(it.primaryValue) / maxVisits) * 100}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
            {comparison.statement && <p className="b4-compare__statement">{comparison.statement}</p>}
          </div>
        )}

        <div className="b4-case__foot">
          <dl className="b4-case__more">
            {otherResults.map((r) => (
              <div key={r.value}>
                <dt>
                  <span className="b4-case__mid">{r.value}</span> {r.label}
                </dt>
                <dd>{r.description}</dd>
              </div>
            ))}
          </dl>
          <a className="b4-link" href={caseStudyHref}>
            Przeczytaj całe case study
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------- problem ---------------- */

function Problem() {
  return (
    <section className="b4-problem" aria-labelledby="b4-problem-title">
      <div className="b4-wrap b4-split">
        <header className="b4-head">
          <p className="b4-kicker">{problem.eyebrow}</p>
          <h2 id="b4-problem-title">{problem.title}</h2>
          <p className="b4-lede">{problem.lede}</p>
        </header>
        <ul className="b4-rows">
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

/* ---------------- usługi ---------------- */

function Services() {
  return (
    <section className="b4-services" id="uslugi" aria-labelledby="b4-services-title">
      <div className="b4-wrap">
        <header className="b4-head b4-head--wide">
          <p className="b4-kicker">{services.eyebrow}</p>
          <h2 id="b4-services-title">{services.title}</h2>
          <p className="b4-lede">{hero.lede}</p>
        </header>
        <ul className="b4-services__list">
          {services.items.map((s) => (
            <li key={s.number}>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </li>
          ))}
        </ul>
        <div className="b4-services__foot">
          <p>{services.lede}</p>
          <p className="b4-services__closing">{services.closing}</p>
        </div>
      </div>
    </section>
  );
}

/* ---------------- proces ---------------- */

const stepArt = [Magnifier, Sieve, Notebook, Loop];

function Process() {
  return (
    <section className="b4-process" id="jak-pracuje" aria-labelledby="b4-process-title">
      <div className="b4-wrap">
        <header className="b4-head b4-head--wide">
          <p className="b4-kicker">{process.eyebrow}</p>
          <h2 id="b4-process-title">{process.title}</h2>
          <p className="b4-lede">{process.lede}</p>
        </header>
        <ol className="b4-steps">
          {process.steps.map((step, i) => {
            const Art = stepArt[i];
            return (
              <li key={step.number}>
                <Art className="b4-steps__art" />
                <span className="b4-steps__num" aria-hidden="true">
                  {step.number}
                </span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            );
          })}
        </ol>
        <p className="b4-process__closing">{process.closing}</p>
      </div>
    </section>
  );
}

/* ---------------- o mnie ---------------- */

function About() {
  const [first, ...more] = about.paragraphs;
  const name = brand.person;
  const [beforeName, afterName] = first.split(name);
  return (
    <section className="b4-about" id="o-mnie" aria-labelledby="b4-about-title">
      <div className="b4-wrap b4-about__grid">
        <figure className="b4-about__photo">
          <img src={photos.desk.src} alt={photos.desk.alt} width={photos.desk.width} height={photos.desk.height} loading="lazy" />
        </figure>
        <div className="b4-about__text">
          <p className="b4-kicker">{about.eyebrow}</p>
          <h2 id="b4-about-title">{about.title}</h2>
          <p>
            {beforeName}
            <strong>{name}</strong>
            {afterName}
          </p>
          {more.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <p className="b4-about__statement">{about.statement}</p>
        </div>
        <ul className="b4-stats" aria-label="Doświadczenie w liczbach">
          {stats.map((s) => (
            <li key={s.label}>
              <span className="b4-stats__line">
                <strong>{s.value}</strong> <em>{s.label}</em>
              </span>
              <span className="b4-stats__hint">{s.hint}</span>
            </li>
          ))}
        </ul>
        <div className="b4-about__cta">
          <button type="button" className="b4-btn b4-btn--ghost" onClick={openContact}>
            {about.cta}
          </button>
        </div>
      </div>
    </section>
  );
}

/* ---------------- dla kogo + co zyskujesz ---------------- */

function ForWhom() {
  return (
    <section className="b4-forwhom" aria-labelledby="b4-forwhom-title">
      <div className="b4-wrap">
        <div className="b4-split">
          <header className="b4-head">
            <p className="b4-kicker">{forWhom.eyebrow}</p>
            <h2 id="b4-forwhom-title">{forWhom.title}</h2>
            <p className="b4-lede">{forWhom.lede}</p>
          </header>
          <ul className="b4-rows">
            {forWhom.situations.map((s) => (
              <li key={s.title}>
                <p className="b4-rows__tag">{s.eyebrow}</p>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="b4-callout">
          <p className="b4-callout__title">{forWhom.callout.title}</p>
          <p>{forWhom.callout.text}</p>
        </div>
        <div className="b4-benefits">
          <h2 className="b4-benefits__title">{benefits.title}</h2>
          <ul>
            {benefits.items.map((b) => (
              <li key={b.title}>
                <PlumMark />
                <h3>{b.title}</h3>
                <p>{b.description}</p>
              </li>
            ))}
          </ul>
          <p className="b4-benefits__closing">{benefits.closing}</p>
        </div>
      </div>
    </section>
  );
}

/* ---------------- kontakt + stopka ---------------- */

function Contact({ sectionRef }: { sectionRef: RefObject<HTMLElement> }) {
  return (
    <section className="b4-contact" id="kontakt" ref={sectionRef} aria-labelledby="b4-contact-title">
      <div className="b4-wrap b4-contact__grid">
        <Teacups className="b4-contact__art" />
        <div className="b4-contact__text">
          <p className="b4-kicker">{contact.eyebrow}</p>
          <h2 id="b4-contact-title">{contact.title}</h2>
          <p className="b4-contact__lede">{contact.lede}</p>
          <button type="button" className="b4-btn b4-btn--apricot" onClick={openContact}>
            {contact.cta}
          </button>
          <p className="b4-note">{contact.note}</p>
        </div>
      </div>
    </section>
  );
}

function Footer({ footerRef }: { footerRef: RefObject<HTMLElement> }) {
  return (
    <footer className="b4-footer" ref={footerRef}>
      <div className="b4-wrap">
        <div className="b4-footer__top">
          <a href="#top" className="b4-brand" aria-label={`${brand.name} – na górę strony`}>
            <img src={brand.logoNav} alt="" width={48} height={48} className="b4-brand__logo" />
            <span className="b4-brand__name">
              {brand.name}
              <small>{brand.role}</small>
            </span>
          </a>
          <a className="b4-link" href={brand.linkedin} rel="noopener noreferrer" target="_blank">
            LinkedIn
          </a>
        </div>
        <div className="b4-footer__certs">
          <h2>{certificates.title}</h2>
          <p>{certificates.lede}</p>
          <ul className="b4-footer__certlist">
            {certificates.items.map((c) => (
              <li key={c.label}>
                <a href={c.href}>{c.label}</a>
              </li>
            ))}
          </ul>
          <ul className="b4-footer__badges">
            {certificates.badges.map((b) => (
              <li key={b.alt}>
                <img src={b.src} alt={b.alt} width={500} height={500} loading="lazy" />
              </li>
            ))}
          </ul>
        </div>
        <div className="b4-footer__bottom">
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

function StickyCta({ show }: { show: boolean }) {
  return (
    <div className={`b4-sticky${show ? " is-on" : ""}`} aria-hidden={!show}>
      <button type="button" className="b4-btn b4-btn--float" onClick={openContact} tabIndex={show ? 0 : -1}>
        <span className="b4-sticky__long">{cta.primaryAlt}</span>
        <span className="b4-sticky__short">{cta.nav}</span>
      </button>
    </div>
  );
}

/* ---------------- strona ---------------- */

export default function SliwkowySad() {
  const heroCtaRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const [pastHero, setPastHero] = useState(false);
  const [atContact, setAtContact] = useState(false);
  const [atFooter, setAtFooter] = useState(false);

  useEffect(() => {
    const h = heroCtaRef.current;
    const c = contactRef.current;
    const f = footerRef.current;
    if (!h || !c || !f) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === h) setPastHero(!e.isIntersecting && e.boundingClientRect.top < 0);
        if (e.target === c) setAtContact(e.isIntersecting);
        if (e.target === f) setAtFooter(e.isIntersecting);
      }
    });
    [h, c, f].forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="b4">
      <a className="b4-skip" href="#b4-main">
        Przejdź do treści
      </a>
      <Nav />
      <main id="b4-main">
        <Hero ctaRef={heroCtaRef} />
        <References />
        <CaseStudy />
        <Problem />
        <Services />
        <Process />
        <About />
        <ForWhom />
        <Contact sectionRef={contactRef} />
      </main>
      <Footer footerRef={footerRef} />
      <StickyCta show={pastHero && !atContact && !atFooter} />
    </div>
  );
}
