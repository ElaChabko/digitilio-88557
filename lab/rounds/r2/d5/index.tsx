/**
 * d5 „Przy jednym stole” – druga szansa, ciepło i osobiście, ale jasno i na fiolecie.
 * Motyw: blat stołu (morelowe pole), przy którym siedzą: Ela, cytaty Klientów jak rozmowa,
 * lista sytuacji zaznaczona przez czytelnika. Bricolage Grotesque + Figtree, lawenda, fiolet, morela.
 * Interakcje: autotest „Dla kogo” (wielokrotny wybór, tylko powtarza wybrane tytuły),
 * proces jako karuzela (embla), listy referencyjne w oknie dialogowym.
 */
import "@lab/kit/tailwind.css";
import "./style.css";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Check, ChevronLeft, ChevronRight, FileText, Menu } from "lucide-react";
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
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { channelNames, cs, facts, useFloatingCta } from "./data";

/* ------------------------------------------------------------------ */
/* Drobne                                                              */
/* ------------------------------------------------------------------ */

function Cta({ label, tone = "solid", className = "" }: { label: string; tone?: "solid" | "ink" | "soft"; className?: string }) {
  return (
    <button type="button" className={`d5-btn d5-btn--${tone} ${className}`} onClick={openContact}>
      {label}
    </button>
  );
}

