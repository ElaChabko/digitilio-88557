/**
 * r2 · a7 · „Przestawienie”
 * Kinetyczna typografia na polach fioletu. Pierwszy ekran jest przypięty: przy
 * przewijaniu litery „przypadkowych działań” rozsypują się, a z rozsypanych liter
 * układają się „dobre decyzje”. Dalej nagłówki rozciągają się w szerokość (oś wdth).
 * Ograniczony ruch: statyczna, gotowa kompozycja.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import "./style.css";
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

/* ------------------------------------------------------------------ */
/* Pomocnicze                                                          */
/* ------------------------------------------------------------------ */

/** Deterministyczny „los” – ten sam układ przy każdym renderze. */
const rnd = (i: number, k: number) => {
  const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
  return v - Math.floor(v);
};


function useFloatingCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const watched = Array.from(document.querySelectorAll(".a7 [data-cta-stop]"));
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
/* Litery w ruchu                                                      */
/* ------------------------------------------------------------------ */

/** Litera „przypadkowych działań”: w spoczynku stoi równo, przy przewijaniu odlatuje i znika. */
function ScatterLetter({ ch, i, p }: { ch: string; i: number; p: MotionValue<number> }) {
  const fx = (rnd(i, 4) - 0.5) * 80;
  const fy = -25 - rnd(i, 5) * 55;
  const fr = (rnd(i, 6) - 0.5) * 200;
  const t0 = 0.04 + rnd(i, 7) * 0.12;
  const x = useTransform(p, [t0, t0 + 0.32], ["0vw", `${fx}vw`]);
  const y = useTransform(p, [t0, t0 + 0.32], ["0vh", `${fy}vh`]);
  const rotate = useTransform(p, [t0, t0 + 0.32], [0, fr]);
  const opacity = useTransform(p, [t0 + 0.08, t0 + 0.3], [1, 0]);
  return (
    <motion.span className="ltr" style={{ x, y, rotate, opacity }}>
      {ch}
    </motion.span>
  );
}

/** Litera obietnicy: przy przewijaniu na moment się rozsuwa i składa z powrotem szerzej. */
function SettleLetter({ ch, i, p }: { ch: string; i: number; p: MotionValue<number> }) {
  const dy = (rnd(i, 8) - 0.5) * 0.5;
  const dr = (rnd(i, 9) - 0.5) * 18;
  const y = useTransform(p, [0.2, 0.4, 0.62], ["0em", `${dy}em`, "0em"]);
  const rotate = useTransform(p, [0.2, 0.4, 0.62], [0, dr, 0]);
  return (
    <motion.span className="ltr" style={{ y, rotate }}>
      {ch}
    </motion.span>
  );
}

function Letters({ word, kind, p, seed }: { word: string; kind: "scatter" | "settle"; p: MotionValue<number>; seed: number }) {
  const L = kind === "scatter" ? ScatterLetter : SettleLetter;
  return (
    <span className="word">
      {Array.from(word).map((ch, i) => (
        <L key={`${ch}${i}`} ch={ch} i={seed + i} p={p} />
      ))}
    </span>
  );
}

