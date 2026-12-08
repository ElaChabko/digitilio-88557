/**
 * d3 „Przy jednym stole” – ciepło i osobiście.
 * Przydymiony róż, głęboka śliwka, szeryfowy Newsreader z Karlą, łukowe kadry zdjęć Eli.
 * Główna interakcja: „Czy to Twoja sytuacja?” – zaznaczasz sytuacje z sekcji Dla kogo,
 * które brzmią znajomo, i masz je zebrane obok przycisku 15-minutowej rozmowy.
 * Do tego usługi w zakładkach i proces jako przewijane karty (embla).
 */
import "@lab/kit/tailwind.css";
import "./style.css";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, ChevronLeft, ChevronRight, Menu } from "lucide-react";
import { format, parseISO } from "date-fns";
import { pl } from "date-fns/locale";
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
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

/* ------------------------------------------------------------------ */
/* Drobne                                                              */
/* ------------------------------------------------------------------ */

function Cta({ label, tone = "solid" }: { label: string; tone?: "solid" | "ghost" | "light" }) {
  return (
    <button type="button" className={`d3-btn d3-btn--${tone}`} onClick={openContact}>
      {label}
    </button>
  );
}

function Logo() {
  return (
    <a href="#top" className="d3-logo" aria-label="Digitilio – początek strony">
      <img src={brand.logoNav} alt="" width={44} height={44} />
      <span>{brand.name}</span>
    </a>
  );
}

const formatDate = (d: string) => {
  try {
    return format(parseISO(d), "d MMMM yyyy", { locale: pl });
  } catch {
    return d;
  }
};

/* ------------------------------------------------------------------ */
/* Nagłówek                                                            */
/* ------------------------------------------------------------------ */

