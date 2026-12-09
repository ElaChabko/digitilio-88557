/**
 * d3 „Dziennik z adnotacjami” – hybryda r1:d2 (dziennik decyzji z wykresami) × r1:a1 (czerwony długopis).
 * Case study jako dziennik, po którym chodzą dwa długopisy: czerwony (korekta, ostrzeżenie)
 * i fioletowy (to, co zostaje). Ślady rysują się same przy przewijaniu, przy wyborze wpisu
 * i przy wskazaniu punktu na wykresie. Notatki na marginesie to wyłącznie cytaty z kitu / case study.
 * Przełącznik „Adnotacje” chowa wszystkie ślady (notatki wracają wtedy do zwykłego pisma).
 */
import "@lab/kit/tailwind.css";
import "./style.css";

import { createContext, useContext, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { FileText, Menu } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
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
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { afterColon, channelNames, cs, facts, pl, sentence, useFloatingCta, usePrefersDark, type Channel } from "./data";

/* ------------------------------------------------------------------ */
/* Adnotacje: kontekst włącz / wyłącz                                   */
/* ------------------------------------------------------------------ */

const AnnoCtx = createContext<{ on: boolean; set: (v: boolean) => void }>({ on: true, set: () => {} });
const useAnno = () => useContext(AnnoCtx);

function AnnoSwitch({ id, className = "" }: { id: string; className?: string }) {
  const { on, set } = useAnno();
  return (
    <div className={`d3-annoswitch ${className}`}>
      <Switch id={id} checked={on} onCheckedChange={set} className="d3-switch" />
      <label htmlFor={id}>Adnotacje</label>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Ślady długopisu                                                     */
/* ------------------------------------------------------------------ */

type Pen = "red" | "violet";
type Shape = "circle" | "underline" | "strike" | "arrow" | "arrowDown" | "tick" | "bracket" | "question" | "loop";

/** Kształty w polu 100×100 (rozciągane, kreska zawsze tej samej grubości). */
const SHAPES: Record<Shape, string[]> = {
  circle: ["M60 7 C 30 2, 4 20, 5 48 C 6 78, 38 96, 64 93 C 92 90, 99 62, 95 38 C 91 14, 66 3, 36 11"],
  underline: ["M2 62 C 22 40, 48 72, 70 50 C 80 42, 90 46, 98 40"],
  strike: ["M1 58 C 22 50, 46 60, 70 48 C 82 44, 92 50, 99 42"],
  arrow: ["M3 62 C 25 26, 62 22, 94 52", "M78 34 L 95 53 L 74 62"],
  arrowDown: ["M42 3 C 64 30, 30 60, 52 95", "M36 80 L 52 96 L 64 77"],
  tick: ["M8 56 L 36 88 L 94 10"],
  bracket: ["M86 3 C 40 6, 58 42, 16 50 C 58 58, 40 94, 86 97"],
  question: ["M26 30 C 24 6, 74 2, 74 28 C 74 48, 50 46, 50 68", "M49 86 L 52 94"],
  loop: ["M97 12 C 99 62, 70 88, 50 88 C 22 88, 3 64, 6 20"],
};

const drawProps = (reduce: boolean | null, on: boolean, delay = 0, i = 0) =>
  reduce
    ? { initial: false as const, animate: { pathLength: 1, opacity: 1 } }
    : {
        initial: { pathLength: 0, opacity: 0 },
        animate: on ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 },
        transition: {
          pathLength: { duration: i ? 0.25 : 0.75, delay: delay + i * 0.7, ease: [0.65, 0, 0.35, 1] as const },
          opacity: { duration: 0.01, delay: on ? delay + i * 0.7 : 0.3 },
        },
      };

/** Groty strzałek o stałej wielkości (px), zaczepione w punkcie podanym w % pola. */
const HEADS: Partial<Record<Shape, { at: [number, number]; d: string }>> = {
  loop: { at: [6, 20], d: "M-11 13 L0 0 L11 12" },
};

const headPath = (shape: Shape, w: number, h: number) => {
  const head = HEADS[shape];
  if (!head) return null;
  const [ax, ay] = [(head.at[0] / 100) * w, (head.at[1] / 100) * h];
  let n = 0;
  return head.d.replace(/-?\d+(\.\d+)?/g, (v) => (n++ % 2 === 0 ? Number(v) + ax : Number(v) + ay).toFixed(1));
};

/** Przelicza kształt z pola 100×100 na piksele (bez rozciągania kreski, pathLength działa poprawnie). */
function scalePath(d: string, w: number, h: number) {
  let n = 0;
  return d.replace(/-?\d+(\.\d+)?/g, (v) => {
    const out = n % 2 === 0 ? (Number(v) / 100) * w : (Number(v) / 100) * h;
    n++;
    return out.toFixed(1);
  });
}

/** Ślad długopisu: rysuje się przy wejściu w widok albo na żądanie (`draw`). */
function Mark({
  shape,
  pen = "red",
  className = "",
  delay = 0,
  draw,
}: {
  shape: Shape;
  pen?: Pen;
  className?: string;
  delay?: number;
  draw?: boolean;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const reduce = useReducedMotion();
  const on = (draw ?? inView) && size !== null;
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const r = el.getBoundingClientRect();
      const w = Math.round(el.clientWidth || r.width);
      const h = Math.round(el.clientHeight || r.height);
      setSize((s) => (s && s.w === w && s.h === h ? s : { w, h }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <svg
      ref={ref}
      className={`d3-mark d3-mark--${shape} d3-pen--${pen} ${className}`}
      viewBox={size ? `0 0 ${size.w} ${size.h}` : "0 0 100 100"}
      aria-hidden="true"
      focusable="false"
    >
      {size &&
        SHAPES[shape].map((d, i) => (
          <motion.path key={i} d={scalePath(d, size.w, size.h)} {...drawProps(reduce, on, delay, i)} />
        ))}
      {size && HEADS[shape] && <motion.path d={headPath(shape, size.w, size.h) ?? ""} {...drawProps(reduce, on, delay, 1)} />}
    </svg>
  );
}

/** Słowo / fraza z kółkiem lub podkreśleniem (jedna linia). */
function Ring({
  children,
  pen = "red",
  shape = "circle",
  delay = 0,
  draw,
  className = "",
}: {
  children: ReactNode;
  pen?: Pen;
  shape?: Shape;
  delay?: number;
  draw?: boolean;
  className?: string;
}) {
  return (
    <span className={`d3-ring d3-ring--${shape} ${className}`}>
      {children}
      <Mark shape={shape} pen={pen} delay={delay} draw={draw} />
    </span>
  );
}

/** Podkreślenie wielowierszowe (tło na każdym wierszu, rysuje się od lewej). */
function Hl({ children, pen = "violet" }: { children: ReactNode; pen?: Pen }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  return (
    <span ref={ref} className={`d3-hl d3-hl--${pen}`} data-on={inView || undefined}>
      {children}
    </span>
  );
}

/** Notatka na marginesie – wyłącznie dosłowny cytat z kitu / case study. */
function Note({ children, pen = "red", className = "" }: { children: ReactNode; pen?: Pen; className?: string }) {
  return <p className={`d3-note d3-note--${pen} ${className}`}>{children}</p>;
}

/** Fraza z cytatu (spacje zwykłe lub twarde) -> [przed, fraza, po]. */
function splitPhrase(text: string, phrase: string): [string, string, string] | null {
  const pattern = phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/ /g, "[\\s\\u00a0]");
  const m = new RegExp(pattern).exec(text);
  if (!m) return null;
  return [text.slice(0, m.index), m[0], text.slice(m.index + m[0].length)];
}

/** Ręczne kółko w SVG wykresu wokół punktu (cx, cy). */
function circlePath(cx: number, cy: number, rx: number, ry: number) {
  let n = 0;
  return scalePath(SHAPES.circle[0], 2 * rx, 2 * ry).replace(/-?\d+(\.\d+)?/g, (v) => {
    const out = n % 2 === 0 ? Number(v) + cx - rx : Number(v) + cy - ry;
    n++;
    return out.toFixed(1);
  });
}

function SvgPenRing({
  cx,
  cy,
  rx,
  ry,
  cls,
  delay = 0,
  on,
}: {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  cls: string;
  delay?: number;
  on: boolean;
}) {
  const reduce = useReducedMotion();
  /* Recharts przerysowuje kropki przy każdym ruchu myszy – już narysowane kółko nie rysuje się od nowa. */
  const drawnAtMount = useRef(on);
  const props = drawnAtMount.current ? { initial: false as const, animate: { pathLength: 1, opacity: 1 } } : drawProps(reduce, on, delay);
  return <motion.path d={circlePath(cx, cy, rx, ry)} className={cls} {...props} />;
}

/* ------------------------------------------------------------------ */
/* Małe elementy                                                       */
/* ------------------------------------------------------------------ */

function Cta({ label, tone = "ink", className = "" }: { label: string; tone?: "ink" | "paper"; className?: string }) {
  return (
    <button type="button" className={`d3-btn d3-btn--${tone} ${className}`} onClick={openContact}>
      {label}
    </button>
  );
}

function Logo() {
  return (
    <a href="#top" className="d3-logo" aria-label="Digitilio – początek strony">
      <img src={brand.logoNav} alt="" width={36} height={36} />
      <span>{brand.name}</span>
    </a>
  );
}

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
        <AnnoSwitch id="d3-anno-head" className="d3-header__switch" />
        <button type="button" className="d3-btn d3-btn--ink d3-btn--small d3-header__cta" onClick={openContact}>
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
            <AnnoSwitch id="d3-anno-sheet" />
            <Cta label={cta.nav} />
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

function Hero() {
  const [first, ...struck] = hero.titleLead.replace(/\.$/, "").split(" ");
  return (
    <section className="d3-hero" id="d3-hero" aria-labelledby="d3-hero-title">
      <div className="d3-wrap d3-hero__grid">
        <div className="d3-hero__copy">
          <h1 id="d3-hero-title" className="d3-hero__title">
            <span className="d3-hero__lead">
              {first}{" "}
              {struck.map((w, i) => (
                <span key={w}>
                  <Ring shape="strike" pen="red" delay={0.5 + i * 0.35} className="d3-ring--strike">
                    {w}
                  </Ring>
                  {i < struck.length - 1 ? " " : "."}
                </span>
              ))}
            </span>
            <span className="d3-hero__accent">
              <Hl pen="violet">{hero.titleAccent}</Hl>
            </span>
          </h1>
          <div className="d3-hero__cta">
            <Cta label={hero.cta} />
            <p className="d3-hero__note">{hero.note}</p>
          </div>
        </div>
        <figure className="d3-print">
          <span className="d3-print__tape" aria-hidden="true" />
          <img
            src={photos.portrait.src}
            alt={photos.portrait.alt}
            width={photos.portrait.width}
            height={photos.portrait.height}
          />
          <figcaption className="d3-print__cap">
            {brand.person}, {brand.role}
          </figcaption>
        </figure>
      </div>
      <div className="d3-wrap">
        <p className="d3-hero__lede">{hero.lede}</p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Referencje                                                          */
/* ------------------------------------------------------------------ */

const keyPhrase: Record<string, string> = {
  "ideo-force": "strategiczne spojrzenie na komunikację z jej sprawną realizacją",
  "id-group": "wewnętrzny spokój",
  "vaya-medical": "regularne rekomendacje oparte na wynikach prowadzonych działań",
};

function References() {
  return (
    <section className="d3-refs" id="referencje" aria-labelledby="d3-refs-title">
      <div className="d3-wrap">
        <h2 id="d3-refs-title" className="d3-refs__title">
          Referencje
        </h2>
        <ul className="d3-refs__list">
          {references.map((r, n) => {
            const parts = splitPhrase(r.quote, keyPhrase[r.id] ?? "");
            return (
              <li key={r.id} className="d3-ref">
                <figure>
                  <span className="d3-ref__logo">
                    <img src={r.logo} alt={r.company} loading="lazy" />
                  </span>
                  <blockquote className="d3-ref__quote">
                    <p>
                      „
                      {parts ? (
                        <>
                          {parts[0]}
                          <Hl pen={n === 1 ? "red" : "violet"}>{parts[1]}</Hl>
                          {parts[2]}
                        </>
                      ) : (
                        r.quote
                      )}
                      ”
                    </p>
                  </blockquote>
                  <figcaption>
                    <strong>{r.author}</strong>
                    <span>{r.position}</span>
                  </figcaption>
                </figure>
                <Dialog>
                  <DialogTrigger className="d3-ref__letter">
                    <FileText aria-hidden="true" />
                    List referencyjny
                  </DialogTrigger>
                  <DialogContent className="d3-dialog">
                    <DialogTitle className="d3-dialog__title">Referencje: {r.company}</DialogTitle>
                    <DialogDescription className="d3-dialog__desc">
                      {r.author}, {r.position}
                    </DialogDescription>
                    <div className="d3-dialog__scroll">
                      <img src={r.letterImage} alt={`List referencyjny od ${r.company}`} />
                    </div>
                    <a href={r.letterPdf} className="d3-link">
                      Pobierz PDF
                    </a>
                  </DialogContent>
                </Dialog>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Wykresy                                                             */
/* ------------------------------------------------------------------ */

type TipProps = {
  active?: boolean;
  label?: string;
  unit: string;
  payload?: { name: string; value: number; color?: string; stroke?: string; fill?: string }[];
};

function ChartTip({ active, payload, label, unit }: TipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="d3-tip">
      {label && <p className="d3-tip__label">{label}</p>}
      {payload.map((p) => (
        <p key={p.name}>
          <span className="d3-tip__swatch" style={{ background: p.color ?? p.stroke ?? p.fill }} aria-hidden="true" />
          {p.name}: <strong>{pl(p.value)}</strong> {unit}
        </p>
      ))}
    </div>
  );
}

const boardColors = (dark: boolean) =>
  dark
    ? { Facebook: "#F3EDFF", Instagram: "#A98BFF", grid: "#3b2763", axis: "#cbbcef" }
    : { Facebook: "#F6F1FF", Instagram: "#B79BFF", grid: "#46307a", axis: "#d6caf3" };

/** Kropka z etykietą; wybrane wartości dostają czerwone kółko (rysowane przy wejściu w widok). */
function GrowthDot(props: {
  cx?: number;
  cy?: number;
  value?: number;
  index?: number;
  series: Channel;
  color: string;
  on: boolean;
}) {
  const { cx = 0, cy = 0, value = 0, index = 0, series, color, on } = props;
  const k = parseFloat(getComputedStyle(document.documentElement).fontSize) / 16 || 1;
  const above = series === "Facebook";
  const ly = above ? cy - 22 * k : cy + 30 * k;
  const ringed = series === "Facebook";
  const w = (String(value).length * 11 + 22) * k;
  return (
    <g>
      <circle cx={cx} cy={cy} r={5.5} fill={color} />
      <text x={cx} y={ly} textAnchor="middle" className="d3-chart__val" fill={color}>
        {pl(value)}
      </text>
      {ringed && <SvgPenRing cx={cx} cy={ly - 7 * k} rx={w / 2 + 6} ry={19 * k} cls="d3-svgpen d3-svgpen--red" delay={0.3 + index * 0.5} on={on} />}
    </g>
  );
}

function ActivePen(props: { cx?: number; cy?: number }) {
  const reduce = useReducedMotion();
  const { cx = 0, cy = 0 } = props;
  return (
    <g>
      <circle cx={cx} cy={cy} r={6} className="d3-chart__active" />
      <motion.path d={circlePath(cx, cy, 15, 13)} className="d3-svgpen d3-svgpen--violet" {...drawProps(reduce, true, 0)} />
    </g>
  );
}

function GrowthChart() {
  const dark = usePrefersDark();
  const c = boardColors(dark);
  const figRef = useRef<HTMLElement>(null);
  const inView = useInView(figRef, { once: true, margin: "0px 0px -15% 0px" });
  const [fromLabel, toLabel] = cs.growth.items[0].period.split(" → ");
  const data = [
    { m: fromLabel, Facebook: facts.followers.Facebook.from, Instagram: facts.followers.Instagram.from },
    { m: toLabel, Facebook: facts.followers.Facebook.to, Instagram: facts.followers.Instagram.to },
  ];
  return (
    <figure ref={figRef} className="d3-chart d3-chart--growth">
      <figcaption className="d3-chart__cap">Obserwujący, {cs.growth.items[0].period}</figcaption>
      <ul className="d3-legend" aria-hidden="true">
        {channelNames.map((n) => (
          <li key={n}>
            <span style={{ background: c[n] }} />
            {n}
          </li>
        ))}
      </ul>
      <div className="d3-chart__plot d3-chart__plot--growth">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 48, right: 44, bottom: 8, left: 44 }}>
            <CartesianGrid vertical={false} stroke={c.grid} strokeDasharray="2 6" />
            <XAxis
              dataKey="m"
              axisLine={false}
              tickLine={false}
              tick={{ fill: c.axis, fontSize: 13 }}
              padding={{ left: 12, right: 12 }}
            />
            <YAxis hide domain={[-350, 2100]} />
            <Tooltip
              cursor={{ stroke: c.grid, strokeWidth: 1 }}
              content={<ChartTip unit="obserwujących" />}
            />
            {channelNames.map((n) => (
              <Line
                key={n}
                dataKey={n}
                name={n}
                stroke={c[n]}
                strokeWidth={2.5}
                isAnimationActive={false}
                dot={(p: { key?: string; cx?: number; cy?: number; value?: number; index?: number }) => (
                  <GrowthDot key={`${n}-${p.index}`} cx={p.cx} cy={p.cy} value={p.value} index={p.index} series={n} color={c[n]} on={inView} />
                )}
                activeDot={(p: { cx?: number; cy?: number }) => <ActivePen cx={p.cx} cy={p.cy} />}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
      <table className="d3-sr">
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

const paperColors = (dark: boolean) =>
  dark
    ? { Facebook: "#F1EAFF", Instagram: "#A98BFF", grid: "#3a2a5c", axis: "#cdbfee", label: "#F1EAFF" }
    : { Facebook: "#22113F", Instagram: "#7E5BE6", grid: "#ddd2f4", axis: "#5a4a7a", label: "#22113F" };

function VisitsChart() {
  const dark = usePrefersDark();
  const c = paperColors(dark);
  const data = [
    { m: "czerwiec", Facebook: facts.june.Facebook.visits, Instagram: facts.june.Instagram.visits },
    { m: "lipiec", Facebook: facts.july.Facebook.visits, Instagram: facts.july.Instagram.visits },
  ];
  return (
    <figure className="d3-chart d3-chart--paper">
      <figcaption className="d3-chart__cap">Odwiedziny profili z reklam, przy budżecie około 500 zł</figcaption>
      <ul className="d3-legend d3-legend--paper" aria-hidden="true">
        {channelNames.map((n) => (
          <li key={n}>
            <span style={{ background: c[n] }} />
            {n}
          </li>
        ))}
      </ul>
      <div className="d3-chart__plot d3-chart__plot--bars">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 28, right: 8, bottom: 4, left: 8 }} barGap={6} barCategoryGap="28%">
            <CartesianGrid vertical={false} stroke={c.grid} />
            <XAxis dataKey="m" axisLine={false} tickLine={false} tick={{ fill: c.axis, fontSize: 13 }} />
            <YAxis hide domain={[0, 2100]} />
            <Tooltip cursor={{ fill: c.grid, fillOpacity: 0.35 }} content={<ChartTip unit="odwiedzin" />} />
            {channelNames.map((n) => (
              <Bar key={n} dataKey={n} name={n} fill={c[n]} isAnimationActive={false} maxBarSize={56}>
                <LabelList dataKey={n} position="top" className="d3-chart__barval" fill={c.label} formatter={(v: number) => pl(v)} />
              </Bar>
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
      <table className="d3-sr">
        <caption>Odwiedziny w czerwcu i lipcu</caption>
        <tbody>
          {data.map((d) => (
            <tr key={d.m}>
              <th scope="row">{d.m}</th>
              <td>Facebook {d.Facebook}</td>
              <td>Instagram {d.Instagram}</td>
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

const entries = [
  { id: "start", tab: "Punkt wyjścia", when: "grudzień 2025", short: cs.start.title },
  { id: "d1", tab: "Decyzja 1", when: "luty", short: sentence(afterColon(cs.d1.title)) },
  { id: "d2", tab: "Decyzja 2", when: "", short: sentence(afterColon(cs.d2.title)) },
  { id: "d3", tab: "Decyzja 3", when: "czerwiec – lipiec", short: sentence(afterColon(cs.d3.title)) },
  { id: "result", tab: "Rezultat", when: cs.growth.items[0].period, short: sentence(afterColon(cs.growth.title)) },
];

function Figures({ items, ring }: { items: { value: string; label: string }[]; ring?: string }) {
  return (
    <dl className="d3-figs">
      {items.map((s, i) => (
        <div key={s.label}>
          <dt>{s.label}</dt>
          <dd>
            {s.value === ring ? (
              <Ring pen="red" delay={0.4}>
                {s.value}
              </Ring>
            ) : (
              <>
                {s.value}
                <Mark shape="tick" pen="violet" className="d3-figs__tick" delay={0.25 + i * 0.25} />
              </>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Journal() {
  const [entry, setEntryRaw] = useState(entries[0].id);
  const [hover, setHover] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const i = entries.findIndex((e) => e.id === entry);
  const next = entries[i + 1];
  const setEntry = (id: string) => {
    setEntryRaw(id);
    const top = ref.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) ref.current?.scrollIntoView({ block: "start" });
  };

  const Next = () =>
    next ? (
      <button type="button" className="d3-next" onClick={() => setEntry(next.id)}>
        Następny wpis: {next.tab.toLowerCase()}
        <Mark shape="arrow" pen="violet" className="d3-next__arrow" />
      </button>
    ) : (
      <div className="d3-journal__end">
        <p>{cs.finale.ctaText}</p>
        <Cta label={cs.finale.ctaButton ?? cta.primaryAlt} />
      </div>
    );

  const flow = cs.d1.flow ?? [];
  const [fb, ig] = [facts.july.Facebook, facts.july.Instagram];

  return (
    <Tabs ref={ref} value={entry} onValueChange={setEntry} orientation="vertical" className="d3-journal">
      <TabsList className="d3-journal__index" aria-label="Wpisy w dzienniku case study">
        {entries.map((e, n) => (
          <TabsTrigger
            key={e.id}
            value={e.id}
            className="d3-journal__tab"
            data-past={n < i || undefined}
            onPointerEnter={() => setHover(e.id)}
            onPointerLeave={() => setHover(null)}
          >
            <span className="d3-journal__tabname">
              {e.tab}
              {e.when && <span className="d3-journal__when">{e.when}</span>}
            </span>
            <span className="d3-journal__tabshort">{e.short}</span>
            <Mark
              shape={e.id === entry ? "tick" : "underline"}
              pen={e.id === entry ? "red" : "violet"}
              className="d3-journal__mark"
              draw={e.id === entry || hover === e.id}
            />
          </TabsTrigger>
        ))}
      </TabsList>

      <div className="d3-journal__pages">
        <TabsContent value="start" className="d3-page">
          <h3>{cs.start.title}</h3>
          <p>{cs.start.paragraphs[1]}</p>
          {cs.start.stats && <Figures items={cs.start.stats} ring={cs.start.stats[0].value} />}
          <p className="d3-small">{cs.start.paragraphs[3]}</p>
          <Next />
        </TabsContent>

        <TabsContent value="d1" className="d3-page">
          <h3>{cs.d1.title}</h3>
          <ol className="d3-flow" aria-label="Struktura kampanii">
            {flow.map((f, n) => (
              <li key={f.label}>
                <span>{f.label}</span>
                {n < flow.length - 1 && <Mark shape="arrow" pen="violet" className="d3-flow__arrow" delay={0.2 + n * 0.3} />}
              </li>
            ))}
          </ol>
          <p>{cs.d1.paragraphs[2]}</p>
          {cs.d1.stats && <Figures items={cs.d1.stats} />}
          <div className="d3-aside">
            <Mark shape="bracket" pen="red" className="d3-aside__bracket" delay={0.4} />
            <div>
              <p>{cs.d1.paragraphs[3]}</p>
              {cs.d1.statement && <Note>{cs.d1.statement}</Note>}
            </div>
          </div>
          <Next />
        </TabsContent>

        <TabsContent value="d2" className="d3-page">
          <h3>{cs.d2.title}</h3>
          <p>{cs.d2.paragraphs[0]}</p>
          <p className="d3-verdict">
            <Hl pen="red">{cs.d2.paragraphs[1]}</Hl>
          </p>
          <p>{cs.d2.paragraphs[2]}</p>
          <Next />
        </TabsContent>

        <TabsContent value="d3" className="d3-page">
          <h3>{cs.d3.title}</h3>
          <p>{cs.d3.intro[0]}</p>
          <VisitsChart />
          <dl className="d3-figs d3-figs--two">
            <div>
              <dt>Facebook, lipiec, {cs.d3.items[0].secondaryLabel}</dt>
              <dd>
                <Ring pen="red" delay={0.3}>
                  {pl(fb.cost, 2)} zł
                </Ring>
              </dd>
            </div>
            <div>
              <dt>Instagram, lipiec, {cs.d3.items[1].secondaryLabel}</dt>
              <dd>{pl(ig.cost, 2)} zł</dd>
            </div>
          </dl>
          <p>{cs.d3.paragraphs[3]}</p>
          {cs.d3.statement && <Note>{cs.d3.statement}</Note>}
          <Next />
        </TabsContent>

        <TabsContent value="result" className="d3-page">
          <h3>{cs.growth.title}</h3>
          <p>{cs.growth.paragraphs[1]}</p>
          <div className="d3-spot">
            <p className="d3-spot__value">
              <Ring pen="red" delay={0.2}>
                {cs.spotlight.value}
              </Ring>
            </p>
            <p className="d3-spot__label">{cs.spotlight.label}</p>
          </div>
          <div className="d3-local" role="img" aria-label={`Odbiorcy z Polski w lipcu: Facebook ${pl(facts.locality.Facebook.poland, 1)}%, Instagram ${pl(facts.locality.Instagram.poland, 1)}%`}>
            <p className="d3-local__cap" aria-hidden="true">
              Odbiorcy z Polski, lipiec
            </p>
            {channelNames.map((n) => (
              <div key={n} className="d3-local__row" aria-hidden="true">
                <span className="d3-local__name">{n}</span>
                <span className="d3-local__track">
                  <span className={`d3-local__bar d3-local__bar--${n.toLowerCase()}`} style={{ width: `${facts.locality[n].poland}%` }} />
                </span>
                <span className="d3-local__val">
                  {n === "Instagram" ? (
                    <Ring pen="red" delay={0.6}>
                      {pl(facts.locality[n].poland, 1)}%
                    </Ring>
                  ) : (
                    `${pl(facts.locality[n].poland, 1)}%`
                  )}
                </span>
              </div>
            ))}
          </div>
          {cs.spotlight.statement && <Note pen="violet">{cs.spotlight.statement}</Note>}
          <aside className="d3-transparency" aria-label={cs.note.eyebrow}>
            <p className="d3-transparency__title">{cs.note.eyebrow}</p>
            <p>{cs.note.paragraphs[0]}</p>
          </aside>
          <Next />
        </TabsContent>
      </div>
    </Tabs>
  );
}

function CaseStudy() {
  const leadFirst = caseStudy.lead.split(". ")[0] + ".";
  return (
    <section className="d3-case" id="case-study" aria-labelledby="d3-case-title">
      <div className="d3-wrap d3-case__head">
        <p className="d3-margin">
          Case study
          <span>{caseStudy.period}</span>
        </p>
        <div>
          <h2 id="d3-case-title" className="d3-h2">
            {caseStudy.title}
          </h2>
          <p className="d3-lede">{leadFirst}</p>
        </div>
      </div>

      <div className="d3-board">
        <div className="d3-wrap d3-board__in">
          <div className="d3-board__top">
            <p className="d3-board__label">{cs.growth.eyebrow}</p>
            <AnnoSwitch id="d3-anno-board" className="d3-annoswitch--board" />
          </div>
          <div className="d3-board__grid">
            <GrowthChart />
            <div className="d3-board__notes">
              <Mark shape="arrow" pen="red" className="d3-board__arrow d3-board__arrow--x" delay={1.2} />
              <Mark shape="arrowDown" pen="red" className="d3-board__arrow d3-board__arrow--y" delay={1.2} />
              <Note className="d3-note--board">{caseStudy.results[0].description}</Note>
              <p className="d3-board__fig">
                Instagram: {cs.growth.items[1].from} → {cs.growth.items[1].to}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="d3-wrap d3-case__journal">
        <Journal />
        <a href={caseStudyHref} className="d3-link d3-case__more">
          Przeczytaj całe case study
        </a>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Pozostałe sekcje                                                    */
/* ------------------------------------------------------------------ */

function Problem() {
  return (
    <section className="d3-section d3-problem" aria-labelledby="d3-problem-title">
      <div className="d3-wrap d3-ledger">
        <p className="d3-margin">{problem.eyebrow}</p>
        <div>
          <h2 id="d3-problem-title" className="d3-h2">
            {problem.title}
          </h2>
          <p className="d3-lede">{problem.lede}</p>
          <ul className="d3-qs">
            {problem.items.map((p, i) => (
              <li key={p.number}>
                <Mark shape="question" pen="red" className="d3-qs__mark" delay={0.15 * i} />
                <h3>{p.title}</h3>
                <p>{p.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="d3-section d3-services" id="uslugi" aria-labelledby="d3-services-title">
      <div className="d3-wrap d3-ledger">
        <p className="d3-margin">{services.eyebrow}</p>
        <div>
          <h2 id="d3-services-title" className="d3-h2">
            {services.title}
          </h2>
          <p className="d3-lede">{services.lede}</p>
          <ol className="d3-svc">
            {services.items.map((s, i) => (
              <li key={s.number}>
                <span className="d3-svc__num" aria-hidden="true">
                  <Ring pen="violet" delay={0.15 * i}>
                    {s.number}
                  </Ring>
                </span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="d3-svc__closing">
            <Mark shape="arrow" pen="red" className="d3-svc__arrow" />
            <Note>{services.closing}</Note>
          </div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="d3-section d3-process" id="jak-pracuje" aria-labelledby="d3-process-title">
      <div className="d3-wrap d3-ledger">
        <p className="d3-margin">{process.eyebrow}</p>
        <div>
          <h2 id="d3-process-title" className="d3-h2">
            {process.title}
          </h2>
          <p className="d3-lede">{process.lede}</p>
        </div>
      </div>
      <div className="d3-wrap">
        <ol className="d3-steps">
          {process.steps.map((s, i) => (
            <li key={s.number}>
              <span className="d3-steps__num" aria-hidden="true">
                {s.number}
              </span>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
              {i < process.steps.length - 1 && (
                <>
                  <Mark shape="arrow" pen="violet" className="d3-steps__arrow d3-steps__arrow--x" delay={0.3 + i * 0.35} />
                  <Mark shape="arrowDown" pen="violet" className="d3-steps__arrow d3-steps__arrow--y" delay={0.2} />
                </>
              )}
            </li>
          ))}
        </ol>
        <div className="d3-steps__loop">
          <Mark shape="loop" pen="violet" className="d3-steps__loopmark" delay={1.6} />
        </div>
        <Note pen="violet" className="d3-process__closing">
          {process.closing}
        </Note>
      </div>
    </section>
  );
}

function About() {
  const [firstAbout, ...restAbout] = about.paragraphs;
  const [nameLead, nameRest] = firstAbout.split(brand.person);
  return (
    <section className="d3-section d3-about" id="o-mnie" aria-labelledby="d3-about-title">
      <div className="d3-wrap d3-about__grid">
        <figure className="d3-print d3-print--about">
          <span className="d3-print__tape" aria-hidden="true" />
          <img src={photos.about.src} alt={photos.about.alt} width={photos.about.width} height={photos.about.height} loading="lazy" />
        </figure>
        <div className="d3-about__copy">
          <p className="d3-margin d3-margin--inline">{about.eyebrow}</p>
          <h2 id="d3-about-title" className="d3-h2">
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
          <p className="d3-statement">
            <Hl pen="red">{about.statement}</Hl>
          </p>
          <Cta label={about.cta} />
        </div>
      </div>
      <div className="d3-wrap">
        <dl className="d3-stats">
          {stats.map((s, i) => (
            <div key={s.label}>
              <dd>
                <Ring pen={i === 1 ? "violet" : "red"} delay={0.2 + i * 0.3}>
                  {s.value}
                </Ring>
              </dd>
              <dt>
                {s.label}
                <span>{s.hint}</span>
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function ForWhom() {
  return (
    <section className="d3-section d3-fit" aria-labelledby="d3-fit-title">
      <div className="d3-wrap d3-ledger">
        <p className="d3-margin">{forWhom.eyebrow}</p>
        <div>
          <h2 id="d3-fit-title" className="d3-h2">
            {forWhom.title}
          </h2>
          <p className="d3-lede">{forWhom.lede}</p>
          <div className="d3-fit__grid">
            <ul className="d3-checks">
              {forWhom.situations.map((s, i) => (
                <li key={s.title}>
                  <Mark shape="tick" pen="violet" className="d3-checks__tick" delay={0.15 * i} />
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </li>
              ))}
            </ul>
            <div className="d3-gain">
              <h3 className="d3-gain__title">{benefits.title}</h3>
              <ul>
                {benefits.items.map((b) => (
                  <li key={b.title}>
                    <strong>{b.title}</strong>
                    <span>{b.description}</span>
                  </li>
                ))}
              </ul>
              <Note>{benefits.closing}</Note>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="d3-contact" id="d3-contact" aria-labelledby="d3-contact-title">
      <div className="d3-wrap d3-contact__in">
        <p className="d3-margin d3-margin--inline d3-margin--light">{contact.eyebrow}</p>
        <h2 id="d3-contact-title">{contact.title}</h2>
        <p className="d3-contact__lede">{contact.lede}</p>
        <div className="d3-hero__cta">
          <Cta label={contact.cta} tone="paper" />
          <p className="d3-hero__note">{contact.note}</p>
        </div>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="d3-footer" id="d3-footer">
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
            <ul className="d3-footer__certs">
              {certificates.items.map((c) => (
                <li key={c.label}>
                  <a href={c.href}>{c.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="d3-badges">
            {certificates.badges.map((b) => (
              <img key={b.alt} src={b.src} alt={b.alt} width={72} height={72} loading="lazy" />
            ))}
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
  );
}

function FloatingCta() {
  const show = useFloatingCta("d3-hero", ["d3-contact", "d3-footer"]);
  return (
    <div className="d3-float" data-show={show || undefined} aria-hidden={!show}>
      <button type="button" className="d3-float__btn" onClick={openContact} tabIndex={show ? 0 : -1}>
        {cta.nav}
        <svg className="d3-float__line" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d={SHAPES.underline[0]} vectorEffect="non-scaling-stroke" />
        </svg>
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Strona                                                              */
/* ------------------------------------------------------------------ */

export default function DziennikZAdnotacjami() {
  const [on, set] = useState(true);
  return (
    <AnnoCtx.Provider value={{ on, set }}>
      <div className="d3" id="top" data-anno={on ? "on" : "off"}>
        <a href="#main" className="d3-skip">
          Przejdź do treści
        </a>
        <Header />
        <main id="main">
          <Hero />
          <References />
          <CaseStudy />
          <Problem />
          <Services />
          <Process />
          <About />
          <ForWhom />
          <Contact />
        </main>
        <SiteFooter />
        <FloatingCta />
      </div>
    </AnnoCtx.Provider>
  );
}
