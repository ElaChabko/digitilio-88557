/**
 * r2/d1 „Dziennik decyzji, jasny” – rodzina r1:d2.
 * Dowód przed obietnicą, ale jasno, fioletowo i z oddechem: referencje tuż pod pierwszym
 * ekranem, wynik case study (wykres wzrostu) otwarty od razu, a pod nim dziennik decyzji,
 * które do niego doprowadziły. Archivo w dwóch szerokościach, lawenda, ametyst, morska zieleń danych.
 */
import "@lab/kit/tailwind.css";
import "./style.css";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { FileText, Menu } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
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
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { afterColon, channelNames, cs, facts, pl, sentence, usePrefersDark, useFloatingCta, type Channel } from "./data";

/* ------------------------------------------------------------------ */
/* Kolory serii                                                         */
/* ------------------------------------------------------------------ */

const palette = (dark: boolean) =>
  dark
    ? { Facebook: "#4FD1C1", Instagram: "#B99CFF", grid: "#3a2c58", ink: "#f3eeff", muted: "#c4b6e4" }
    : { Facebook: "#0A7D74", Instagram: "#6A3FD8", grid: "#ddd3f3", ink: "#1f1238", muted: "#5a4c70" };

/* ------------------------------------------------------------------ */
/* Małe elementy                                                       */
/* ------------------------------------------------------------------ */

function Cta({ label, tone = "solid", className = "" }: { label: string; tone?: "solid" | "onplane"; className?: string }) {
  return (
    <button type="button" className={`d1-btn d1-btn--${tone} ${className}`} onClick={openContact}>
      {label}
    </button>
  );
}

function Logo() {
  return (
    <a href="#top" className="d1-logo" aria-label="Digitilio – początek strony">
      <img src={brand.logoNav} alt="" width={36} height={36} />
      <span>{brand.name}</span>
    </a>
  );
}

