/**
 * r2 · a3 · „Arkusze”
 * Kartki dokumentu strategii na pełnych polach fioletu. Jeden ekran = jedna myśl,
 * wielka szeroka typografia. Ślady pióra rysują się w rytmie przewijania
 * (przy ograniczonym ruchu są od razu narysowane).
 */
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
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
/* Ślady pióra sterowane przewijaniem                                    */
/* ------------------------------------------------------------------ */

type Offset = ["start end" | "start 95%" | "start 90%" | "start 85%" | "start 80%", "start 50%" | "start 45%" | "start 40%" | "start 30%" | "start 60%" | "center center"];

function Mark({
  paths,
  viewBox,
  className = "",
  offset = ["start 85%", "start 40%"],
  stretch = true,
}: {
  paths: string[];
  viewBox: string;
  className?: string;
  offset?: Offset;
  stretch?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset });
  // pióro rysuje się razem z przewijaniem w dół, ale raz narysowany ślad zostaje
  const drawn = useMotionValue(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (v > drawn.get()) drawn.set(v);
  });
  useEffect(() => {
    const v = scrollYProgress.get();
    if (v > drawn.get()) drawn.set(v);
  }, [scrollYProgress, drawn]);
  return (
    <span ref={ref} className={`mark ${className}`} aria-hidden="true">
      <svg viewBox={viewBox} preserveAspectRatio={stretch ? "none" : "xMidYMid meet"}>
        {paths.map((d, i) => (
          <MarkPath key={d} d={d} index={i} count={paths.length} progress={drawn} still={!!reduce} />
        ))}
      </svg>
    </span>
  );
}

function MarkPath({ d, index, count, progress, still }: { d: string; index: number; count: number; progress: MotionValue<number>; still: boolean }) {
  // kolejne kreski (np. grot strzałki) rysują się po poprzednich
  const start = count === 1 ? 0 : index === 0 ? 0 : 0.8;
  const end = count === 1 ? 1 : index === 0 ? 0.8 : 1;
  const len = useTransform(progress, [start, end], [0, 1]);
  const opacity = useTransform(len, (v) => (v > 0.01 ? 1 : 0));
  return <motion.path d={d} style={still ? { pathLength: 1 } : { pathLength: len, opacity }} />;
}

const LOOP = "M72 7 C 30 1, 3 20, 6 42 C 9 67, 47 77, 80 72 C 110 67, 119 46, 112 28 C 105 11, 79 4, 50 9";
const TICK = "M3 14 C 7 17, 10 21, 13 25 C 18 15, 25 7, 37 2";
const QUERY = ["M6 12 C 5 3, 24 1, 24 11 C 24 19, 14 19, 15 28", "M15 36 l 0.6 0.9"];
const UNDER = "M3 9 C 80 3, 200 13, 397 5";
const STRIKE = "M3 13 C 60 9, 120 14, 200 9 S 330 10, 397 6";

/* ------------------------------------------------------------------ */

function useFloatingCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const watched = Array.from(document.querySelectorAll(".a3 [data-cta-stop]"));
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

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <a className="nav__brand" href="#top" aria-label={`${brand.name} – początek strony`}>
        <img src={brand.logoNav} alt="" width={36} height={36} />
        <span>{brand.name}</span>
      </a>
      <button className="nav__toggle" aria-expanded={open} aria-controls="a3-menu" onClick={() => setOpen((v) => !v)}>
        {open ? "Zamknij" : "Menu"}
      </button>
      <nav id="a3-menu" className={`nav__menu${open ? " is-open" : ""}`} aria-label="Główna">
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
        <button className="btn btn--white btn--small" onClick={openContact}>
          {cta.nav}
        </button>
      </nav>
    </header>
  );
}