function Words({ text, kind, p, seed }: { text: string; kind: "scatter" | "settle"; p: MotionValue<number>; seed: number }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, wi) => (
        <span key={`${w}${wi}`}>
          <Letters word={w} kind={kind} p={p} seed={seed + wi * 17} />
          {wi < words.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

function KineticHero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px)");
    const on = () => setWide(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const bg = useTransform(p, [0, 0.7], ["#5523e2", "#4515c9"]);
  const accentW = useTransform(p, [0.18, 0.7], wide ? [100, 116] : [84, 84]);
  const accentFvs = useTransform(accentW, (v) => `"wdth" ${v}`);
  const accentY = useTransform(p, [0.18, 0.7], ["0vh", wide ? "-6vh" : "-3vh"]);
  const hint = useTransform(p, [0, 0.08], [1, 0]);

  return (
    <section ref={ref} className={`kh${reduce ? " kh--still" : ""}`} id="top" aria-labelledby="a7-title">
      <motion.div className="kh__stage" style={reduce ? undefined : { backgroundColor: bg }}>
        <h1 id="a7-title" className="kh__type">
          <span className="sr-only">
            {hero.titleLead} {hero.titleAccent}
          </span>
          {reduce ? (
            <span aria-hidden="true">
              <span className="kh__lead">
                <s>{hero.titleLead}</s>
              </span>
              <span className="kh__accent">{hero.titleAccent}</span>
            </span>
          ) : (
            <span aria-hidden="true">
              <span className="kh__lead">
                <Words text={hero.titleLead} kind="scatter" p={p} seed={1} />
              </span>
              <motion.span className="kh__accent" style={{ fontVariationSettings: accentFvs, y: accentY }}>
                <Words text={hero.titleAccent} kind="settle" p={p} seed={60} />
              </motion.span>
            </span>
          )}
        </h1>
        <div className="kh__act" data-cta-stop data-cta-hero>
          <button className="btn btn--light" onClick={openContact}>
            {hero.cta}
          </button>
          <p className="kh__note">{hero.note}</p>
        </div>
        {!reduce && (
          <motion.p className="kh__hint" style={{ opacity: hint }} aria-hidden="true">
            przewiń
          </motion.p>
        )}
      </motion.div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Nagłówki rozciągane przewijaniem                                      */
/* ------------------------------------------------------------------ */

function Stretch({ children, id, className = "", from = 62, to = 112 }: { children: ReactNode; id?: string; className?: string; from?: number; to?: number }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 95%", "start 40%"] });
  const w = useTransform(scrollYProgress, [0, 1], [from, to]);
  const fvs = useTransform(w, (v) => `"wdth" ${v}`);
  return (
    <motion.h2 ref={ref} id={id} className={`stretch ${className}`} style={{ fontVariationSettings: reduce ? `"wdth" ${to}` : fvs }}>
      {children}
    </motion.h2>
  );
}

function StretchLine({ children, className = "", from = 50, to = 125, delay = 0 }: { children: ReactNode; className?: string; from?: number; to?: number; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 100%", "start 45%"] });
  const w = useTransform(scrollYProgress, [delay, 1], [from, to]);
  const fvs = useTransform(w, (v) => `"wdth" ${v}`);
  return (
    <motion.span ref={ref} className={className} style={{ fontVariationSettings: reduce ? `"wdth" ${to}` : fvs }}>
      {children}
    </motion.span>
  );
}

/* ------------------------------------------------------------------ */
/* Sekcje                                                              */
/* ------------------------------------------------------------------ */

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <a className="nav__brand" href="#top" aria-label={`${brand.name} – początek strony`}>
        <img src={brand.logoNav} alt="" width={36} height={36} />
        <span>{brand.name}</span>
      </a>
      <button className="nav__toggle" aria-expanded={open} aria-controls="a7-menu" onClick={() => setOpen((v) => !v)}>
        {open ? "Zamknij" : "Menu"}
      </button>
      <nav id="a7-menu" className={`nav__menu${open ? " is-open" : ""}`} aria-label="Główna">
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
        <button className="btn btn--outline" onClick={openContact}>
          {cta.nav}
        </button>
      </nav>
    </header>
  );
}

function References() {
  return (
    <section className="plane plane--lav" aria-labelledby="a7-refs-title">
      <div className="wrap">
        <Stretch id="a7-refs-title" className="h-xl">
          Referencje
        </Stretch>
        <ul className="quotes">
          {references.map((r) => (
            <li key={r.id}>
              <blockquote>
                <p>„{r.quote}”</p>
              </blockquote>
              <div className="quotes__who">
                <img src={r.logo} alt={r.company} loading="lazy" />
                <p>
                  <strong>{r.author}</strong>
                  <br />
                  {r.position}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function CaseNumbers() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 90%", "start 30%"] });
  const shrink = useTransform(scrollYProgress, [0, 1], [125, 55]);
  const grow = useTransform(scrollYProgress, [0, 1], [55, 125]);
  const fShrink = useTransform(shrink, (v) => `"wdth" ${v}`);
  const fGrow = useTransform(grow, (v) => `"wdth" ${v}`);
  const growth = caseStudy.sections.find((s) => s.type === "growth");
  const ig = growth && growth.type === "growth" ? growth.items[1] : null;
  return (
    <section className="plane plane--night" id="case" aria-labelledby="a7-case-title">
      <div className="wrap">
        <p className="case__meta">Case study, {caseStudy.period}</p>
        <div className="case__nums" ref={ref} aria-hidden="true">
          <motion.span className="case__from" style={{ fontVariationSettings: reduce ? `"wdth" 55` : fShrink }}>
            443
          </motion.span>
          <motion.span className="case__to" style={{ fontVariationSettings: reduce ? `"wdth" 125` : fGrow }}>
            1830
          </motion.span>
        </div>
        <h2 id="a7-case-title" className="case__title">
          {caseStudy.title}
        </h2>
        <dl className="case__row">
          {ig && (
            <div>
              <dt>
                {ig.from} → {ig.to}
              </dt>
              <dd>obserwujących, {ig.name}</dd>
            </div>
          )}
          {caseStudy.results.slice(1).map((r) => (
            <div key={r.value}>
              <dt>{r.value}</dt>
              <dd>{r.label}</dd>
            </div>
          ))}
        </dl>
        <a className="link" href={caseStudyHref}>
          Czytaj całe case study
        </a>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="plane plane--volt" id="o-mnie" aria-labelledby="a7-stats-title">
      <div className="wrap">
        <h2 id="a7-stats-title" className="sr-only">
          {brand.person} w liczbach
        </h2>
        <ul className="bigstats">
          {stats.map((s, i) => (
            <li key={s.value}>
              <StretchLine className="bigstats__line" delay={i * 0.1}>
                <span className="bigstats__v">{s.value}</span> {s.label}
              </StretchLine>
              <span className="bigstats__h">{s.hint}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function About() {
  const [firstP, secondP] = about.paragraphs;
  const nameAt = firstP.indexOf(brand.person);
  return (
    <section className="plane plane--paper" aria-labelledby="a7-about-title">
      <div className="wrap about">
        <img className="about__photo" src={photos.about.src} alt={photos.about.alt} width={photos.about.width} height={photos.about.height} loading="lazy" />
        <div className="about__text">
          <Stretch id="a7-about-title" className="h-l">
            {about.title}
          </Stretch>
          <p>
            {firstP.slice(0, nameAt)}
            <strong>{brand.person}</strong>
            {firstP.slice(nameAt + brand.person.length)}
          </p>
          <p>{secondP}</p>
        </div>
        <p className="about__statement">{about.statement}</p>
      </div>
    </section>
  );
}

function Problem() {
  return (
    <section className="plane plane--lav" aria-labelledby="a7-problem-title">
      <div className="wrap">
        <Stretch id="a7-problem-title" className="h-l h-l--wide">
          {problem.title}
        </Stretch>
        <ul className="pairs">
          {problem.items.map((p) => (
            <li key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="plane plane--paper" id="uslugi" aria-labelledby="a7-services-title">
      <div className="wrap">
        <Stretch id="a7-services-title" className="h-l">
          {services.title}
        </Stretch>
        <ul className="svc">
          {services.items.map((s) => (
            <li key={s.title}>
              <StretchLine className="svc__t" from={60} to={110}>
                {s.title}
              </StretchLine>
              <p>{s.description}</p>
            </li>
          ))}
        </ul>
        <p className="aside">{services.closing}</p>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="plane plane--volt" id="jak-pracuje" aria-labelledby="a7-process-title">
      <div className="wrap">
        <Stretch id="a7-process-title" className="h-l">
          {process.title}
        </Stretch>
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
        <p className="steps__closing">{process.closing}</p>
      </div>
    </section>
  );
}

function ForWhom() {
  return (
    <section className="plane plane--paper" aria-labelledby="a7-who-title">
      <div className="wrap">
        <Stretch id="a7-who-title" className="h-l h-l--wide">
          {forWhom.callout.title}
        </Stretch>
        <div className="who">
          <ul className="who__list">
            {forWhom.situations.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </li>
            ))}
          </ul>
          <div className="who__gains">
            <h3>{benefits.title}</h3>
            <ul>
              {benefits.items.map((b) => (
                <li key={b.title}>
                  <strong>{b.title}</strong> {b.description}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="plane plane--volt plane--contact" id="kontakt" aria-labelledby="a7-contact-title" data-cta-stop>
      <div className="wrap contact">
        <Stretch id="a7-contact-title" className="h-xl h-xl--contact" from={60} to={105}>
          {contact.title}
        </Stretch>
        <p className="contact__lede">{contact.lede}</p>
        <button className="btn btn--light btn--big" onClick={openContact}>
          {contact.cta}
        </button>
        <p className="contact__note">{contact.note}</p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="foot" data-cta-stop>
      <div className="wrap foot__in">
        <div>
          <img className="foot__logo" src={brand.logo} alt={brand.name} width={60} height={60} loading="lazy" />
          <p className="foot__who">
            {brand.person}
            <br />
            {brand.role}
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
              <img key={b.alt} src={b.src} alt={b.alt} width={56} height={56} loading="lazy" />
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

export default function Przestawienie() {
  const showCta = useFloatingCta();
  return (
    <div className="a7">
      <a className="skip" href="#main">
        Przejdź do treści
      </a>
      <Nav />
      <main id="main">
        <KineticHero />
        <References />
        <CaseNumbers />
        <Stats />
        <About />
        <Problem />
        <Services />
        <Process />
        <ForWhom />
        <Contact />
      </main>
      <Footer />
      <button className={`float-cta${showCta ? " is-on" : ""}`} onClick={openContact} tabIndex={showCta ? 0 : -1} aria-hidden={!showCta}>
        <span className="float-cta__long">{cta.primaryAlt}</span>
        <span className="float-cta__short">{cta.nav}</span>
      </button>
    </div>
  );
}
