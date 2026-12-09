/**
 * d6 „Od chaosu do planu” – opowieść przewijana.
 * Dwie przypięte narracje: (1) problem i proces jako 36 kropek, które z chaosu układają się
 * w priorytety, plan i pętlę wniosków; (2) case study na fioletowej planszy, której wykres
 * zmienia się z każdym krokiem. Przy prefers-reduced-motion i poniżej 900 px nic nie jest
 * przypięte: każdy krok ma własny statyczny obraz.
 */
import "@lab/kit/tailwind.css";
import "./style.css";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import { FileText, Menu } from "lucide-react";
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
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { afterColon, cs, sentence, useFloatingCta } from "./data";
import { DotField, type DotState } from "./dots";
import { CaseStage, caseSteps, type CaseStep } from "./stage";

/* ------------------------------------------------------------------ */
/* Tryb: przypięty (szeroko, z ruchem) albo statyczny                   */
/* ------------------------------------------------------------------ */

function usePinned() {
  const reduce = useReducedMotion();
  const [wide, setWide] = useState(() => window.matchMedia("(min-width: 900px)").matches);
  useEffect(() => {
    const m = window.matchMedia("(min-width: 900px)");
    const on = () => setWide(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return wide && !reduce;
}

/** Aktywny krok = ten, który przecina środek ekranu. */
function useActiveStep(enabled: boolean) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    if (!enabled) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step));
        });
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [enabled]);
  const bind = (i: number) => (el: HTMLElement | null) => {
    refs.current[i] = el;
  };
  return { active, bind };
}