function Tip({
  active,
  payload,
  label,
  unit,
}: {
  active?: boolean;
  payload?: { name: string; value: number; color?: string; payload?: { name?: string } }[];
  label?: string;
  unit: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="d1-tip">
      {label && <p className="d1-tip__label">{label}</p>}
      {payload.map((p) => (
        <p key={p.name}>
          <span className="d1-tip__dot" style={{ background: p.color }} aria-hidden="true" />
          {p.payload?.name ?? p.name}: <strong>{pl(p.value)}</strong> {unit}
        </p>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Wykres wzrostu (otwarty od razu)                                     */
/* ------------------------------------------------------------------ */

function GrowthChart({ focus }: { focus: Channel | null }) {
  const c = palette(usePrefersDark());
  const [fromLabel, toLabel] = cs.growth.items[0].period.split(" → ");
  const data = [
    { m: fromLabel, Facebook: facts.followers.Facebook.from, Instagram: facts.followers.Instagram.from },
    { m: toLabel, Facebook: facts.followers.Facebook.to, Instagram: facts.followers.Instagram.to },
  ];
  return (
    <figure className="d1-growth__chart">
      <figcaption className="d1-sr">Obserwujący, {cs.growth.items[0].period}</figcaption>
      <div className="d1-growth__plot">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 28, right: 44, bottom: 4, left: 44 }}>
            <CartesianGrid vertical={false} stroke={c.grid} />
            <XAxis
              dataKey="m"
              axisLine={false}
              tickLine={false}
              tick={{ fill: c.muted, fontSize: 13 }}
              padding={{ left: 6, right: 6 }}
            />
            <YAxis hide domain={[0, 2000]} />
            <Tooltip content={<Tip unit="obserwujących" />} cursor={{ stroke: c.grid }} />
            {channelNames.map((n) => (
              <Line
                key={n}
                dataKey={n}
                name={n}
                stroke={c[n]}
                strokeWidth={focus && focus !== n ? 1.5 : 3}
                strokeOpacity={focus && focus !== n ? 0.35 : 1}
                dot={{ r: 6, strokeWidth: 0, fill: c[n], fillOpacity: focus && focus !== n ? 0.35 : 1 }}
                activeDot={{ r: 8 }}
                isAnimationActive={false}
              >
                <LabelList dataKey={n} position="top" offset={12} className="d1-chart__label" fill={c.ink} />
              </Line>
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
      <table className="d1-sr">
        <caption>Wzrost liczby obserwujących</caption>
        <tbody>
          {cs.growth.items.map((i) => (
            <tr key={i.name}>
              <th scope="row">{i.name}</th>
              <td>
                {i.from} → {i.to}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

function ResultBoard() {
  const [focus, setFocus] = useState<Channel | null>(null);
  const c = palette(usePrefersDark());
  return (
    <div className="d1-growth">
      <div className="d1-growth__head">
        <p className="d1-growth__kicker">{cs.growth.items[0].period}</p>
        <h3 className="d1-growth__title">{sentence(afterColon(cs.growth.title))}</h3>
      </div>
      <GrowthChart focus={focus} />
      <ul className="d1-growth__legend" aria-label="Obserwujący według kanału">
        {cs.growth.items.map((i) => (
          <li key={i.name}>
            <button
              type="button"
              className="d1-growth__chan"
              aria-pressed={focus === i.name}
              onClick={() => setFocus(focus === i.name ? null : (i.name as Channel))}
              onMouseEnter={() => setFocus(i.name as Channel)}
              onMouseLeave={() => setFocus(null)}
            >
              <span className="d1-growth__swatch" style={{ background: c[i.name as Channel] }} aria-hidden="true" />
              <span className="d1-growth__name">{i.name}</span>
              <span className="d1-growth__vals">
                {i.from} <span aria-hidden="true">→</span>
                <span className="d1-sr">do</span> <strong>{i.to}</strong>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <dl className="d1-results">
        {caseStudy.results.slice(1).map((r) => (
          <div key={r.label}>
            <dt>{r.label}</dt>
            <dd>{r.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Porównanie kanałów (Decyzja 3)                                       */
/* ------------------------------------------------------------------ */

function ComparisonChart() {
  const c = palette(usePrefersDark());
  const data = channelNames.map((n) => ({ name: n, value: facts.july[n].visits }));
  return (
    <figure className="d1-cmp">
      <figcaption className="d1-cmp__cap">Odwiedziny w lipcu przy niemal identycznym wydatku</figcaption>
      <div className="d1-cmp__plot">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 0, right: 64, bottom: 0, left: 0 }} barCategoryGap={14}>
            <XAxis type="number" hide domain={[0, 2000]} />
            <YAxis
              type="category"
              dataKey="name"
              width={84}
              axisLine={false}
              tickLine={false}
              tick={{ fill: c.ink, fontSize: 14 }}
            />
            <Tooltip cursor={{ fillOpacity: 0.06 }} content={<Tip unit="odwiedzin" />} />
            <Bar dataKey="value" name="Odwiedziny" barSize={22} radius={[0, 6, 6, 0]} isAnimationActive={false}>
              {data.map((d) => (
                <Cell key={d.name} fill={c[d.name as Channel]} />
              ))}
              <LabelList dataKey="value" position="right" className="d1-chart__label" fill={c.ink} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <table className="d1-sr">
        <caption>Porównanie kanałów w lipcu</caption>
        <tbody>
          {cs.d3.items.map((i) => (
            <tr key={i.name}>
              <th scope="row">{i.name}</th>
              <td>
                {i.primaryValue} {i.primaryLabel}
              </td>
              <td>
                {i.secondaryValue} {i.secondaryLabel}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Dziennik decyzji                                                     */
/* ------------------------------------------------------------------ */

function Figures({ items }: { items: { value: string; label: string }[] }) {
  return (
    <dl className="d1-figs">
      {items.map((s) => (
        <div key={s.label}>
          <dt>{s.label}</dt>
          <dd>{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}

const entries = [
  { id: "start", when: "grudzień", tag: "Punkt wyjścia", title: cs.start.title },
  { id: "d1", when: "luty", tag: "Decyzja 1", title: sentence(afterColon(cs.d1.title)) },
  { id: "d2", when: "kolejny etap", tag: "Decyzja 2", title: sentence(afterColon(cs.d2.title)) },
  { id: "d3", when: "czerwiec – lipiec", tag: "Decyzja 3", title: sentence(afterColon(cs.d3.title)) },
];

function DecisionLog() {
  return (
    <Accordion type="single" collapsible defaultValue="start" className="d1-log">
      {entries.map((e, n) => (
        <AccordionItem key={e.id} value={e.id} className="d1-log__item">
          <AccordionTrigger className="d1-log__trigger">
            <span className="d1-log__n" aria-hidden="true">
              {String(n + 1).padStart(2, "0")}
            </span>
            <span className="d1-log__meta">
              <span className="d1-log__tag">{e.tag}</span>
              <span className="d1-log__when">{e.when}</span>
            </span>
            <span className="d1-log__title">{e.title}</span>
          </AccordionTrigger>
          <AccordionContent className="d1-log__body">
            {e.id === "start" && (
              <>
                <p>{cs.start.paragraphs[2]}</p>
                {cs.start.stats && <Figures items={cs.start.stats} />}
                <p className="d1-small">{cs.start.paragraphs[3]}</p>
              </>
            )}
            {e.id === "d1" && (
              <>
                {cs.d1.flow && (
                  <ol className="d1-flow" aria-label="Struktura kampanii">
                    {cs.d1.flow.map((f) => (
                      <li key={f.label}>{f.label}</li>
                    ))}
                  </ol>
                )}
                <p>{cs.d1.paragraphs[2]}</p>
                {cs.d1.stats && <Figures items={cs.d1.stats.slice(1)} />}
                {cs.d1.statement && <p className="d1-verdict">{cs.d1.statement}</p>}
              </>
            )}
            {e.id === "d2" && (
              <>
                <p>{cs.d2.paragraphs[0]}</p>
                <p className="d1-verdict">{cs.d2.paragraphs[1]}</p>
                <p>{cs.d2.paragraphs[2]}</p>
              </>
            )}
            {e.id === "d3" && (
              <>
                <p>{cs.d3.intro[0]}</p>
                <ComparisonChart />
                <dl className="d1-figs d1-figs--two">
                  {cs.d3.items.map((it) => (
                    <div key={it.name}>
                      <dt>
                        {it.name}, {it.secondaryLabel}
                      </dt>
                      <dd>{it.secondaryValue}</dd>
                    </div>
                  ))}
                </dl>
                <p>{cs.d3.paragraphs[3]}</p>
                {cs.d3.statement && <p className="d1-verdict">{cs.d3.statement}</p>}
              </>
            )}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

/* ------------------------------------------------------------------ */
/* Referencje                                                           */
/* ------------------------------------------------------------------ */

function References() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const r = references[active];
  return (
    <div className="d1-refs">
      <div className="d1-refs__logos" role="group" aria-label="Wybierz referencję">
        {references.map((ref, i) => (
          <button
            key={ref.id}
            type="button"
            className="d1-refs__logo"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
          >
            <img src={ref.logo} alt={ref.company} loading="lazy" />
          </button>
        ))}
      </div>
      <div className="d1-refs__stage" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.figure
            key={r.id}
            className="d1-refs__fig"
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <blockquote>
              <p className="d1-refs__quote">„{r.quote}”</p>
            </blockquote>
            <figcaption className="d1-refs__who">
              <span>
                <strong>{r.author}</strong>
                <span>{r.position}</span>
              </span>
              <Dialog>
                <DialogTrigger className="d1-refs__letter">
                  <FileText aria-hidden="true" />
                  Zobacz list referencyjny
                </DialogTrigger>
                <DialogContent className="d1-dialog">
                  <DialogTitle className="d1-dialog__title">Referencje: {r.company}</DialogTitle>
                  <DialogDescription className="d1-dialog__desc">
                    {r.author}, {r.position}
                  </DialogDescription>
                  <div className="d1-dialog__scroll">
                    <img src={r.letterImage} alt={`List referencyjny od ${r.company}`} />
                  </div>
                  <a href={r.letterPdf} className="d1-link">
                    Pobierz PDF
                  </a>
                </DialogContent>
              </Dialog>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Proces z osią postępu                                                */
/* ------------------------------------------------------------------ */

function ProcessSpine() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <ol className="d1-spine" ref={ref}>
      <span className="d1-spine__line" aria-hidden="true">
        <motion.span style={{ scaleY: reduce ? 1 : scaleY }} />
      </span>
      {process.steps.map((s) => (
        <li key={s.number}>
          <span className="d1-spine__num" aria-hidden="true">
            {s.number}
          </span>
          <div>
            <h3>{s.title}</h3>
            <p>{s.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------------ */
/* Nagłówek                                                            */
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
        <button type="button" className="d1-btn d1-btn--solid d1-btn--small d1-header__cta" onClick={openContact}>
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

function FloatingCta() {
  const show = useFloatingCta("d1-hero", ["kontakt", "d1-footer"]);
  const reduce = useReducedMotion();
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="d1-float"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <button type="button" className="d1-btn d1-btn--solid d1-float__btn" onClick={openContact}>
            {cta.nav}
            <span className="d1-float__note">{cta.noteShort}</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/* Strona                                                              */
/* ------------------------------------------------------------------ */

export default function DziennikJasny() {
  const [firstAbout, secondAbout] = about.paragraphs;
  const [nameLead, nameRest] = firstAbout.split(brand.person);
  const proof = caseStudy.results[0];

  return (
    <div className="d1" id="top">
      <a href="#main" className="d1-skip">
        Przejdź do treści
      </a>
      <Header />

      <main id="main">
        {/* HERO */}
        <section className="d1-hero" id="d1-hero" aria-labelledby="d1-hero-title">
          <div className="d1-wrap d1-hero__grid">
            <div className="d1-hero__copy">
              <h1 id="d1-hero-title" className="d1-hero__title">
                <span className="d1-hero__lead">{hero.titleLead}</span>{" "}
                <span className="d1-hero__accent">{hero.titleAccent}</span>
              </h1>
              <div className="d1-hero__cta">
                <Cta label={hero.cta} />
                <span className="d1-hero__note">{hero.note}</span>
              </div>
            </div>
            <figure className="d1-hero__photo">
              <img
                src={photos.portrait.src}
                alt={photos.portrait.alt}
                width={photos.portrait.width}
                height={photos.portrait.height}
              />
              <figcaption className="d1-hero__proof">
                <span className="d1-hero__proofval">{proof.value}</span>
                <span className="d1-hero__prooflabel">{proof.label}</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* REFERENCJE – zaraz pod pierwszym ekranem */}
        <section className="d1-section d1-refs-section" aria-labelledby="d1-refs-title">
          <div className="d1-wrap">
            <h2 id="d1-refs-title" className="d1-label">
              Referencje
            </h2>
            <References />
          </div>
        </section>

        {/* CASE STUDY: wynik, potem dziennik */}
        <section className="d1-section d1-case" id="case-study" aria-labelledby="d1-case-title">
          <div className="d1-wrap">
            <div className="d1-case__head">
              <p className="d1-label">
                Case study <span className="d1-label__meta">{caseStudy.period}</span>
              </p>
              <h2 id="d1-case-title" className="d1-h2">
                {caseStudy.title}
              </h2>
              <p className="d1-lede">{caseStudy.lead.split(". ")[0]}.</p>
            </div>

            <ResultBoard />

            <div className="d1-case__log">
              <div className="d1-case__loghead">
                <h3 className="d1-h3">Jak do tego doszliśmy</h3>
                <p>{cs.summary.opening}</p>
              </div>
              <DecisionLog />
            </div>

            <div className="d1-case__end">
              <div className="d1-spot">
                <p className="d1-spot__value">{cs.spotlight.value}</p>
                <p className="d1-spot__label">{cs.spotlight.label}</p>
                {cs.spotlight.statement && <p className="d1-spot__verdict">{cs.spotlight.statement}</p>}
              </div>
              <aside className="d1-note" aria-label={cs.note.eyebrow}>
                <p className="d1-note__title">{cs.note.eyebrow}</p>
                <p>{cs.note.paragraphs[0]}</p>
                <a href={caseStudyHref} className="d1-link">
                  Przeczytaj całe case study
                </a>
              </aside>
            </div>
          </div>
        </section>

        {/* O MNIE + LICZBY */}
        <section className="d1-about" id="o-mnie" aria-labelledby="d1-about-title">
          <div className="d1-wrap d1-about__grid">
            <dl className="d1-stats">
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
            <div className="d1-about__photo">
              <img
                src={photos.about.src}
                alt={photos.about.alt}
                width={photos.about.width}
                height={photos.about.height}
                loading="lazy"
              />
            </div>
            <div className="d1-about__copy">
              <p className="d1-label d1-label--onplane">{about.eyebrow}</p>
              <h2 id="d1-about-title" className="d1-h2">
                {about.title}
              </h2>
              <p>
                {nameLead}
                <strong>{brand.person}</strong>
                {nameRest}
              </p>
              <p>{secondAbout}</p>
              <p className="d1-about__statement">{about.statement}</p>
              <Cta label={about.cta} tone="onplane" />
            </div>
          </div>
        </section>

        {/* PROBLEM */}
        <section className="d1-section" aria-labelledby="d1-problem-title">
          <div className="d1-wrap d1-split">
            <div>
              <p className="d1-label">{problem.eyebrow}</p>
              <h2 id="d1-problem-title" className="d1-h2">
                {problem.title}
              </h2>
            </div>
            <div>
              <p className="d1-lede">{problem.lede}</p>
              <ul className="d1-rows">
                {problem.items.map((p) => (
                  <li key={p.number}>
                    <h3>{p.title}</h3>
                    <p>{p.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* USŁUGI */}
        <section className="d1-section d1-services" id="uslugi" aria-labelledby="d1-services-title">
          <div className="d1-wrap d1-split">
            <div>
              <p className="d1-label">{services.eyebrow}</p>
              <h2 id="d1-services-title" className="d1-h2">
                {services.title}
              </h2>
              <p className="d1-lede">{services.lede}</p>
            </div>
            <div>
              <Accordion type="single" collapsible defaultValue={services.items[0].number} className="d1-acc">
                {services.items.map((s) => (
                  <AccordionItem key={s.number} value={s.number} className="d1-acc__item">
                    <AccordionTrigger className="d1-acc__trigger">
                      <span className="d1-acc__num">{s.number}</span>
                      <span className="d1-acc__title">{s.title}</span>
                    </AccordionTrigger>
                    <AccordionContent className="d1-acc__body">{s.description}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
              <p className="d1-closing">{services.closing}</p>
            </div>
          </div>
        </section>

        {/* PROCES */}
        <section className="d1-section" id="jak-pracuje" aria-labelledby="d1-process-title">
          <div className="d1-wrap d1-split">
            <div className="d1-split__sticky">
              <p className="d1-label">{process.eyebrow}</p>
              <h2 id="d1-process-title" className="d1-h2">
                {process.title}
              </h2>
              <p className="d1-lede">{process.lede}</p>
            </div>
            <div>
              <ProcessSpine />
              <p className="d1-closing">{process.closing}</p>
            </div>
          </div>
        </section>

        {/* DLA KOGO + CO ZYSKUJESZ */}
        <section className="d1-section d1-fit" aria-labelledby="d1-fit-title">
          <div className="d1-wrap">
            <p className="d1-label">{forWhom.eyebrow}</p>
            <h2 id="d1-fit-title" className="d1-h2 d1-h2--wide">
              {forWhom.title}
            </h2>
            <div className="d1-fit__grid">
              <ul className="d1-fit__list">
                {forWhom.situations.map((s) => (
                  <li key={s.title}>
                    <h3>{s.title}</h3>
                    <p>{s.description}</p>
                  </li>
                ))}
              </ul>
              <div className="d1-gain">
                <h3 className="d1-gain__title">{benefits.title}</h3>
                <ul>
                  {benefits.items.map((b) => (
                    <li key={b.title}>
                      <strong>{b.title}</strong>
                      <span>{b.description}</span>
                    </li>
                  ))}
                </ul>
                <p className="d1-gain__closing">{benefits.closing}</p>
              </div>
            </div>
          </div>
        </section>

        {/* KONTAKT */}
        <section className="d1-contact" id="kontakt" aria-labelledby="d1-contact-title">
          <div className="d1-wrap d1-contact__in">
            <p className="d1-label d1-label--onplane">{contact.eyebrow}</p>
            <h2 id="d1-contact-title">{contact.title}</h2>
            <p className="d1-contact__lede">{contact.lede}</p>
            <div className="d1-contact__cta">
              <Cta label={contact.cta} tone="onplane" />
              <span>{contact.note}</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="d1-footer" id="d1-footer">
        <div className="d1-wrap">
          <div className="d1-footer__grid">
            <div className="d1-footer__brand">
              <Logo />
              <p>
                {brand.person}, {brand.role}
              </p>
              <a href={brand.linkedin} className="d1-link">
                LinkedIn
              </a>
            </div>
            <div>
              <h2 className="d1-footer__h">{certificates.title}</h2>
              <ul className="d1-footer__certs">
                {certificates.items.map((c) => (
                  <li key={c.label}>
                    <a href={c.href}>{c.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="d1-badges">
              {certificates.badges.map((b) => (
                <img key={b.alt} src={b.src} alt={b.alt} width={72} height={72} loading="lazy" />
              ))}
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

      <FloatingCta />
    </div>
  );
}
