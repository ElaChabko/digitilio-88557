/**
 * d1 „Ultramaryna” – szwajcarski porządek, jedna ultramaryna, duży grotesk.
 * Pomysł interakcji: od sytuacji do zakresu. Kropki ze znaku Digitilio przechodzą
 * z „przypadkowych działań” w trzy poziomy priorytetów, a selektor sytuacji
 * (zdania „Gdy…” z opisów usług) pokazuje właściwy zakres współpracy.
 */
import "@lab/kit/tailwind.css";
import "./style.css";

import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Menu } from "lucide-react";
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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

/* ------------------------------------------------------------------ */
/* Pomocnicze                                                          */
/* ------------------------------------------------------------------ */

/** Opis usługi zaczyna się zdaniem „Gdy …” – to jest sytuacja; reszta to zakres. */
const splitService = (text: string) => {
  const i = text.indexOf(". ");
  return i === -1 ? { situation: text, scope: "" } : { situation: text.slice(0, i + 1), scope: text.slice(i + 2) };
};

function Cta({ label, invert = false }: { label: string; invert?: boolean }) {
  return (
    <button type="button" className={invert ? "d1-btn d1-btn--invert" : "d1-btn"} onClick={openContact}>
      {label}
    </button>
  );
}

function Logo() {
  return (
    <a href="#top" className="d1-logo" aria-label="Digitilio – początek strony">
      <img src={brand.logoNav} alt="" width={40} height={40} />
      <span>{brand.name}</span>
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* Pole kropek: przypadkowe działania -> znak Digitilio                 */
/* ------------------------------------------------------------------ */

/** Środki i promienie kropek pierścienia ze znaku Digitilio (logo.png, układ 1080×1080). */
const MARK: [number, number, number][] = [
  [612, 202, 11], [469, 253, 52], [669, 221, 18], [737, 266, 26], [353, 278, 38], [589, 278, 38],
  [264, 344, 27], [673, 344, 26], [803, 356, 38], [466, 340, 11], [409, 351, 18], [341, 402, 26],
  [219, 412, 18], [725, 412, 18], [737, 676, 26], [859, 666, 18], [878, 610, 10], [275, 722, 38],
  [405, 735, 26], [814, 735, 27], [669, 727, 18], [612, 738, 11], [489, 800, 38], [725, 800, 38],
  [609, 825, 52], [341, 812, 26], [409, 857, 18], [466, 876, 11],
];
/** Dodatkowe drobne kropki – znikają, gdy z przypadkowych działań zostają decyzje. */
const NOISE = 18;

type Dot = { keep: boolean; r: number; ox: number; oy: number; cx: number; cy: number; cr: number };

const buildDots = (): Dot[] => {
  let seed = 23;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const scatter = () => ({ cx: 200 + rand() * 680, cy: 190 + rand() * 700 });
  const kept: Dot[] = MARK.map(([x, y, r]) => ({ keep: true, r, ox: x, oy: y, cr: Math.max(9, r * 0.8), ...scatter() }));
  const noise: Dot[] = Array.from({ length: NOISE }, () => {
    const s = scatter();
    return { keep: false, r: 0, ox: s.cx, oy: s.cy, cr: 8 + rand() * 22, ...s };
  });
  // przeplatamy, żeby w chaosie nie było widać, które zostaną
  return kept.flatMap((d, i) => (noise[i] ? [d, noise[i]] : [d]));
};

function DotField() {
  const reduce = useReducedMotion();
  const dots = useMemo(buildDots, []);
  const [mode, setMode] = useState<"chaos" | "order">(reduce ? "order" : "chaos");

  useEffect(() => {
    if (reduce) return;
    const t = window.setTimeout(() => setMode("order"), 1000);
    return () => window.clearTimeout(t);
  }, [reduce]);

  const order = mode === "order";

  return (
    <figure className="d1-field" data-mode={mode}>
      <svg viewBox="170 160 740 760" role="img" aria-labelledby="d1-field-title">
        <title id="d1-field-title">
          {order ? "Kropki ułożone w znak Digitilio" : "Rozrzucone kropki: przypadkowe działania"}
        </title>
        {dots.map((d, i) => (
          <motion.circle
            key={i}
            className={d.keep ? "d1-dot" : "d1-dot d1-dot--noise"}
            initial={false}
            animate={{
              cx: order ? d.ox : d.cx,
              cy: order ? d.oy : d.cy,
              r: order ? d.r : d.cr,
              opacity: order && !d.keep ? 0 : 1,
            }}
            transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 60, damping: 15, delay: (i % 9) * 0.035 }}
          />
        ))}
        <text x="548" y="600" textAnchor="middle" className="d1-field__word">
          digitilio
        </text>
      </svg>
      <figcaption>
        <ToggleGroup
          type="single"
          value={mode}
          onValueChange={(v) => v && setMode(v as "chaos" | "order")}
          className="d1-switch"
          aria-label="Pokaż stan"
        >
          <ToggleGroupItem value="chaos" className="d1-switch__item">
            Przypadkowe działania
          </ToggleGroupItem>
          <ToggleGroupItem value="order" className="d1-switch__item">
            Dobre decyzje
          </ToggleGroupItem>
        </ToggleGroup>
      </figcaption>
    </figure>
  );
}