function Logo() {
  return (
    <a href="#top" className="d5-logo" aria-label="Digitilio – początek strony">
      <img src={brand.logoNav} alt="" width={40} height={40} />
      <span>{brand.name}</span>
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* Nagłówek                                                            */
/* ------------------------------------------------------------------ */

function Header() {
  return (
    <header className="d5-header">
      <div className="d5-wrap d5-header__in">
        <Logo />
        <nav aria-label="Główna" className="d5-nav">
          {nav.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
          <a href={languageLink.href} lang="en" aria-label="English version">
            {languageLink.label}
          </a>
        </nav>
        <button type="button" className="d5-btn d5-btn--solid d5-btn--small d5-header__cta" onClick={openContact}>
          {cta.nav}
        </button>
        <Sheet>
          <SheetTrigger className="d5-burger" aria-label="Menu">
            <Menu aria-hidden="true" />
          </SheetTrigger>
          <SheetContent side="right" className="d5-sheet">
            <SheetTitle className="d5-sheet__title">Menu</SheetTitle>
            <nav aria-label="Menu mobilne" className="d5-sheet__nav">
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
/* Referencje jak rozmowa przy stole                                    */
/* ------------------------------------------------------------------ */

function Letter({ r }: { r: (typeof references)[number] }) {
  return (
    <Dialog>
      <DialogTrigger className="d5-letter-btn">
        <FileText aria-hidden="true" />
        Zobacz list referencyjny
      </DialogTrigger>
      <DialogContent className="d5-dialog">
        <DialogTitle className="d5-dialog__title">Referencje: {r.company}</DialogTitle>
        <DialogDescription className="d5-dialog__desc">
          {r.author}, {r.position}
        </DialogDescription>
        <div className="d5-dialog__scroll">
          <img src={r.letterImage} alt={`List referencyjny od ${r.company}`} />
        </div>
        <a href={r.letterPdf} className="d5-link">
          Pobierz PDF
        </a>
      </DialogContent>
    </Dialog>
  );
}

function Conversation() {
  return (
    <ul className="d5-talk">
      {references.map((r, i) => (
        <li key={r.id} className={`d5-talk__row d5-talk__row--${i % 2 ? "right" : "left"}`}>
          <figure className="d5-bubble">
            <blockquote>
              <p className="d5-bubble__quote">„{r.quote}”</p>
              <p className="d5-bubble__more">{r.description}</p>
            </blockquote>
            <figcaption className="d5-bubble__who">
              <span className="d5-bubble__logo">
                <img src={r.logo} alt={r.company} loading="lazy" />
              </span>
              <span>
                <strong>{r.author}</strong>
                <span>{r.position}</span>
              </span>
            </figcaption>
            <Letter r={r} />
          </figure>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Dla kogo – zaznacz, co brzmi znajomo                                 */
/* ------------------------------------------------------------------ */

function SelfCheck() {
  const [picked, setPicked] = useState<string[]>([]);
  const chosen = forWhom.situations.filter((s) => picked.includes(s.title));
  const reduce = useReducedMotion();

  return (
    <div className="d5-check">
      <div className="d5-check__pick">
        <p className="d5-check__hint" id="d5-check-hint">
          Zaznacz to, co brzmi znajomo.
        </p>
        <ToggleGroup
          type="multiple"
          value={picked}
          onValueChange={setPicked}
          className="d5-check__list"
          aria-labelledby="d5-check-hint"
        >
          {forWhom.situations.map((s) => (
            <ToggleGroupItem key={s.title} value={s.title} className="d5-option">
              <span className="d5-option__box" aria-hidden="true">
                <Check />
              </span>
              <span className="d5-option__body">
                <span className="d5-option__tag">{s.eyebrow}</span>
                <span className="d5-option__title">{s.title}</span>
                <span className="d5-option__text">{s.description}</span>
              </span>
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      <aside className="d5-echo" aria-live="polite" aria-label="Zaznaczone sytuacje">
        <p className="d5-echo__count">
          Zaznaczone: <strong>{chosen.length}</strong> z {forWhom.situations.length}
        </p>
        <ul className="d5-echo__list">
          <AnimatePresence initial={false}>
            {chosen.map((s) => (
              <motion.li
                key={s.title}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? undefined : { opacity: 0, x: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <Check aria-hidden="true" />
                {s.title}
              </motion.li>
            ))}
          </AnimatePresence>
          {chosen.length === 0 && (
            <li className="d5-echo__empty" aria-hidden="true">
              <span />
              <span />
            </li>
          )}
        </ul>
        <p className="d5-echo__lede">{contact.lede}</p>
        <div className="d5-echo__cta">
          <Cta label={contact.cta} tone="ink" />
          <span>{contact.note}</span>
        </div>
      </aside>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Proces jako karuzela                                                 */
/* ------------------------------------------------------------------ */

function ProcessCarousel() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [snaps, setSnaps] = useState(process.steps.length + 1);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const sync = useCallback((a: CarouselApi) => {
    if (!a) return;
    setCurrent(a.selectedScrollSnap());
    setSnaps(a.scrollSnapList().length);
    setCanPrev(a.canScrollPrev());
    setCanNext(a.canScrollNext());
  }, []);

  useEffect(() => {
    if (!api) return;
    sync(api);
    api.on("select", sync);
    api.on("reInit", sync);
    return () => {
      api.off("select", sync);
      api.off("reInit", sync);
    };
  }, [api, sync]);

  return (
    <div className="d5-carousel">
      <Carousel setApi={setApi} opts={{ align: "start" }} aria-label="Kroki współpracy">
        <CarouselContent className="d5-carousel__track">
          {process.steps.map((s, i) => (
            <CarouselItem key={s.number} className="d5-slide" aria-label={`Krok ${i + 1} z ${process.steps.length}`}>
              <article className={`d5-step d5-step--${i + 1}`}>
                <span className="d5-step__num" aria-hidden="true">
                  {s.number}
                </span>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </article>
            </CarouselItem>
          ))}
          <CarouselItem className="d5-slide" aria-label="Podsumowanie">
            <article className="d5-step d5-step--closing">
              <p>{process.closing}</p>
              <Cta label={cta.primaryAlt} tone="ink" />
            </article>
          </CarouselItem>
        </CarouselContent>
      </Carousel>
      <div className="d5-carousel__nav">
        <button type="button" className="d5-round" onClick={() => api?.scrollPrev()} disabled={!canPrev} aria-label="Poprzedni krok">
          <ChevronLeft aria-hidden="true" />
        </button>
        <div className="d5-dots">
          {Array.from({ length: snaps }).map((_, i) => (
            <button
              key={i}
              type="button"
              className="d5-dot"
              aria-label={`Przejdź do karty ${i + 1}`}
              aria-current={i === current || undefined}
              onClick={() => api?.scrollTo(i)}
            />
          ))}
        </div>
        <button type="button" className="d5-round" onClick={() => api?.scrollNext()} disabled={!canNext} aria-label="Następny krok">
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Case study – historia z prawdziwymi liczbami                         */
/* ------------------------------------------------------------------ */

function GrowthRows() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const max = Math.max(...channelNames.map((c) => facts.followers[c].to));
  const shown = inView || reduce;

  return (
    <div className="d5-grow" ref={ref}>
      <p className="d5-grow__cap">Obserwujący, {facts.followers.Facebook.period}</p>
      <ul className="d5-grow__list">
        {channelNames.map((c) => {
          const f = facts.followers[c];
          const fromPct = (f.from / max) * 100;
          const toPct = (f.to / max) * 100;
          return (
            <li key={c} className={`d5-grow__row d5-grow__row--${c.toLowerCase()}`}>
              <span className="d5-grow__name">{c}</span>
              <span className="d5-grow__track" aria-hidden="true">
                <motion.span
                  className="d5-grow__bar"
                  initial={false}
                  animate={{ width: `${shown ? toPct : fromPct}%` }}
                  transition={{ duration: reduce ? 0 : 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                />
                <span className="d5-grow__from" style={{ width: `${fromPct}%` }} />
              </span>
              <span className="d5-grow__nums">
                <span className="d5-grow__a">{cs.growth.items.find((i) => i.name === c)?.from}</span>
                <span aria-hidden="true">→</span>
                <span className="d5-grow__b">{cs.growth.items.find((i) => i.name === c)?.to}</span>
                <span className="d5-sr">obserwujących</span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function CaseStory() {
  const [headline, ...restTitle] = caseStudy.title.split(". ");
  const picks = caseStudy.results.slice(1);
  return (
    <div className="d5-case">
      <div className="d5-case__head">
        <p className="d5-kicker d5-kicker--onviolet">
          Case study <span>{caseStudy.period}</span>
        </p>
        <h2 id="d5-case-title" className="d5-h2">
          {headline}.
        </h2>
        <p className="d5-case__sub">{restTitle.join(". ")}</p>
      </div>
      <div className="d5-case__body">
        <p className="d5-case__lead">{caseStudy.lead.split(". ")[0]}.</p>
        <GrowthRows />
      </div>
      <dl className="d5-case__facts">
        {picks.map((r) => (
          <div key={r.label}>
            <dd>{r.value}</dd>
            <dt>
              {r.label}
              <span>{r.description}</span>
            </dt>
          </div>
        ))}
      </dl>
      <div className="d5-case__end">
        <p className="d5-case__quote">{cs.summary.opening}</p>
        <a href={caseStudyHref} className="d5-link d5-link--onviolet">
          Przeczytaj całe case study
        </a>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Pływający przycisk                                                   */
/* ------------------------------------------------------------------ */

function FloatingCta() {
  const show = useFloatingCta("d5-hero", ["kontakt", "d5-footer"]);
  const reduce = useReducedMotion();
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          className="d5-float"
          onClick={openContact}
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <img src={photos.about.src} alt="" width={40} height={40} />
          <span className="d5-float__short">{cta.nav}</span>
          <span className="d5-float__long">{cta.primaryAlt}</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/* Strona                                                              */
/* ------------------------------------------------------------------ */

export default function PrzyJednymStole() {
  const [firstAbout, ...restAbout] = about.paragraphs;
  const [nameLead, nameRest] = firstAbout.split(brand.person);

  return (
    <div className="d5" id="top">
      <a href="#main" className="d5-skip">
        Przejdź do treści
      </a>
      <Header />

      <main id="main">
        {/* HERO */}
        <section className="d5-hero" id="d5-hero" aria-labelledby="d5-hero-title">
          <div className="d5-wrap d5-hero__grid">
            <div className="d5-hero__copy">
              <h1 id="d5-hero-title">
                <span className="d5-hero__lead">{hero.titleLead}</span> <span>{hero.titleAccent}</span>
              </h1>
              <div className="d5-hero__cta">
                <Cta label={hero.cta} />
                <span>{hero.note}</span>
              </div>
            </div>
            <figure className="d5-hero__photo">
              <img
                src={photos.portrait.src}
                alt={photos.portrait.alt}
                width={photos.portrait.width}
                height={photos.portrait.height}
              />
              <figcaption>
                <strong>{brand.person}</strong>
                <span>{brand.role}</span>
              </figcaption>
            </figure>
          </div>
          <div className="d5-table" aria-hidden="true" />
        </section>

        {/* REFERENCJE */}
        <section className="d5-section d5-refs" aria-labelledby="d5-refs-title">
          <div className="d5-wrap">
            <h2 id="d5-refs-title" className="d5-refs__title">
              Referencje
            </h2>
            <Conversation />
          </div>
        </section>

        {/* PROBLEM (skrót) */}
        <section className="d5-section d5-problem" aria-labelledby="d5-problem-title">
          <div className="d5-wrap d5-problem__grid">
            <div className="d5-head">
              <p className="d5-kicker">{problem.eyebrow}</p>
              <h2 id="d5-problem-title" className="d5-h2">
                {problem.title}
              </h2>
              <p className="d5-lede">{problem.lede}</p>
            </div>
            <ul className="d5-problem__list">
              {problem.items.map((p) => (
                <li key={p.number}>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* DLA KOGO – AUTOTEST */}
        <section className="d5-section d5-fit" aria-labelledby="d5-fit-title">
          <div className="d5-wrap">
            <div className="d5-head">
              <p className="d5-kicker">{forWhom.eyebrow}</p>
              <h2 id="d5-fit-title" className="d5-h2">
                {forWhom.title}
              </h2>
              <p className="d5-lede">{forWhom.lede}</p>
            </div>
            <SelfCheck />
          </div>
        </section>

        {/* PROCES */}
        <section className="d5-section d5-process" id="jak-pracuje" aria-labelledby="d5-process-title">
          <div className="d5-wrap">
            <div className="d5-head d5-head--split">
              <div>
                <p className="d5-kicker">{process.eyebrow}</p>
                <h2 id="d5-process-title" className="d5-h2">
                  {process.title}
                </h2>
              </div>
              <p className="d5-lede">{process.lede}</p>
            </div>
          </div>
          <div className="d5-wrap d5-wrap--bleed">
            <ProcessCarousel />
          </div>
        </section>

        {/* CASE STUDY */}
        <section className="d5-section d5-casewrap" aria-labelledby="d5-case-title">
          <div className="d5-wrap">
            <CaseStory />
          </div>
        </section>

        {/* O MNIE */}
        <section className="d5-section d5-about" id="o-mnie" aria-labelledby="d5-about-title">
          <div className="d5-wrap d5-about__grid">
            <div className="d5-about__side">
              <img
                className="d5-about__photo"
                src={photos.about.src}
                alt={photos.about.alt}
                width={photos.about.width}
                height={photos.about.height}
                loading="lazy"
              />
              <dl className="d5-stats">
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
            </div>
            <div className="d5-about__copy">
              <p className="d5-kicker">{about.eyebrow}</p>
              <h2 id="d5-about-title" className="d5-h2">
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
              <p className="d5-about__statement">{about.statement}</p>
              <Cta label={about.cta} tone="ink" />
            </div>
          </div>
        </section>

        {/* USŁUGI */}
        <section className="d5-section d5-services" id="uslugi" aria-labelledby="d5-services-title">
          <div className="d5-wrap">
            <div className="d5-head d5-head--split">
              <div>
                <p className="d5-kicker">{services.eyebrow}</p>
                <h2 id="d5-services-title" className="d5-h2">
                  {services.title}
                </h2>
              </div>
              <div>
                <p className="d5-lede">{hero.lede}</p>
                <p className="d5-lede d5-lede--soft">{services.lede}</p>
              </div>
            </div>
            <ol className="d5-services__list">
              {services.items.map((s) => (
                <li key={s.number}>
                  <span className="d5-services__num" aria-hidden="true">
                    {s.number}
                  </span>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </li>
              ))}
            </ol>
            <p className="d5-services__closing">{services.closing}</p>
          </div>
        </section>

        {/* CO ZYSKUJESZ (skrót) */}
        <section className="d5-section d5-gain" aria-labelledby="d5-gain-title">
          <div className="d5-wrap d5-gain__grid">
            <div className="d5-head">
              <p className="d5-kicker">{benefits.eyebrow}</p>
              <h2 id="d5-gain-title" className="d5-h2">
                {benefits.title}
              </h2>
            </div>
            <div>
              <ul className="d5-gain__list">
                {benefits.items.map((b) => (
                  <li key={b.title}>
                    <h3>{b.title}</h3>
                    <p>{b.description}</p>
                  </li>
                ))}
              </ul>
              <p className="d5-gain__closing">{benefits.closing}</p>
            </div>
          </div>
        </section>

        {/* KONTAKT */}
        <section className="d5-contact" id="kontakt" aria-labelledby="d5-contact-title">
          <div className="d5-wrap d5-contact__grid">
            <div className="d5-contact__copy">
              <p className="d5-kicker">{contact.eyebrow}</p>
              <h2 id="d5-contact-title" className="d5-h2">
                {contact.title}
              </h2>
              <p className="d5-lede">{contact.lede}</p>
              <div className="d5-hero__cta">
                <Cta label={contact.cta} />
                <span>{contact.note}</span>
              </div>
            </div>
            <div className="d5-contact__photo">
              <img
                src={photos.desk.src}
                alt={photos.desk.alt}
                width={photos.desk.width}
                height={photos.desk.height}
                loading="lazy"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="d5-footer" id="d5-footer">
        <div className="d5-wrap">
          <div className="d5-footer__grid">
            <div className="d5-footer__brand">
              <Logo />
              <p>
                {brand.person}, {brand.role}
              </p>
              <a href={brand.linkedin} className="d5-link">
                LinkedIn
              </a>
            </div>
            <div>
              <h2 className="d5-footer__h">{certificates.title}</h2>
              <ul className="d5-footer__certs">
                {certificates.items.map((c) => (
                  <li key={c.label}>
                    <a href={c.href}>{c.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="d5-badges">
              {certificates.badges.map((b) => (
                <img key={b.alt} src={b.src} alt={b.alt} width={72} height={72} loading="lazy" />
              ))}
            </div>
          </div>
          <div className="d5-footer__bottom">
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

      <FloatingCta />
    </div>
  );
}