function StoryProgress({ target }: { target: React.RefObject<HTMLElement> }) {
  const { scrollYProgress } = useScroll({ target, offset: ["start center", "end center"] });
  return (
    <span className="d6-progress" aria-hidden="true">
      <motion.span style={{ scaleX: scrollYProgress }} />
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Drobne elementy                                                     */
/* ------------------------------------------------------------------ */

function Cta({ label, tone = "solid" }: { label: string; tone?: "solid" | "light" }) {
  return (
    <button type="button" className={`d6-btn d6-btn--${tone}`} onClick={openContact}>
      {label}
    </button>
  );
}

function Logo() {
  return (
    <a href="#d6-top" className="d6-logo" aria-label="Digitilio – początek strony">
      <img src={brand.logoNav} alt="" width={36} height={36} />
      <span>{brand.name}</span>
    </a>
  );
}

function Header() {
  return (
    <header className="d6-header">
      <div className="d6-wrap d6-header__in">
        <Logo />
        <nav aria-label="Główna" className="d6-nav">
          {nav.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
          <a href={languageLink.href} lang="en" aria-label="English version">
            {languageLink.label}
          </a>
        </nav>
        <button type="button" className="d6-btn d6-btn--solid d6-btn--small d6-header__cta" onClick={openContact}>
          {cta.nav}
        </button>
        <Sheet>
          <SheetTrigger className="d6-burger" aria-label="Menu">
            <Menu aria-hidden="true" />
          </SheetTrigger>
          <SheetContent side="right" className="d6-sheet">
            <SheetTitle className="d6-sheet__title">Menu</SheetTitle>
            <nav aria-label="Menu mobilne" className="d6-sheet__nav">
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
/* Referencje                                                          */
/* ------------------------------------------------------------------ */

function References() {
  return (
    <section className="d6-refs" aria-labelledby="d6-refs-title">
      <div className="d6-wrap">
        <h2 id="d6-refs-title" className="d6-refs__title">
          Referencje
        </h2>
        <ul className="d6-refs__list">
          {references.map((r) => (
            <li key={r.id} className="d6-ref">
              <figure>
                <span className="d6-ref__logo">
                  <img src={r.logo} alt={r.company} loading="lazy" />
                </span>
                <blockquote>
                  <p>„{r.quote}”</p>
                </blockquote>
                <figcaption>
                  <strong>{r.author}</strong>
                  <span>{r.position}</span>
                </figcaption>
              </figure>
              <Dialog>
                <DialogTrigger className="d6-link d6-ref__letter">
                  <FileText aria-hidden="true" />
                  Zobacz list referencyjny
                </DialogTrigger>
                <DialogContent className="d6-dialog">
                  <DialogTitle className="d6-dialog__title">Referencje: {r.company}</DialogTitle>
                  <DialogDescription className="d6-dialog__desc">
                    {r.author}, {r.position}
                  </DialogDescription>
                  <div className="d6-dialog__scroll">
                    <img src={r.letterImage} alt={`List referencyjny od ${r.company}`} />
                  </div>
                  <a href={r.letterPdf} className="d6-link">
                    Pobierz PDF
                  </a>
                </DialogContent>
              </Dialog>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Opowieść 1: od chaosu do planu (problem → proces)                    */
/* ------------------------------------------------------------------ */

type Story1Step = { state: DotState; label: string; body: ReactNode; id?: string; intro?: boolean };

const story1: Story1Step[] = [
  {
    state: "chaos",
    intro: true,
    label: "Kropki rozrzucone bez porządku: działania bez jednego kierunku.",
    body: (
      <div className="d6-step__intro">
        <p className="d6-kicker">{problem.eyebrow}</p>
        <h2 id="d6-story1-title" className="d6-h2">
          {problem.title}
        </h2>
        <p className="d6-lede">{problem.lede}</p>
      </div>
    ),
  },
  ...problem.items.map((p, i) => ({
    state: i as DotState,
    label: `Wyróżniona grupa kropek: ${p.title}.`,
    body: (
      <div className="d6-step__item">
        <h3 className="d6-h3">{p.title}</h3>
        <p>{p.description}</p>
      </div>
    ),
  })),
  {
    state: 3 as DotState,
    id: "jak-pracuje",
    intro: true,
    label: "Wciąż chaos, zanim zaczyna się diagnoza.",
    body: (
      <div className="d6-step__intro">
        <p className="d6-kicker">{process.eyebrow}</p>
        <h2 className="d6-h2">{process.title}</h2>
        <p className="d6-lede">{process.lede}</p>
      </div>
    ),
  },
  ...process.steps.map((s, i) => ({
    state: (4 + i) as DotState,
    label: [
      "Kropki zebrane w cztery uporządkowane grupy.",
      "Kropki ułożone w trzy rzędy: w pierwszej kolejności, może poczekać, zrezygnować.",
      "Najważniejsze kropki ustawione na jednej linii planu.",
      "Kropki planu ułożone w pętlę: wdrożenie i powrót do danych.",
    ][i],
    body: (
      <div className="d6-step__item">
        <p className="d6-step__num" aria-hidden="true">
          {s.number}
        </p>
        <h3 className="d6-h3">{s.title}</h3>
        <p>{s.description}</p>
      </div>
    ),
  })),
];

function StoryChaos({ pinned }: { pinned: boolean }) {
  const { active, bind } = useActiveStep(pinned);
  const ref = useRef<HTMLElement>(null);
  const current = story1[active] ?? story1[0];

  return (
    <section ref={ref} className={`d6-story d6-story--one ${pinned ? "is-pinned" : "is-static"}`} aria-labelledby="d6-story1-title">
      <div className="d6-wrap d6-scrolly">
        {pinned && (
          <div className="d6-scrolly__visual">
            <div className="d6-dotpanel">
              <DotField state={current.state} animate label={current.label} />
              <StoryProgress target={ref} />
            </div>
          </div>
        )}
        <ol className="d6-scrolly__steps">
          {story1.map((s, i) => (
            <li
              key={i}
              id={s.id}
              ref={bind(i)}
              data-step={i}
              className={`d6-step ${pinned && i === active ? "is-active" : ""}`}
            >
              {!pinned && !s.intro && (
                <div className="d6-dotpanel d6-dotpanel--inline">
                  <DotField state={s.state} animate={false} label={s.label} />
                </div>
              )}
              {s.body}
            </li>
          ))}
          <li className="d6-step d6-step--closing">
            <p className="d6-closing">{process.closing}</p>
          </li>
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Opowieść 2: case study                                              */
/* ------------------------------------------------------------------ */

const caseText: Record<CaseStep, { tag: string; title: string; body: ReactNode }> = {
  start: {
    tag: cs.start.eyebrow ?? "Punkt wyjścia",
    title: cs.start.title,
    body: (
      <>
        <p>{cs.start.paragraphs[1]}</p>
        <p>{cs.start.paragraphs[3]}</p>
      </>
    ),
  },
  d1: {
    tag: "Decyzja 1",
    title: sentence(afterColon(cs.d1.title)),
    body: (
      <>
        <p>{cs.d1.paragraphs[1]}</p>
        <p>{cs.d1.paragraphs[2]}</p>
        <p className="d6-verdict">{cs.d1.statement}</p>
      </>
    ),
  },
  d2: {
    tag: "Decyzja 2",
    title: sentence(afterColon(cs.d2.title)),
    body: (
      <>
        <p>{cs.d2.paragraphs[0]}</p>
        <p>{cs.d2.paragraphs[2]}</p>
      </>
    ),
  },
  d3: {
    tag: "Decyzja 3",
    title: sentence(afterColon(cs.d3.title)),
    body: (
      <>
        <p>{cs.d3.intro[0]}</p>
        <p>{cs.d3.paragraphs[3]}</p>
        <p className="d6-verdict">{cs.d3.statement}</p>
      </>
    ),
  },
  growth: {
    tag: cs.growth.eyebrow ?? "Rezultat",
    title: sentence(afterColon(cs.growth.title)),
    body: <p>{cs.growth.paragraphs[0]}</p>,
  },
  spot: {
    tag: cs.spotlight.value,
    title: cs.spotlight.eyebrow,
    body: (
      <>
        <p>{cs.spotlight.paragraphs[3]}</p>
        <p className="d6-verdict">{cs.spotlight.statement}</p>
      </>
    ),
  },
};

function StoryCase({ pinned }: { pinned: boolean }) {
  const { active, bind } = useActiveStep(pinned);
  const ref = useRef<HTMLElement>(null);
  const firstSentence = caseStudy.lead.slice(0, caseStudy.lead.indexOf(".") + 1);

  return (
    <section ref={ref} className={`d6-story d6-story--case ${pinned ? "is-pinned" : "is-static"}`} aria-labelledby="d6-case-title">
      <div className="d6-wrap">
        <header className="d6-case__head">
          <p className="d6-kicker">Case study</p>
          <h2 id="d6-case-title" className="d6-h2 d6-h2--case">
            {caseStudy.title}
          </h2>
          <p className="d6-lede">{firstSentence}</p>
          <p className="d6-case__meta">
            {caseStudy.period}, {caseStudy.industry}
          </p>
        </header>
      </div>
      <div className="d6-wrap d6-scrolly d6-scrolly--case">
        <ol className="d6-scrolly__steps">
          {caseSteps.map((step, i) => {
            const t = caseText[step];
            return (
              <li key={step} ref={bind(i)} data-step={i} className={`d6-step ${pinned && i === active ? "is-active" : ""}`}>
                {!pinned && <CaseStage step={step} animate={false} />}
                <div className="d6-step__item">
                  <p className="d6-step__tag">{t.tag}</p>
                  <h3 className="d6-h3">{t.title}</h3>
                  {t.body}
                </div>
              </li>
            );
          })}
        </ol>
        {pinned && (
          <div className="d6-scrolly__visual">
            <CaseStage step={caseSteps[active]} animate />
            <StoryProgress target={ref} />
          </div>
        )}
      </div>
      <div className="d6-wrap">
        <div className="d6-case__end">
          <aside className="d6-note" aria-labelledby="d6-note-title">
            <h3 id="d6-note-title" className="d6-note__title">
              {cs.note.eyebrow}
            </h3>
            <p>{cs.note.paragraphs[0]}</p>
          </aside>
          <div className="d6-case__final">
            <p className="d6-case__statement">{cs.finale.statement}</p>
            <div className="d6-actions">
              <Cta label={cs.finale.ctaButton ?? contact.cta} />
              <a href={caseStudyHref} className="d6-link">
                Przeczytaj całe case study
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Strona                                                              */
/* ------------------------------------------------------------------ */

export default function OdChaosuDoPlanu() {
  const pinned = usePinned();
  const reduce = useReducedMotion();
  const floating = useFloatingCta("d6-hero", ["d6-kontakt", "d6-stopka"]);
  const [firstAbout, ...restAbout] = about.paragraphs;
  const [nameLead, nameRest] = firstAbout.split(brand.person);

  return (
    <div className="d6" id="d6-top">
      <a href="#d6-main" className="d6-skip">
        Przejdź do treści
      </a>
      <Header />

      <main id="d6-main">
        {/* HERO */}
        <section className="d6-hero" id="d6-hero" aria-labelledby="d6-hero-title">
          <div className="d6-wrap d6-hero__grid">
            <div className="d6-hero__copy">
              <h1 id="d6-hero-title" className="d6-hero__title">
                <span className="d6-hero__lead">{hero.titleLead}</span>
                <span className="d6-hero__accent">{hero.titleAccent}</span>
              </h1>
              <div className="d6-actions">
                <Cta label={hero.cta} />
                <span className="d6-note-small">{hero.note}</span>
              </div>
            </div>
            <div className="d6-hero__visual" aria-hidden="true">
              <DotField state="hero" animate={!reduce} label="" />
            </div>
          </div>
        </section>

        <References />

        <StoryChaos pinned={pinned} />
        <StoryCase pinned={pinned} />

        {/* USŁUGI */}
        <section className="d6-section" id="uslugi" aria-labelledby="d6-services-title">
          <div className="d6-wrap d6-services">
            <div className="d6-services__head">
              <p className="d6-kicker">{services.eyebrow}</p>
              <h2 id="d6-services-title" className="d6-h2">
                {services.title}
              </h2>
              <p className="d6-lede">{services.lede}</p>
            </div>
            <ul className="d6-services__list">
              {services.items.map((s) => (
                <li key={s.number}>
                  <h3 className="d6-h3">{s.title}</h3>
                  <p>{s.description}</p>
                </li>
              ))}
            </ul>
            <p className="d6-closing d6-services__closing">{services.closing}</p>
          </div>
        </section>

        {/* O MNIE + LICZBY */}
        <section className="d6-section d6-about" id="o-mnie" aria-labelledby="d6-about-title">
          <div className="d6-wrap">
            <dl className="d6-stats">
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
            <div className="d6-about__grid">
              <img
                className="d6-about__photo"
                src={photos.about.src}
                alt={photos.about.alt}
                width={photos.about.width}
                height={photos.about.height}
                loading="lazy"
              />
              <div className="d6-about__copy">
                <p className="d6-kicker">{about.eyebrow}</p>
                <h2 id="d6-about-title" className="d6-h2">
                  {about.title}
                </h2>
                <p>
                  {nameLead}
                  <strong>{brand.person}</strong>
                  {nameRest}
                </p>
                {restAbout.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
                <p className="d6-statement">{about.statement}</p>
                <Cta label={about.cta} />
              </div>
            </div>
          </div>
        </section>

        {/* DLA KOGO + CO ZYSKUJESZ */}
        <section className="d6-section d6-fit" aria-labelledby="d6-fit-title">
          <div className="d6-wrap">
            <div className="d6-fit__head">
              <p className="d6-kicker">{forWhom.eyebrow}</p>
              <h2 id="d6-fit-title" className="d6-h2">
                {forWhom.title}
              </h2>
              <p className="d6-lede">{forWhom.lede}</p>
            </div>
            <div className="d6-fit__grid">
              <ul className="d6-fit__list">
                {forWhom.situations.map((s) => (
                  <li key={s.title}>
                    <h3 className="d6-h3">{s.title}</h3>
                    <p>{s.description}</p>
                  </li>
                ))}
              </ul>
              <div className="d6-gain">
                <h3 className="d6-gain__title">{benefits.title}</h3>
                <ul>
                  {benefits.items.map((b) => (
                    <li key={b.title}>
                      <strong>{b.title}</strong>
                      <span>{b.description}</span>
                    </li>
                  ))}
                </ul>
                <p className="d6-gain__closing">{benefits.closing}</p>
              </div>
            </div>
          </div>
        </section>

        {/* KONTAKT */}
        <section className="d6-contact" id="d6-kontakt" aria-labelledby="d6-contact-title">
          <div className="d6-wrap d6-contact__grid">
            <div>
              <p className="d6-kicker d6-kicker--light">{contact.eyebrow}</p>
              <h2 id="d6-contact-title" className="d6-contact__title">
                {contact.title}
              </h2>
              <p className="d6-contact__lede">{contact.lede}</p>
              <div className="d6-actions">
                <Cta label={contact.cta} tone="light" />
                <span className="d6-note-small">{contact.note}</span>
              </div>
            </div>
            <div className="d6-contact__visual" aria-hidden="true">
              <DotField state={7} animate={false} label="" />
            </div>
          </div>
        </section>
      </main>

      <footer className="d6-footer" id="d6-stopka">
        <div className="d6-wrap">
          <div className="d6-footer__grid">
            <div className="d6-footer__brand">
              <Logo />
              <p>
                {brand.person}, {brand.role}
              </p>
              <a href={brand.linkedin} className="d6-link">
                LinkedIn
              </a>
            </div>
            <div>
              <h2 className="d6-footer__h">{certificates.title}</h2>
              <ul className="d6-footer__certs">
                {certificates.items.map((c) => (
                  <li key={c.label}>
                    <a href={c.href}>{c.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="d6-badges">
              {certificates.badges.map((b) => (
                <img key={b.alt} src={b.src} alt={b.alt} width={72} height={72} loading="lazy" />
              ))}
            </div>
          </div>
          <div className="d6-footer__bottom">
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

      <div className={`d6-float ${floating ? "is-on" : ""}`} aria-hidden={!floating}>
        <button type="button" className="d6-btn d6-btn--solid d6-float__btn" onClick={openContact} tabIndex={floating ? 0 : -1}>
          <span className="d6-float__long">{cta.primaryAlt}</span>
          <span className="d6-float__short">{cta.nav}</span>
        </button>
      </div>
    </div>
  );
}