function Header() {
  return (
    <header className="d3-header">
      <div className="d3-wrap d3-header__in">
        <Logo />
        <nav aria-label="Główna" className="d3-nav">
          {nav.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
          <a href={languageLink.href} lang="en" aria-label="English version">
            {languageLink.label}
          </a>
        </nav>
        <button type="button" className="d3-btn d3-btn--solid d3-btn--small d3-header__cta" onClick={openContact}>
          {cta.nav}
        </button>
        <Sheet>
          <SheetTrigger className="d3-burger" aria-label="Menu">
            <Menu aria-hidden="true" />
          </SheetTrigger>
          <SheetContent side="right" className="d3-sheet">
            <SheetTitle className="d3-sheet__title">Menu</SheetTitle>
            <nav aria-label="Menu mobilne" className="d3-sheet__nav">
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
/* Czy to Twoja sytuacja? – zaznaczanie                                 */
/* ------------------------------------------------------------------ */

function SelfCheck() {
  const [picked, setPicked] = useState<string[]>([]);
  const chosen = forWhom.situations.filter((s) => picked.includes(s.title));
  const reduce = useReducedMotion();

  return (
    <div className="d3-check">
      <div>
        <p className="d3-check__hint" id="d3-check-hint">
          Zaznacz to, co brzmi znajomo.
        </p>
        <ToggleGroup
          type="multiple"
          value={picked}
          onValueChange={setPicked}
          className="d3-check__grid"
          aria-labelledby="d3-check-hint"
        >
          {forWhom.situations.map((s) => (
            <ToggleGroupItem key={s.title} value={s.title} className="d3-card">
              <span className="d3-card__top">
                <span className="d3-card__tag">{s.eyebrow}</span>
                <span className="d3-card__box" aria-hidden="true">
                  <Check />
                </span>
              </span>
              <span className="d3-card__title">{s.title}</span>
              <span className="d3-card__text">{s.description}</span>
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      <aside className="d3-note" aria-live="polite">
        <p className="d3-note__count">
          Zaznaczone: {chosen.length} z {forWhom.situations.length}
        </p>
        {chosen.length === 0 ? (
          <p className="d3-note__empty">{contact.lede}</p>
        ) : (
          <ul className="d3-note__list">
            <AnimatePresence initial={false}>
              {chosen.map((s) => (
                <motion.li
                  key={s.title}
                  initial={reduce ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.22 }}
                >
                  {s.title}
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        )}
        {chosen.length > 0 && (
          <div className="d3-note__callout">
            <p className="d3-note__title">{forWhom.callout.title}</p>
            <p>{forWhom.callout.text}</p>
          </div>
        )}
        <div className="d3-note__cta">
          <Cta label={contact.cta} />
          <span>{contact.note}</span>
        </div>
      </aside>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Proces jako karty                                                    */
/* ------------------------------------------------------------------ */

function ProcessCards() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const sync = useCallback((a: CarouselApi) => {
    if (!a) return;
    setCurrent(a.selectedScrollSnap());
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

  const snaps = api?.scrollSnapList().length ?? process.steps.length;

  return (
    <div className="d3-cards">
      <Carousel setApi={setApi} opts={{ align: "start" }} className="d3-cards__carousel" aria-label="Kroki współpracy">
        <CarouselContent className="d3-cards__track">
          {process.steps.map((s, i) => (
            <CarouselItem key={s.number} className="d3-slide" aria-label={`Krok ${i + 1} z ${process.steps.length}`}>
              <article className="d3-step">
                <span className="d3-step__num" aria-hidden="true">
                  {s.number}
                </span>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </article>
            </CarouselItem>
          ))}
          <CarouselItem className="d3-slide" aria-label="Podsumowanie">
            <article className="d3-step d3-step--closing">
              <p>{process.closing}</p>
            </article>
          </CarouselItem>
        </CarouselContent>
      </Carousel>
      <div className="d3-cards__nav">
        <button type="button" className="d3-round" onClick={() => api?.scrollPrev()} disabled={!canPrev} aria-label="Poprzedni krok">
          <ChevronLeft aria-hidden="true" />
        </button>
        <div className="d3-dots">
          {Array.from({ length: snaps }).map((_, i) => (
            <button
              key={i}
              type="button"
              className="d3-dot"
              aria-label={`Przejdź do karty ${i + 1}`}
              aria-current={i === current || undefined}
              onClick={() => api?.scrollTo(i)}
            />
          ))}
        </div>
        <button type="button" className="d3-round" onClick={() => api?.scrollNext()} disabled={!canNext} aria-label="Następny krok">
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Strona                                                              */
/* ------------------------------------------------------------------ */

export default function PrzyJednymStole() {
  const [firstAbout, ...restAbout] = about.paragraphs;
  const [nameLead, nameRest] = firstAbout.split(brand.person);

  return (
    <div className="d3" id="top">
      <a href="#main" className="d3-skip">
        Przejdź do treści
      </a>
      <Header />

      <main id="main">
        {/* HERO */}
        <section className="d3-hero" aria-labelledby="d3-hero-title">
          <div className="d3-wrap d3-hero__grid">
            <div className="d3-hero__copy">
              <h1 id="d3-hero-title">
                <span>{hero.titleLead}</span> <span>{hero.titleAccent}</span>
              </h1>
              <p className="d3-hero__lede">{hero.lede}</p>
              <div className="d3-hero__cta">
                <Cta label={hero.cta} />
                <span>{hero.note}</span>
              </div>
            </div>
            <div className="d3-hero__visual">
              <div className="d3-arch">
                <img
                  src={photos.portrait.src}
                  alt={photos.portrait.alt}
                  width={photos.portrait.width}
                  height={photos.portrait.height}
                />
              </div>
              <p className="d3-hero__sign">
                <strong>{brand.person}</strong>
                <span>{brand.role}</span>
              </p>
            </div>
          </div>
        </section>

        {/* PROBLEM */}
        <section className="d3-section" aria-labelledby="d3-problem-title">
          <div className="d3-wrap">
            <div className="d3-head">
              <p className="d3-kicker">{problem.eyebrow}</p>
              <h2 id="d3-problem-title" className="d3-h2">
                {problem.title}
              </h2>
              <p className="d3-lede">{problem.lede}</p>
            </div>
            <ul className="d3-problems">
              {problem.items.map((p) => (
                <li key={p.number}>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* DLA KOGO – ZAZNACZANIE */}
        <section className="d3-section d3-section--tint" aria-labelledby="d3-fit-title">
          <div className="d3-wrap">
            <div className="d3-head">
              <p className="d3-kicker">{forWhom.eyebrow}</p>
              <h2 id="d3-fit-title" className="d3-h2">
                {forWhom.title}
              </h2>
              <p className="d3-lede">{forWhom.lede}</p>
            </div>
            <SelfCheck />
          </div>
        </section>

        {/* USŁUGI – ZAKŁADKI */}
        <section className="d3-section" id="uslugi" aria-labelledby="d3-services-title">
          <div className="d3-wrap">
            <div className="d3-head">
              <p className="d3-kicker">{services.eyebrow}</p>
              <h2 id="d3-services-title" className="d3-h2">
                {services.title}
              </h2>
              <p className="d3-lede">{services.lede}</p>
            </div>
            <Tabs defaultValue={services.items[0].number} className="d3-tabs">
              <TabsList className="d3-tabs__list" aria-label="Zakresy współpracy">
                {services.items.map((s) => (
                  <TabsTrigger key={s.number} value={s.number} className="d3-tabs__tab">
                    {s.title}
                  </TabsTrigger>
                ))}
              </TabsList>
              {services.items.map((s) => (
                <TabsContent key={s.number} value={s.number} className="d3-tabs__panel">
                  <span className="d3-tabs__num" aria-hidden="true">
                    {s.number}
                  </span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.description}</p>
                  </div>
                </TabsContent>
              ))}
            </Tabs>
            <p className="d3-aside">{services.closing}</p>
          </div>
        </section>

        {/* PROCES – KARTY */}
        <section className="d3-section d3-section--tint" id="jak-pracuje" aria-labelledby="d3-process-title">
          <div className="d3-wrap">
            <div className="d3-head d3-head--row">
              <div>
                <p className="d3-kicker">{process.eyebrow}</p>
                <h2 id="d3-process-title" className="d3-h2">
                  {process.title}
                </h2>
              </div>
              <p className="d3-lede">{process.lede}</p>
            </div>
            <ProcessCards />
          </div>
        </section>

        {/* O MNIE */}
        <section className="d3-section" id="o-mnie" aria-labelledby="d3-about-title">
          <div className="d3-wrap d3-about">
            <div className="d3-about__visual">
              <div className="d3-arch d3-arch--alt">
                <img
                  src={photos.about.src}
                  alt={photos.about.alt}
                  width={photos.about.width}
                  height={photos.about.height}
                  loading="lazy"
                />
              </div>
            </div>
            <div className="d3-about__copy">
              <p className="d3-kicker">{about.eyebrow}</p>
              <h2 id="d3-about-title" className="d3-h2">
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
              <blockquote className="d3-pull">
                <p>{about.statement}</p>
              </blockquote>
              <dl className="d3-stats">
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
              <Cta label={about.cta} tone="ghost" />
            </div>
          </div>
        </section>

        {/* REFERENCJE */}
        <section className="d3-section d3-section--wine" aria-labelledby="d3-refs-title">
          <div className="d3-wrap">
            <h2 id="d3-refs-title" className="d3-h2 d3-h2--light">
              Referencje
            </h2>
            <ul className="d3-refs">
              {references.map((r) => (
                <li key={r.id}>
                  <figure>
                    <blockquote>
                      <p>„{r.quote}”</p>
                    </blockquote>
                    <figcaption>
                      <span className="d3-refs__logo">
                        <img src={r.logo} alt={r.company} loading="lazy" />
                      </span>
                      <span>
                        <strong>{r.author}</strong>
                        <span>{r.position}</span>
                      </span>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
            <div className="d3-proof">
              <p className="d3-proof__title">
                Case study: {caseStudy.industry}, {caseStudy.period}
              </p>
              <dl className="d3-proof__row">
                {caseStudy.results.map((r) => (
                  <div key={r.label}>
                    <dd>{r.value}</dd>
                    <dt>{r.label}</dt>
                  </div>
                ))}
              </dl>
              <a href={caseStudyHref} className="d3-link d3-link--light">
                Przeczytaj case study
              </a>
            </div>
          </div>
        </section>

        {/* KORZYŚCI */}
        <section className="d3-section" aria-labelledby="d3-gain-title">
          <div className="d3-wrap">
            <div className="d3-head">
              <p className="d3-kicker">{benefits.eyebrow}</p>
              <h2 id="d3-gain-title" className="d3-h2">
                {benefits.title}
              </h2>
              <p className="d3-lede">{benefits.lede}</p>
            </div>
            <ul className="d3-gains">
              {benefits.items.map((b) => (
                <li key={b.title}>
                  <h3>{b.title}</h3>
                  <p>{b.description}</p>
                </li>
              ))}
            </ul>
            <p className="d3-big">{benefits.closing}</p>
          </div>
        </section>

        {/* BAZA WIEDZY */}
        <section className="d3-section d3-section--tint" aria-labelledby="d3-articles-title">
          <div className="d3-wrap">
            <div className="d3-head d3-head--row">
              <h2 id="d3-articles-title" className="d3-h2">
                Baza wiedzy
              </h2>
              <a href="/baza-wiedzy" className="d3-link">
                Wszystkie artykuły
              </a>
            </div>
            <ul className="d3-articles">
              {articles.map((a) => (
                <li key={a.slug}>
                  <a href={a.href} className="d3-article">
                    <img src={a.image} alt="" loading="lazy" width={1100} height={619} />
                    <span className="d3-article__meta">
                      {a.category}, {formatDate(a.date)}, {a.readTime}
                    </span>
                    <span className="d3-article__title">{a.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* KONTAKT */}
        <section className="d3-contact" aria-labelledby="d3-contact-title">
          <div className="d3-wrap d3-contact__in">
            <div className="d3-contact__copy">
              <p className="d3-kicker">{contact.eyebrow}</p>
              <h2 id="d3-contact-title" className="d3-h2">
                {contact.title}
              </h2>
              <p className="d3-lede">{contact.lede}</p>
              <div className="d3-hero__cta">
                <Cta label={contact.cta} />
                <span>{contact.note}</span>
              </div>
            </div>
            <div className="d3-arch d3-arch--desk">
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

      <footer className="d3-footer">
        <div className="d3-wrap">
          <div className="d3-footer__grid">
            <div className="d3-footer__brand">
              <Logo />
              <p>
                {brand.person}, {brand.role}
              </p>
              <a href={brand.linkedin} className="d3-link">
                LinkedIn
              </a>
            </div>
            <div>
              <h2 className="d3-footer__h">{certificates.title}</h2>
              <p className="d3-footer__lede">{certificates.lede}</p>
              <ul className="d3-footer__certs">
                {certificates.items.map((c) => (
                  <li key={c.label}>
                    <a href={c.href}>{c.label}</a>
                  </li>
                ))}
              </ul>
              <div className="d3-badges">
                {certificates.badges.map((b) => (
                  <img key={b.alt} src={b.src} alt={b.alt} width={88} height={88} loading="lazy" />
                ))}
              </div>
            </div>
          </div>
          <div className="d3-footer__bottom">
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