function Hero() {
  const [first, ...struck] = hero.titleLead.replace(/\.$/, "").split(" ");
  return (
    <section className="plane plane--uv plane--hero" id="top" aria-labelledby="a3-hero-title">
      <div className="sheet sheet--hero">
        <h1 id="a3-hero-title" className="hero__title">
          <span className="hero__lead">
            {first}{" "}
            {struck.map((w, i) => (
              <span key={w}>
                <span className="strike">
                  {w}
                  <svg viewBox="0 0 400 20" preserveAspectRatio="none" aria-hidden="true">
                    <path d={STRIKE} pathLength={1} style={{ animationDelay: `${500 + i * 300}ms` }} />
                  </svg>
                </span>
                {i < struck.length - 1 ? " " : "."}
              </span>
            ))}
          </span>{" "}
          <span className="hero__accent">{hero.titleAccent}</span>
        </h1>
        <div className="hero__act" data-cta-stop>
          <button className="btn btn--uv" onClick={openContact}>
            {hero.cta}
          </button>
          <p className="hero__note">{hero.note}</p>
        </div>
      </div>
    </section>
  );
}

function References() {
  return (
    <section className="plane plane--lilac" aria-labelledby="a3-refs-title">
      <div className="refs">
        <h2 id="a3-refs-title" className="giant giant--deep">
          Referencje
        </h2>
        <ul className="refs__fan">
          {references.map((r, i) => (
            <li key={r.id} className={`sheet ref ref--${i}`}>
              <Mark className="ref__tick" paths={[TICK]} viewBox="0 0 40 28" offset={["start 90%", "start 50%"]} />
              <blockquote>
                <p>„{r.quote}”</p>
              </blockquote>
              <div className="ref__who">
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

function CaseStudy() {
  const results = caseStudy.results.slice(1);
  return (
    <section className="plane plane--deep" id="case" aria-labelledby="a3-case-title">
      <div className="case">
        <p className="case__meta">Case study, {caseStudy.period}</p>
        <div className="case__jump" aria-hidden="true">
          <span className="case__from">443</span>
          <Mark className="case__arrow" paths={["M10 60 C 80 0, 200 -6, 288 40", "M262 22 L 290 42 L 258 52"]} viewBox="0 0 300 70" offset={["start 85%", "start 40%"]} />
          <span className="case__to">1830</span>
        </div>
        <h2 id="a3-case-title" className="case__title">
          {caseStudy.results[0].label}
        </h2>
        <div className="sheet sheet--case">
          <p className="case__lead">{caseStudy.title}</p>
          <dl className="case__results">
            {results.map((r, i) => (
              <div key={r.value}>
                <dt>
                  <span className="ringable">
                    {r.value}
                    {i === 0 && <Mark className="ring" paths={[LOOP]} viewBox="0 0 120 80" offset={["start 90%", "start 50%"]} />}
                  </span>
                </dt>
                <dd>{r.label}</dd>
              </div>
            ))}
          </dl>
          <a className="link" href={caseStudyHref}>
            Czytaj całe case study
          </a>
        </div>
      </div>
    </section>
  );
}

function About() {
  const [firstP] = about.paragraphs;
  const nameAt = firstP.indexOf(brand.person);
  return (
    <section className="plane plane--uv" id="o-mnie" aria-labelledby="a3-about-title">
      <div className="about">
        <ul className="stats">
          {stats.map((s) => (
            <li key={s.value}>
              <span className="stats__v">
                {s.value}
                <Mark className="ring ring--white" paths={[LOOP]} viewBox="0 0 120 80" offset={["start 85%", "start 45%"]} />
              </span>
              <span className="stats__l">{s.label}</span>
              <span className="stats__h">{s.hint}</span>
            </li>
          ))}
        </ul>
        <div className="about__card">
          <figure className="sheet sheet--photo">
            <img src={photos.about.src} alt={photos.about.alt} width={photos.about.width} height={photos.about.height} loading="lazy" />
          </figure>
          <div className="about__text">
            <h2 id="a3-about-title" className="big">
              {about.title}
            </h2>
            <p>
              {firstP.slice(0, nameAt)}
              <strong>{brand.person}</strong>
              {firstP.slice(nameAt + brand.person.length)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Problem() {
  return (
    <section className="plane plane--lilac" aria-labelledby="a3-problem-title">
      <div className="sheet sheet--wide">
        <h2 id="a3-problem-title" className="big big--ink">
          {problem.title}
        </h2>
        <ul className="queries">
          {problem.items.map((p) => (
            <li key={p.title}>
              <Mark className="query" paths={QUERY} viewBox="0 0 30 40" stretch={false} offset={["start 90%", "start 50%"]} />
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
    <section className="plane plane--deep" id="uslugi" aria-labelledby="a3-services-title">
      <div className="services">
        <h2 id="a3-services-title" className="big">
          {services.title}
        </h2>
        <ol className="svc">
          {services.items.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </li>
          ))}
        </ol>
        <p className="services__closing">{services.closing}</p>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="plane plane--uv" id="jak-pracuje" aria-labelledby="a3-process-title">
      <div className="process">
        <h2 id="a3-process-title" className="big">
          {process.title}
        </h2>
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
        <Mark className="loopback" paths={["M970 8 C 995 60, 900 74, 500 70 C 140 66, 40 62, 28 18", "M10 36 L 28 12 L 48 34"]} viewBox="0 0 1000 80" offset={["start 95%", "start 50%"]} />
        <p className="process__closing">{process.closing}</p>
      </div>
    </section>
  );
}

function Benefits() {
  const closing = benefits.closing;
  const target = "robieniu wszystkiego";
  const at = closing.indexOf(target);
  const firstSentenceEnd = closing.indexOf(".") + 1;
  return (
    <section className="plane plane--lilac" aria-labelledby="a3-benefits-title">
      <div className="sheet sheet--wide">
        <h2 id="a3-benefits-title" className="big big--ink benefits__claim">
          {at > 0 ? (
            <>
              {closing.slice(0, at)}
              {target.split(" ").map((w, i, all) => (
                <span key={w}>
                  <span className="strike-scroll">
                    {w}
                    <Mark className="strike-mark" paths={[STRIKE]} viewBox="0 0 400 20" offset={["start 80%", "start 45%"]} />
                  </span>
                  {i < all.length - 1 ? " " : ""}
                </span>
              ))}
              {closing.slice(at + target.length, firstSentenceEnd)}
            </>
          ) : (
            closing.slice(0, firstSentenceEnd)
          )}
        </h2>
        <p className="benefits__rest">{closing.slice(firstSentenceEnd).trim()}</p>
        <ul className="gains">
          {benefits.items.map((b) => (
            <li key={b.title}>
              <Mark className="tick" paths={[TICK]} viewBox="0 0 40 28" stretch={false} offset={["start 90%", "start 60%"]} />
              <h3>{b.title}</h3>
              <p>{b.description}</p>
            </li>
          ))}
        </ul>
        <div className="who">
          <h3 className="who__t">{forWhom.title}</h3>
          <ul>
            {forWhom.situations.map((s) => (
              <li key={s.title}>{s.title}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="plane plane--uv plane--contact" id="kontakt" aria-labelledby="a3-contact-title" data-cta-stop>
      <div className="contact">
        <h2 id="a3-contact-title" className="giant">
          {contact.title}
        </h2>
        <p className="contact__lede">{contact.lede}</p>
        <button className="btn btn--white btn--big" onClick={openContact}>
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
      <div className="foot__in">
        <div>
          <img className="foot__logo" src={brand.logo} alt={brand.name} width={64} height={64} loading="lazy" />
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

export default function Arkusze() {
  const showCta = useFloatingCta();
  return (
    <div className="a3">
      <a className="skip" href="#main">
        Przejdź do treści
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <References />
        <CaseStudy />
        <About />
        <Problem />
        <Services />
        <Process />
        <Benefits />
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
