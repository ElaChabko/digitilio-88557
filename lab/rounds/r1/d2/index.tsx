/**
 * d2 „Dziennik decyzji” – dowód przed obietnicą.
 * Wąski Archivo, oberżyna i morski błękit danych. Główna interakcja: prawdziwe case study
 * (Meta Ads, gabinet podologiczny) jako dziennik pięciu etapów z wykresami z danych case study.
 * Do tego referencje z podglądem listów i proces z osią postępu przy przewijaniu.
 */
import "@lab/kit/tailwind.css";
import "./style.css";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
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
import type { CaseStudySection } from "@/content/caseStudies/types";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

/* ------------------------------------------------------------------ */
/* Dane case study (tylko z src/content/caseStudies)                    */
/* ------------------------------------------------------------------ */

type Of<T extends CaseStudySection["type"]> = Extract<CaseStudySection, { type: T }>;
const pick = <T extends CaseStudySection["type"]>(type: T, nth = 0) =>
  caseStudy.sections.filter((s): s is Of<T> => s.type === type)[nth];

const start = pick("text", 0);
const d1 = pick("decision", 0);
const d2 = pick("decision", 1);
const d3 = pick("comparison", 0);
const growth = pick("growth", 0);
const spotlight = pick("spotlight", 0);
const note = pick("note", 0);
const finale = pick("final", 0);

/** „Decyzja 1: najpierw …” -> „najpierw …” */
const afterColon = (t: string) => (t.includes(": ") ? t.slice(t.indexOf(": ") + 2) : t);
const sentence = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

/** Liczby w formacie case study (np. „1826”, „443”) -> number dla wykresu. */
const num = (v: string) => Number(v.replace(/\s/g, "").replace(",", "."));

/* ------------------------------------------------------------------ */
/* Kolory serii (sprawdzone walidatorem dataviz: jasny i ciemny)        */
/* ------------------------------------------------------------------ */