/** Znak z kropek w stanie końcowym (bez animacji). */
function StaticMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="170 160 740 760" aria-hidden="true">
      {MARK.map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
      ))}
      <text x="548" y="600" textAnchor="middle" className="d1-field__word">
        digitilio
      </text>
    </svg>
  );
}

/** Mały ślad znaku: trzy kropki malejące, jak na obwodzie logo. */
function DotTrail({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 40" aria-hidden="true">
      <circle cx="20" cy="20" r="18" />
      <circle cx="62" cy="20" r="11" />
      <circle cx="94" cy="20" r="6" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Nawigacja                                                           */
/* ------------------------------------------------------------------ */

function Header() {
  return (
    <header className="d1-header">
      <div className="d1-wrap d1-header__in">
        <Logo />
        <nav aria-label="Główna" className="d1-nav">
          {nav.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
          <a href={languageLink.href} lang="en" aria-label="English version">
            {languageLink.label}
          </a>
        </nav>
        <button type="button" className="d1-btn d1-btn--small d1-header__cta" onClick={openContact}>
          {cta.nav}
        </button>
        <Sheet>
          <SheetTrigger className="d1-burger" aria-label="Menu">
            <Menu aria-hidden="true" />
          </SheetTrigger>
          <SheetContent side="right" className="d1-sheet">
            <SheetTitle className="d1-sheet__title">Menu</SheetTitle>
            <nav aria-label="Menu mobilne" className="d1-sheet__nav">
              {nav.map((n) => (
                <SheetClose asChild key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </SheetClose>
              ))}
              <a href={languageLink.href} lang="en">
                English
              </a>
            </nav>
            <Cta label={cta.nav} />
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Selektor: od sytuacji do zakresu                                     */
/* ------------------------------------------------------------------ */

const UNSURE = "nie-wiem";

function SituationSelector() {
  const options = services.items.map((s) => ({ ...s, ...splitService(s.description) }));
  const [value, setValue] = useState(options[0].number);
  const active = options.find((o) => o.number === value);
  const [closingQ, closingA] = services.closing.split("? ");

  return (
    <div className="d1-selector">
      <div className="d1-selector__ask">
        <p className="d1-selector__label" id="d1-sit-label">
          W jakiej sytuacji jesteś?
        </p>
        <RadioGroup value={value} onValueChange={setValue} aria-labelledby="d1-sit-label" className="d1-options">
          {options.map((o) => (
            <label key={o.number} className="d1-option" data-checked={value === o.number || undefined}>
              <RadioGroupItem value={o.number} className="d1-radio" />
              <span>{o.situation}</span>
            </label>
          ))}
          <label className="d1-option d1-option--unsure" data-checked={value === UNSURE || undefined}>
            <RadioGroupItem value={UNSURE} className="d1-radio" />
            <span>{closingQ}?</span>
          </label>
        </RadioGroup>
      </div>

      <motion.div
        key={value}
        className="d1-answer"
        aria-live="polite"
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        {active ? (
          <>
            <p className="d1-answer__kicker">Zakres {active.number} z 04</p>
            <h3 className="d1-answer__title">{active.title}</h3>
            {active.scope && <p className="d1-answer__text">{active.scope}</p>}
            <p className="d1-answer__note">{services.lede}</p>
          </>
        ) : (
          <>
            <p className="d1-answer__kicker">Od tego zaczynamy</p>
            <h3 className="d1-answer__title">{closingA}</h3>
            <p className="d1-answer__note">{contact.lede}</p>
          </>
        )}
        <div className="d1-answer__cta">
          <Cta label={cta.primaryAlt} />
          <span>{cta.noteShort}</span>
        </div>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Proces jako stepper                                                 */
/* ------------------------------------------------------------------ */

function ProcessStepper() {
  const [step, setStep] = useState(process.steps[0].number);
  const index = process.steps.findIndex((s) => s.number === step);
  const next = process.steps[index + 1];

  return (
    <Tabs value={step} onValueChange={setStep} className="d1-steps">
      <TabsList className="d1-steps__rail" aria-label="Kroki współpracy">
        <span className="d1-steps__track" aria-hidden="true">
          <span style={{ transform: `scaleX(${index / (process.steps.length - 1)})` }} />
        </span>
        {process.steps.map((s, i) => (
          <TabsTrigger key={s.number} value={s.number} className="d1-steps__tab" data-done={i < index || undefined}>
            <span className="d1-steps__node" aria-hidden="true" />
            <span className="d1-steps__num">Krok {i + 1}</span>
            <span className="d1-steps__name">{s.title}</span>
          </TabsTrigger>
        ))}
      </TabsList>
      {process.steps.map((s, i) => (
        <TabsContent key={s.number} value={s.number} className="d1-steps__panel">
          <span className="d1-steps__big" aria-hidden="true">
            {s.number}
          </span>
          <div>
            <h3>{s.title}</h3>
            <p>{s.description}</p>
            {next && i === index ? (
              <button type="button" className="d1-link-btn" onClick={() => setStep(next.number)}>
                Następny krok: {next.title}
              </button>
            ) : (
              <p className="d1-steps__closing">{process.closing}</p>
            )}
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}

/* ------------------------------------------------------------------ */
/* Strona                                                              */
/* ------------------------------------------------------------------ */

export default function Ultramaryna() {
  const [firstAbout, ...restAbout] = about.paragraphs;
  const [nameLead, nameRest] = firstAbout.split(brand.person);

  return (
    <div className="d1" id="top">
      <a href="#main" className="d1-skip">
        Przejdź do treści
      </a>
      <Header />

      <main id="main">
        {/* HERO */}
        <section className="d1-hero" aria-labelledby="d1-hero-title">
          <div className="d1-wrap d1-hero__grid">
            <div className="d1-hero__copy">
              <h1 id="d1-hero-title" className="d1-hero__title">
                <span className="d1-hero__lead">{hero.titleLead}</span>
                <span className="d1-hero__accent">{hero.titleAccent}</span>
              </h1>
              <p className="d1-hero__lede">{hero.lede}</p>
              <div className="d1-hero__cta">
                <Cta label={hero.cta} />
                <span className="d1-note">{hero.note}</span>
              </div>
              <div className="d1-hero__who">
                <img src={photos.portrait.src} alt="" width={56} height={56} />
                <p>
                  <strong>{brand.person}</strong>
                  <span>{brand.role}</span>
                </p>
              </div>
            </div>
            <DotField />
          </div>
        </section>

        {/* PROBLEM */}
        <section className="d1-section d1-problem" aria-labelledby="d1-problem-title">
          <div className="d1-wrap d1-split">
            <div className="d1-split__head">
              <p className="d1-kicker">{problem.eyebrow}</p>
              <h2 id="d1-problem-title" className="d1-h2">
                {problem.title}
              </h2>
              <p className="d1-lede">{problem.lede}</p>
            </div>
            <ul className="d1-problem__list">
              {problem.items.map((p) => (
                <li key={p.number}>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* USŁUGI – SELEKTOR */}
        <section className="d1-section d1-services" id="uslugi" aria-labelledby="d1-services-title">
          <div className="d1-wrap">
            <div className="d1-section__head">
              <p className="d1-kicker">{services.eyebrow}</p>
              <h2 id="d1-services-title" className="d1-h2">
                {services.title}
              </h2>
            </div>
            <SituationSelector />
          </div>
        </section>

        {/* PROCES */}
        <section className="d1-section d1-process" id="jak-pracuje" aria-labelledby="d1-process-title">
          <div className="d1-wrap">
            <div className="d1-split d1-split--head">
              <div>
                <p className="d1-kicker">{process.eyebrow}</p>
                <h2 id="d1-process-title" className="d1-h2">
                  {process.title}
                </h2>
              </div>
              <p className="d1-lede">{process.lede}</p>
            </div>
            <ProcessStepper />
          </div>
        </section>

        {/* DOWODY */}
        <section className="d1-section d1-proof" aria-labelledby="d1-proof-title">
          <div className="d1-wrap">
            <h2 id="d1-proof-title" className="d1-h2 d1-h2--small">
              Referencje i case study
            </h2>
            <div className="d1-proof__grid">
              <article className="d1-case">
                <p className="d1-kicker">Case study</p>
                <p className="d1-case__period">{caseStudy.period}</p>
                <h3>{caseStudy.title}</h3>
                <dl className="d1-case__stats">
                  {caseStudy.results.map((r) => (
                    <div key={r.label}>
                      <dt>{r.label}</dt>
                      <dd>{r.value}</dd>
                    </div>
                  ))}
                </dl>
                <a href={caseStudyHref} className="d1-text-link">
                  Przeczytaj case study
                </a>
              </article>
              <ul className="d1-quotes">
                {references.map((r) => (
                  <li key={r.id}>
                    <blockquote>
                      <p>„{r.quote}”</p>
                    </blockquote>
                    <div className="d1-quotes__who">
                      <span className="d1-quotes__logo">
                        <img src={r.logo} alt={r.company} loading="lazy" />
                      </span>
                      <p>
                        <strong>{r.author}</strong>
                        <span>{r.position}</span>
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* O MNIE */}
        <section className="d1-section d1-about" id="o-mnie" aria-labelledby="d1-about-title">
          <div className="d1-wrap d1-about__grid">
            <div className="d1-about__photo">
              <DotTrail className="d1-about__trail" />
              <img
                src={photos.about.src}
                alt={photos.about.alt}
                width={photos.about.width}
                height={photos.about.height}
                loading="lazy"
              />
            </div>
            <div className="d1-about__copy">
              <p className="d1-kicker">{about.eyebrow}</p>
              <h2 id="d1-about-title" className="d1-h2">
                {about.title}
              </h2>
              <p>
                {nameLead}
                <strong>{brand.person}</strong>
                {nameRest}
              </p>
              {restAbout.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
              <p className="d1-about__statement">{about.statement}</p>
              <dl className="d1-stats">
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
              <Cta label={about.cta} />
            </div>
          </div>
        </section>

        {/* DLA KOGO + CO ZYSKUJESZ */}
        <section className="d1-section d1-fit" aria-labelledby="d1-fit-title">
          <div className="d1-wrap">
            <div className="d1-split d1-split--head">
              <div>
                <p className="d1-kicker">{forWhom.eyebrow}</p>
                <h2 id="d1-fit-title" className="d1-h2">
                  {forWhom.title}
                </h2>
              </div>
              <p className="d1-lede">{forWhom.lede}</p>
            </div>
            <ul className="d1-fit__grid">
              {forWhom.situations.map((s) => (
                <li key={s.title}>
                  <span className="d1-tag">{s.eyebrow}</span>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </li>
              ))}
            </ul>

            <div className="d1-gain">
              <div className="d1-gain__head">
                <p className="d1-kicker">{benefits.eyebrow}</p>
                <h2 className="d1-h2 d1-h2--small">{benefits.title}</h2>
                <p className="d1-lede">{benefits.lede}</p>
              </div>
              <ul className="d1-gain__list">
                {benefits.items.map((b) => (
                  <li key={b.title}>
                    <h3>{b.title}</h3>
                    <p>{b.description}</p>
                  </li>
                ))}
              </ul>
            </div>
            <p className="d1-closing">{benefits.closing}</p>
          </div>
        </section>

        {/* KONTAKT */}
        <section className="d1-contact" aria-labelledby="d1-contact-title">
          <div className="d1-wrap d1-contact__in">
            <StaticMark className="d1-contact__mark" />
            <div>
              <p className="d1-kicker">{contact.eyebrow}</p>
              <h2 id="d1-contact-title" className="d1-contact__title">
                {contact.title}
              </h2>
              <p className="d1-contact__lede">{contact.lede}</p>
              <div className="d1-contact__cta">
                <Cta label={contact.cta} />
                <span>{contact.note}</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="d1-footer">
        <div className="d1-wrap">
          <div className="d1-footer__top">
            <div className="d1-footer__brand">
              <Logo />
              <p>
                {brand.person}, {brand.role}
              </p>
              <a href={brand.linkedin} className="d1-text-link">
                LinkedIn
              </a>
            </div>
            <div className="d1-footer__certs">
              <h2>{certificates.title}</h2>
              <p>{certificates.lede}</p>
              <ul>
                {certificates.items.map((c) => (
                  <li key={c.label}>
                    <a href={c.href}>{c.label}</a>
                  </li>
                ))}
              </ul>
              <div className="d1-badges">
                {certificates.badges.map((b) => (
                  <img key={b.alt} src={b.src} alt={b.alt} width={72} height={72} loading="lazy" />
                ))}
              </div>
            </div>
          </div>
          <div className="d1-footer__bottom">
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
    </div>
  );
}
