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

const leadWords = hero.titleLead.replace(/\.$/, "").split(" "); // Mniej, przypadkowych, działań
const accentWords = hero.titleAccent.replace(/\.$/, "").split(" "); // Więcej, dobrych, decyzji, marketingowych

function useFloatingCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const watched = Array.from(document.querySelectorAll(".a7 [data-cta-stop]"));
    const seen = new Map<Element, boolean>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => seen.set(e.target, e.isIntersecting));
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

/** Litera chaosu: lekko rozchwiana, przy przewijaniu odlatuje i znika. */
function ChaosLetter({ ch, i, p }: { ch: string; i: number; p: MotionValue<number> }) {
  const jx = (rnd(i, 1) - 0.5) * 1.2;
  const jy = (rnd(i, 2) - 0.5) * 2.4;
  const jr = (rnd(i, 3) - 0.5) * 22;
  const fx = (rnd(i, 4) - 0.5) * 90;
  const fy = -30 - rnd(i, 5) * 70;
  const fr = (rnd(i, 6) - 0.5) * 220;
  const x = useTransform(p, [0, 0.42], [`${jx}vw`, `${fx}vw`]);
  const y = useTransform(p, [0, 0.42], [`${jy}vh`, `${fy}vh`]);
  const rotate = useTransform(p, [0, 0.42], [jr, fr]);
  const opacity = useTransform(p, [0.12, 0.4], [1, 0]);
  return (
    <motion.span className="ltr" style={{ x, y, rotate, opacity }}>
      {ch}
    </motion.span>
  );
}

/** Litera porządku: przylatuje z rozsypki i siada na swoim miejscu. */
function OrderLetter({ ch, i, p }: { ch: string; i: number; p: MotionValue<number> }) {
  const sx = (rnd(i, 7) - 0.5) * 100;
  const sy = (rnd(i, 8) - 0.5) * 110;
  const sr = (rnd(i, 9) - 0.5) * 240;
  const t0 = 0.3 + rnd(i, 10) * 0.12;
  const t1 = t0 + 0.28;
  const x = useTransform(p, [t0, t1], [`${sx}vw`, "0vw"]);
  const y = useTransform(p, [t0, t1], [`${sy}vh`, "0vh"]);
  const rotate = useTransform(p, [t0, t1], [sr, 0]);
  const opacity = useTransform(p, [t0, t0 + 0.12], [0, 1]);
  return (
    <motion.span className="ltr" style={{ x, y, rotate, opacity }}>
      {ch}
    </motion.span>
  );
}

function Letters({ word, kind, p, seed }: { word: string; kind: "chaos" | "order"; p: MotionValue<number>; seed: number }) {
  const L = kind === "chaos" ? ChaosLetter : OrderLetter;
  return (
    <span className="word">
      {Array.from(word).map((ch, i) => (
        <L key={`${ch}${i}`} ch={ch} i={seed + i} p={p} />
      ))}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

function KineticHero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const bg = useTransform(p, [0.1, 0.62], ["#170838", "#4f1ad6"]);
  const fadeOld = useTransform(p, [0.12, 0.3], [1, 0]);
  const fadeNew = useTransform(p, [0.3, 0.46], [0, 1]);
  const riseNew = useTransform(p, [0.3, 0.46], ["3vh", "0vh"]);
  const lastX = useTransform(p, [0.5, 0.82], ["70vw", "0vw"]);
  const lastO = useTransform(p, [0.5, 0.62], [0, 1]);
  const lastW = useTransform(p, [0.5, 0.86], [50, 100]);
  const lastWdth = useTransform(lastW, (v) => `"wdth" ${v}`);
  const hint = useTransform(p, [0, 0.12], [1, 0]);

  const [, chaos, chaos2] = leadWords;
  const [newFirst, ...newRest] = accentWords;
  const last = newRest[newRest.length - 1];
  const middle = newRest.slice(0, -1);

  return (
    <section ref={ref} className={`kh${reduce ? " kh--still" : ""}`} id="top" aria-labelledby="a7-title">
      <h1 id="a7-title" className="sr-only">
        {hero.titleLead} {hero.titleAccent}
      </h1>
      <motion.div className="kh__stage" style={reduce ? undefined : { backgroundColor: bg }}>
        {reduce ? (
          <div className="kh__type kh__type--still" aria-hidden="true">
            <p className="kh__old">
              <s>{hero.titleLead}</s>
            </p>
            <p className="row row--1">{newFirst}</p>
            <p className="row row--2">{middle.join(" ")}</p>
            <p className="row row--3">{last}.</p>
          </div>
        ) : (
          <div className="kh__type" aria-hidden="true">
            <div className="row row--1 stack">
              <motion.span className="layer" style={{ opacity: fadeOld }}>
                {leadWords[0]}
              </motion.span>
              <motion.span className="layer" style={{ opacity: fadeNew, y: riseNew }}>
                {newFirst}
              </motion.span>
            </div>
            <div className="row row--2 stack">
              <span className="layer layer--chaos">
                <Letters word={chaos} kind="chaos" p={p} seed={1} />
              </span>
              <span className="layer">
                {middle.map((w, wi) => (
                  <span key={w}>
                    <Letters word={w} kind="order" p={p} seed={40 + wi * 20} />
                    {wi < middle.length - 1 ? " " : ""}
                  </span>
                ))}
              </span>
            </div>
            <div className="row row--3 stack">
              <span className="layer layer--chaos">
                <Letters word={`${chaos2}.`} kind="chaos" p={p} seed={20} />
              </span>
              <motion.span className="layer" style={{ x: lastX, opacity: lastO, fontVariationSettings: lastWdth }}>
                {last}.
              </motion.span>
            </div>
          </div>
        )}
        <div className="kh__act" data-cta-stop>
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
    <section className="plane plane--night plane--contact" id="kontakt" aria-labelledby="a7-contact-title" data-cta-stop>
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