function usePrefersDark() {
  const [dark, setDark] = useState(() => window.matchMedia("(prefers-color-scheme: dark)").matches);
  useEffect(() => {
    const m = window.matchMedia("(prefers-color-scheme: dark)");
    const on = () => setDark(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return dark;
}

const seriesColors = (dark: boolean) =>
  dark ? { Facebook: "#2BA6B8", Instagram: "#9C78E6", grid: "#3a2a48" } : { Facebook: "#008A9C", Instagram: "#7B4FD0", grid: "#e1dbe8" };

/* ------------------------------------------------------------------ */
/* Małe elementy                                                       */
/* ------------------------------------------------------------------ */

function Cta({ label, tone = "solid" }: { label: string; tone?: "solid" | "light" }) {
  return (
    <button type="button" className={`d2-btn d2-btn--${tone}`} onClick={openContact}>
      {label}
    </button>
  );
}

function Logo() {
  return (
    <a href="#top" className="d2-logo" aria-label="Digitilio – początek strony">
      <img src={brand.logoNav} alt="" width={36} height={36} />
      <span>{brand.name}</span>
    </a>
  );
}

function Figures({ items }: { items: { value: string; label: string }[] }) {
  return (
    <dl className="d2-figs">
      {items.map((s) => (
        <div key={s.label}>
          <dd>{s.value}</dd>
          <dt>{s.label}</dt>
        </div>
      ))}
    </dl>
  );
}

/* ------------------------------------------------------------------ */
/* Wykresy                                                             */
/* ------------------------------------------------------------------ */

function ChartTip({ active, payload, label, unit }: { active?: boolean; payload?: { name: string; value: number; color?: string; payload?: { name?: string } }[]; label?: string; unit: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="d2-tip">
      {label && <p className="d2-tip__label">{label}</p>}
      {payload.map((p) => (
        <p key={p.name}>
          <span className="d2-tip__swatch" style={{ background: p.color }} aria-hidden="true" />
          {p.payload?.name ?? p.name}: <strong>{p.value.toLocaleString("pl-PL")}</strong> {unit}
        </p>
      ))}
    </div>
  );
}

function ComparisonChart() {
  const dark = usePrefersDark();
  const c = seriesColors(dark);
  const data = d3.items.map((i) => ({ name: i.name, value: num(i.primaryValue) }));
  return (
    <figure className="d2-chart">
      <figcaption className="d2-chart__cap">Odwiedziny w lipcu przy niemal identycznym wydatku</figcaption>
      <div className="d2-chart__plot d2-chart__plot--bars">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 4, right: 72, bottom: 4, left: 0 }} barCategoryGap={18}>
            <CartesianGrid horizontal={false} stroke={c.grid} />
            <XAxis type="number" hide domain={[0, 2000]} />
            <YAxis type="category" dataKey="name" width={88} axisLine={false} tickLine={false} />
            <Tooltip cursor={{ fillOpacity: 0.06 }} content={<ChartTip unit="odwiedzin" />} />
            <Bar dataKey="value" name="Odwiedziny" barSize={24} radius={[0, 4, 4, 0]} isAnimationActive={false}>
              {data.map((d) => (
                <Cell key={d.name} fill={c[d.name as "Facebook" | "Instagram"]} />
              ))}
              <LabelList dataKey="value" position="right" className="d2-chart__label" />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <table className="d2-sr">
        <caption>Porównanie kanałów w lipcu</caption>
        <tbody>
          {d3.items.map((i) => (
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

function GrowthChart() {
  const dark = usePrefersDark();
  const c = seriesColors(dark);
  const [fromLabel, toLabel] = growth.items[0].period.split(" → ");
  const data = [
    { m: fromLabel, ...Object.fromEntries(growth.items.map((i) => [i.name, num(i.from)])) },
    { m: toLabel, ...Object.fromEntries(growth.items.map((i) => [i.name, num(i.to)])) },
  ];
  return (
    <figure className="d2-chart">
      <figcaption className="d2-chart__cap">Obserwujący, {growth.items[0].period}</figcaption>
      <ul className="d2-legend" aria-hidden="true">
        {growth.items.map((i) => (
          <li key={i.name}>
            <span style={{ background: c[i.name as "Facebook" | "Instagram"] }} />
            {i.name}
          </li>
        ))}
      </ul>
      <div className="d2-chart__plot d2-chart__plot--lines">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 24, right: 48, bottom: 4, left: 48 }}>
            <CartesianGrid vertical={false} stroke={c.grid} />
            <XAxis dataKey="m" axisLine={false} tickLine={false} padding={{ left: 8, right: 8 }} />
            <YAxis hide domain={[0, 2000]} />
            <Tooltip content={<ChartTip unit="obserwujących" />} />
            {growth.items.map((i) => (
              <Line
                key={i.name}
                dataKey={i.name}
                name={i.name}
                stroke={c[i.name as "Facebook" | "Instagram"]}
                strokeWidth={2}
                dot={{ r: 5, strokeWidth: 2, fill: c[i.name as "Facebook" | "Instagram"] }}
                activeDot={{ r: 7 }}
                isAnimationActive={false}
              >
                <LabelList dataKey={i.name} position="top" offset={10} className="d2-chart__label" />
              </Line>
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
      <table className="d2-sr">
        <caption>Wzrost liczby obserwujących</caption>
        <tbody>
          {growth.items.map((i) => (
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

/* ------------------------------------------------------------------ */
/* Dziennik case study                                                 */
/* ------------------------------------------------------------------ */

const stages = [
  { id: "start", tab: "Punkt wyjścia", short: start.title },
  { id: "d1", tab: "Decyzja 1", short: sentence(afterColon(d1.title)) },
  { id: "d2", tab: "Decyzja 2", short: sentence(afterColon(d2.title)) },
  { id: "d3", tab: "Decyzja 3", short: sentence(afterColon(d3.title)) },
  { id: "result", tab: "Rezultat", short: sentence(afterColon(growth.title)) },
];

function CaseLog() {
  const [stage, setStageRaw] = useState(stages[0].id);
  const logRef = useRef<HTMLDivElement>(null);
  const i = stages.findIndex((s) => s.id === stage);
  const next = stages[i + 1];
  const setStage = (id: string) => {
    setStageRaw(id);
    const top = logRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) logRef.current?.scrollIntoView({ block: "start" });
  };

  const Next = () =>
    next ? (
      <button type="button" className="d2-next" onClick={() => setStage(next.id)}>
        Dalej: {next.tab.toLowerCase()}
      </button>
    ) : (
      <div className="d2-log__end">
        <p>{finale.ctaText}</p>
        <Cta label={finale.ctaButton} />
      </div>
    );

  return (
    <Tabs ref={logRef} value={stage} onValueChange={setStage} orientation="vertical" className="d2-log">
      <TabsList className="d2-log__index" aria-label="Etapy case study">
        {stages.map((s, n) => (
          <TabsTrigger key={s.id} value={s.id} className="d2-log__tab" data-past={n < i || undefined}>
            <span className="d2-log__tabname">{s.tab}</span>
            <span className="d2-log__tabshort">{s.short}</span>
          </TabsTrigger>
        ))}
      </TabsList>

      <div className="d2-log__panels">
        <TabsContent value="start" className="d2-log__panel">
          <h3>{start.title}</h3>
          <p>{start.paragraphs[1]}</p>
          {start.stats && <Figures items={start.stats} />}
          <p className="d2-small">{start.paragraphs[3]}</p>
          <Next />
        </TabsContent>

        <TabsContent value="d1" className="d2-log__panel">
          <h3>{d1.title}</h3>
          {d1.flow && (
            <ol className="d2-flow" aria-label="Struktura kampanii">
              {d1.flow.map((f) => (
                <li key={f.label}>{f.label}</li>
              ))}
            </ol>
          )}
          <p>{d1.paragraphs[0]}</p>
          <p>{d1.paragraphs[2]}</p>
          {d1.stats && <Figures items={d1.stats} />}
          {d1.statement && <p className="d2-verdict">{d1.statement}</p>}
          <Next />
        </TabsContent>

        <TabsContent value="d2" className="d2-log__panel">
          <h3>{d2.title}</h3>
          <p>{d2.paragraphs[0]}</p>
          <p className="d2-verdict">{d2.paragraphs[1]}</p>
          <p>{d2.paragraphs[2]}</p>
          <Next />
        </TabsContent>

        <TabsContent value="d3" className="d2-log__panel">
          <h3>{d3.title}</h3>
          <p>{d3.intro[0]}</p>
          <ComparisonChart />
          <dl className="d2-figs d2-figs--two">
            {d3.items.map((it) => (
              <div key={it.name}>
                <dd>{it.secondaryValue}</dd>
                <dt>
                  {it.name}, {it.secondaryLabel}
                </dt>
              </div>
            ))}
          </dl>
          <p>{d3.paragraphs[3]}</p>
          {d3.statement && <p className="d2-verdict">{d3.statement}</p>}
          <Next />
        </TabsContent>

        <TabsContent value="result" className="d2-log__panel">
          <h3>{growth.title}</h3>
          <p>{growth.paragraphs[0]}</p>
          <div className="d2-spot">
            <p className="d2-spot__value">{spotlight.value}</p>
            <p className="d2-spot__label">{spotlight.label}</p>
            {spotlight.statement && <p className="d2-verdict">{spotlight.statement}</p>}
          </div>
          <aside className="d2-note" aria-label={note.eyebrow}>
            <p className="d2-note__title">{note.eyebrow}</p>
            <p>{note.paragraphs[0]}</p>
          </aside>
          <Next />
        </TabsContent>
      </div>
    </Tabs>
  );
}

/* ------------------------------------------------------------------ */
/* Proces z osią postępu                                               */
/* ------------------------------------------------------------------ */

function ProcessSpine() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <ol className="d2-spine" ref={ref}>
      <span className="d2-spine__line" aria-hidden="true">
        <motion.span style={{ scaleY: reduce ? 1 : scaleY }} />
      </span>
      {process.steps.map((s) => (
        <li key={s.number}>
          <span className="d2-spine__num" aria-hidden="true">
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
/* Referencje z listami                                                */
/* ------------------------------------------------------------------ */

function Letters() {
  return (
    <Tabs defaultValue={references[0].id} className="d2-refs">
      <TabsList className="d2-refs__list" aria-label="Wybierz referencję">
        {references.map((r) => (
          <TabsTrigger key={r.id} value={r.id} className="d2-refs__tab">
            <span className="d2-refs__logo">
              <img src={r.logo} alt="" loading="lazy" />
            </span>
            <span>{r.company}</span>
          </TabsTrigger>
        ))}
      </TabsList>
      {references.map((r) => (
        <TabsContent key={r.id} value={r.id} className="d2-refs__panel">
          <figure>
            <blockquote>
              <p className="d2-refs__quote">„{r.quote}”</p>
              <p className="d2-refs__desc">{r.description}</p>
            </blockquote>
            <figcaption>
              <strong>{r.author}</strong>
              <span>{r.position}</span>
            </figcaption>
          </figure>
          <Dialog>
            <DialogTrigger className="d2-refs__letter">
              <img src={r.letterImage} alt="" loading="lazy" />
              <span>
                <FileText aria-hidden="true" />
                Zobacz list referencyjny
              </span>
            </DialogTrigger>
            <DialogContent className="d2-dialog">
              <DialogTitle className="d2-dialog__title">Referencje: {r.company}</DialogTitle>
              <DialogDescription className="d2-dialog__desc">
                {r.author}, {r.position}
              </DialogDescription>
              <div className="d2-dialog__scroll">
                <img src={r.letterImage} alt={`List referencyjny od ${r.company}`} />
              </div>
              <a href={r.letterPdf} className="d2-link">
                Pobierz PDF
              </a>
            </DialogContent>
          </Dialog>
        </TabsContent>
      ))}
    </Tabs>
  );
}

/* ------------------------------------------------------------------ */
/* Nagłówek                                                            */
/* ------------------------------------------------------------------ */

function Header() {
  return (
    <header className="d2-header">
      <div className="d2-wrap d2-header__in">
        <Logo />
        <nav aria-label="Główna" className="d2-nav">
          {nav.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
          <a href={languageLink.href} lang="en" aria-label="English version">
            {languageLink.label}
          </a>
        </nav>
        <button type="button" className="d2-btn d2-btn--solid d2-btn--small d2-header__cta" onClick={openContact}>
          {cta.nav}
        </button>
        <Sheet>
          <SheetTrigger className="d2-burger" aria-label="Menu">
            <Menu aria-hidden="true" />
          </SheetTrigger>
          <SheetContent side="right" className="d2-sheet">
            <SheetTitle className="d2-sheet__title">Menu</SheetTitle>
            <nav aria-label="Menu mobilne" className="d2-sheet__nav">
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
/* Strona                                                              */
/* ------------------------------------------------------------------ */

export default function DziennikDecyzji() {
  const [firstAbout, ...restAbout] = about.paragraphs;
  const [nameLead, nameRest] = firstAbout.split(brand.person);
  const heroRef = references[0];

  return (
    <div className="d2" id="top">
      <a href="#main" className="d2-skip">
        Przejdź do treści
      </a>
      <Header />

      <main id="main">
        {/* HERO */}
        <section className="d2-hero" aria-labelledby="d2-hero-title">
          <div className="d2-wrap d2-hero__grid">
            <div className="d2-hero__copy">
              <h1 id="d2-hero-title">
                <span>{hero.titleLead}</span> <span>{hero.titleAccent}</span>
              </h1>
              <p className="d2-hero__lede">{hero.lede}</p>
              <div className="d2-hero__cta">
                <Cta label={hero.cta} tone="light" />
                <span>{hero.note}</span>
              </div>
            </div>
            <figure className="d2-hero__card">
              <img
                src={photos.portrait.src}
                alt={photos.portrait.alt}
                width={photos.portrait.width}
                height={photos.portrait.height}
              />
              <blockquote>
                <p>„{heroRef.quote}”</p>
                <footer>
                  {heroRef.author}, {heroRef.position}
                </footer>
              </blockquote>
            </figure>
          </div>
        </section>

        {/* PROBLEM */}
        <section className="d2-section" aria-labelledby="d2-problem-title">
          <div className="d2-wrap d2-ledger">
            <p className="d2-margin">{problem.eyebrow}</p>
            <div>
              <h2 id="d2-problem-title" className="d2-h2">
                {problem.title}
              </h2>
              <p className="d2-lede">{problem.lede}</p>
              <ul className="d2-rows">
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

        {/* CASE STUDY – DZIENNIK */}
        <section className="d2-section d2-case" aria-labelledby="d2-case-title">
          <div className="d2-wrap d2-ledger">
            <p className="d2-margin">
              Case study
              <span>{caseStudy.period}</span>
            </p>
            <div>
              <h2 id="d2-case-title" className="d2-h2 d2-h2--case">
                {caseStudy.title}
              </h2>
              <div className="d2-case__intro">
                <p className="d2-lede">{caseStudy.lead}</p>
                <GrowthChart />
              </div>
              <CaseLog />
              <a href={caseStudyHref} className="d2-link d2-case__more">
                Przeczytaj całe case study
              </a>
            </div>
          </div>
        </section>

        {/* USŁUGI */}
        <section className="d2-section" id="uslugi" aria-labelledby="d2-services-title">
          <div className="d2-wrap d2-ledger">
            <p className="d2-margin">{services.eyebrow}</p>
            <div className="d2-services">
              <div>
                <h2 id="d2-services-title" className="d2-h2">
                  {services.title}
                </h2>
                <p className="d2-lede">{services.lede}</p>
              </div>
              <Accordion type="single" collapsible defaultValue={services.items[0].number} className="d2-acc">
                {services.items.map((s) => (
                  <AccordionItem key={s.number} value={s.number} className="d2-acc__item">
                    <AccordionTrigger className="d2-acc__trigger">
                      <span className="d2-acc__num">{s.number}</span>
                      <span className="d2-acc__title">{s.title}</span>
                    </AccordionTrigger>
                    <AccordionContent className="d2-acc__body">{s.description}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
              <p className="d2-services__closing">{services.closing}</p>
            </div>
          </div>
        </section>

        {/* PROCES */}
        <section className="d2-section d2-process" id="jak-pracuje" aria-labelledby="d2-process-title">
          <div className="d2-wrap d2-ledger">
            <p className="d2-margin">{process.eyebrow}</p>
            <div>
              <h2 id="d2-process-title" className="d2-h2">
                {process.title}
              </h2>
              <p className="d2-lede">{process.lede}</p>
              <ProcessSpine />
              <p className="d2-verdict d2-verdict--wide">{process.closing}</p>
            </div>
          </div>
        </section>

        {/* REFERENCJE */}
        <section className="d2-section d2-refs-section" aria-labelledby="d2-refs-title">
          <div className="d2-wrap d2-ledger">
            <p className="d2-margin">Referencje</p>
            <div>
              <h2 id="d2-refs-title" className="d2-h2">
                Listy referencyjne
              </h2>
              <Letters />
            </div>
          </div>
        </section>

        {/* O MNIE */}
        <section className="d2-section d2-about" id="o-mnie" aria-labelledby="d2-about-title">
          <div className="d2-wrap d2-ledger">
            <p className="d2-margin">{about.eyebrow}</p>
            <div className="d2-about__grid">
              <div className="d2-about__copy">
                <h2 id="d2-about-title" className="d2-h2">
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
                <p className="d2-verdict">{about.statement}</p>
                <Cta label={about.cta} />
              </div>
              <div className="d2-about__side">
                <img
                  src={photos.desk.src}
                  alt={photos.desk.alt}
                  width={photos.desk.width}
                  height={photos.desk.height}
                  loading="lazy"
                />
                <dl className="d2-figs d2-figs--stack">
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
            </div>
          </div>
        </section>

        {/* DLA KOGO / CO ZYSKUJESZ */}
        <section className="d2-section" aria-labelledby="d2-fit-title">
          <div className="d2-wrap d2-ledger">
            <p className="d2-margin">{forWhom.eyebrow}</p>
            <div>
              <h2 id="d2-fit-title" className="d2-h2">
                {forWhom.title}
              </h2>
              <p className="d2-lede">{forWhom.lede}</p>
              <div className="d2-fit">
                <ul className="d2-rows d2-rows--tight">
                  {forWhom.situations.map((s) => (
                    <li key={s.title}>
                      <h3>{s.title}</h3>
                      <p>{s.description}</p>
                    </li>
                  ))}
                </ul>
                <div className="d2-gain">
                  <h3 className="d2-gain__title">{benefits.title}</h3>
                  <ul>
                    {benefits.items.map((b) => (
                      <li key={b.title}>
                        <strong>{b.title}</strong>
                        <span>{b.description}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="d2-verdict">{benefits.closing}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* KONTAKT */}
        <section className="d2-contact" aria-labelledby="d2-contact-title">
          <div className="d2-wrap d2-contact__in">
            <h2 id="d2-contact-title">{contact.title}</h2>
            <div>
              <p>{contact.lede}</p>
              <div className="d2-hero__cta">
                <Cta label={contact.cta} tone="light" />
                <span>{contact.note}</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="d2-footer">
        <div className="d2-wrap">
          <div className="d2-footer__grid">
            <div className="d2-footer__brand">
              <Logo />
              <p>
                {brand.person}, {brand.role}
              </p>
              <a href={brand.linkedin} className="d2-link">
                LinkedIn
              </a>
            </div>
            <div>
              <h2 className="d2-footer__h">{certificates.title}</h2>
              <ul className="d2-footer__certs">
                {certificates.items.map((c) => (
                  <li key={c.label}>
                    <a href={c.href}>{c.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="d2-badges">
              {certificates.badges.map((b) => (
                <img key={b.alt} src={b.src} alt={b.alt} width={64} height={64} loading="lazy" />
              ))}
            </div>
          </div>
          <div className="d2-footer__bottom">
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
