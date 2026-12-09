/**
 * d4 „Reportaż z danymi” – hybryda r1:d2 (dziennik decyzji z wykresami) × r1:f2 (magazyn).
 * Strona jak wydanie magazynu: winieta, paginy, linie, Bodoni Moda w skali okładki,
 * a w środku reportaż o prawdziwym case study z interaktywnymi rycinami jak w long-readzie.
 * Wszystkie liczby i zdania: @lab/kit (caseStudy przez data.ts).
 */
import "@lab/kit/tailwind.css";
import "./style.css";

import { useRef, useState, type ReactNode } from "react";
import { useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { FileText, Menu } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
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
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  afterColon,
  channelNames,
  cs,
  facts,
  pl,
  sentence,
  useFloatingCta,
  usePrefersDark,
  type Channel,
} from "./data";

/* ------------------------------------------------------------------ */
/* Kolory serii (jasny / ciemny)                                        */
/* ------------------------------------------------------------------ */

const series = (dark: boolean) =>
  dark
    ? { Facebook: "#C9A8FF", Instagram: "#E8B24F", grid: "#3a2a50", ink: "#f1eafb", muted: "#c4b6d8" }
    : { Facebook: "#4A1F73", Instagram: "#B57A12", grid: "#ddd3ee", ink: "#241136", muted: "#5d4b74" };

/* ------------------------------------------------------------------ */
/* Drobne elementy                                                     */
/* ------------------------------------------------------------------ */

function Btn({ label, tone = "plum" }: { label: string; tone?: "plum" | "saffron" | "paper" }) {
  return (
    <button type="button" className={`d4-btn d4-btn--${tone}`} onClick={openContact}>
      {label}
    </button>
  );
}

/** Pasek nad działem: nazwa działu po lewej, pagina po prawej. */
function RunningHead({ section, folio, tone }: { section: string; folio: number; tone?: "onplum" }) {
  return (
    <div className={`d4-running ${tone === "onplum" ? "d4-running--onplum" : ""}`}>
      <span>{section}</span>
      <span className="d4-running__folio">s. {folio}</span>
    </div>
  );
}

function Figure({ n, title, children, source }: { n: number; title: string; children: ReactNode; source?: string }) {
  return (
    <figure className="d4-fig">
      <figcaption className="d4-fig__cap">
        <span className="d4-fig__n">Ryc. {n}</span>
        <span className="d4-fig__title">{title}</span>
      </figcaption>
      {children}
      {source && <p className="d4-fig__source">{source}</p>}
    </figure>
  );
}

function PullQuote({ children, tone }: { children: ReactNode; tone?: "onplum" }) {
  return <p className={`d4-pull ${tone === "onplum" ? "d4-pull--onplum" : ""}`}>{children}</p>;
}

/* ------------------------------------------------------------------ */
/* Ryc. 1 – obserwujący, wykres nachylenia (tylko dwa prawdziwe punkty) */
/* ------------------------------------------------------------------ */

type Focus = "oba" | Channel;

function SlopeChart() {
  const dark = usePrefersDark();
  const c = series(dark);
  const [focus, setFocus] = useState<Focus>("oba");
  const [hover, setHover] = useState<Channel | null>(null);
  const active = (ch: Channel) => (hover ? hover === ch : focus === "oba" || focus === ch);

  const W = 560;
  const H = 360;
  const x0 = 120;
  const x1 = W - 120;
  const top = 40;
  const bottom = H - 48;
  const max = 2000;
  const y = (v: number) => bottom - (v / max) * (bottom - top);
  const [fromLabel, toLabel] = facts.followers.Facebook.period.split(" → ");

  return (
    <Figure n={1} title={`Obserwujący profile gabinetu, ${facts.followers.Facebook.period}`}>
      <ToggleGroup
        type="single"
        value={focus}
        onValueChange={(v) => v && setFocus(v as Focus)}
        className="d4-seg"
        aria-label="Wyróżnij kanał"
      >
        <ToggleGroupItem value="oba" className="d4-seg__item">
          Oba kanały
        </ToggleGroupItem>
        {channelNames.map((ch) => (
          <ToggleGroupItem key={ch} value={ch} className="d4-seg__item">
            {ch}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <div className="d4-slope">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="d4-slope-desc" className="d4-slope__svg">
          <desc id="d4-slope-desc">
            Facebook: {facts.followers.Facebook.from} → {facts.followers.Facebook.to} obserwujących; Instagram:{" "}
            {facts.followers.Instagram.from} → {facts.followers.Instagram.to} obserwujących.
          </desc>
          {[0, 500, 1000, 1500, 2000].map((v) => (
            <line key={v} x1={x0 - 30} x2={x1 + 30} y1={y(v)} y2={y(v)} stroke={c.grid} strokeWidth={1} />
          ))}
          <line x1={x0} x2={x0} y1={top - 16} y2={bottom} stroke={c.muted} strokeWidth={1} />
          <line x1={x1} x2={x1} y1={top - 16} y2={bottom} stroke={c.muted} strokeWidth={1} />
          <text x={x0} y={H - 16} textAnchor="middle" className="d4-slope__axis" fill={c.muted}>
            {fromLabel}
          </text>
          <text x={x1} y={H - 16} textAnchor="middle" className="d4-slope__axis" fill={c.muted}>
            {toLabel}
          </text>
          {channelNames.map((ch) => {
            const f = facts.followers[ch];
            const on = active(ch);
            return (
              <g
                key={ch}
                className="d4-slope__series"
                style={{ opacity: on ? 1 : 0.18 }}
                onMouseEnter={() => setHover(ch)}
                onMouseLeave={() => setHover(null)}
              >
                <line
                  x1={x0}
                  x2={x1}
                  y1={y(f.from)}
                  y2={y(f.to)}
                  stroke={c[ch]}
                  strokeWidth={on ? 4 : 2}
                  strokeLinecap="round"
                />
                {/* szeroki, niewidoczny pas ułatwiający najechanie */}
                <line x1={x0} x2={x1} y1={y(f.from)} y2={y(f.to)} stroke="transparent" strokeWidth={28} />
                <circle cx={x0} cy={y(f.from)} r={7} fill={c[ch]} />
                <circle cx={x1} cy={y(f.to)} r={9} fill={c[ch]} />
                <text x={x0 - 16} y={y(f.from) + 6} textAnchor="end" className="d4-slope__val" fill={c.ink}>
                  {pl(f.from)}
                </text>
                <text x={x1 + 16} y={y(f.to) + 8} textAnchor="start" className="d4-slope__val d4-slope__val--big" fill={c.ink}>
                  {pl(f.to)}
                </text>
                <text
                  x={(x0 + x1) / 2}
                  y={(y(f.from) + y(f.to)) / 2 - 14}
                  textAnchor="middle"
                  className="d4-slope__name"
                  fill={c[ch]}
                  transform={`rotate(${(Math.atan2(y(f.to) - y(f.from), x1 - x0) * 180) / Math.PI} ${(x0 + x1) / 2} ${
                    (y(f.from) + y(f.to)) / 2 - 14
                  })`}
                >
                  {ch}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <table className="d4-sr">
        <caption>Obserwujący, {facts.followers.Facebook.period}</caption>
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
    </Figure>
  );
}

/* ------------------------------------------------------------------ */
/* Ryc. 2 – czerwiec i lipiec: odwiedziny i koszt                       */
/* ------------------------------------------------------------------ */

type Metric = "visits" | "cost";

function TipBox({
  active,
  payload,
  label,
  metric,
}: {
  active?: boolean;
  payload?: { name: string; value: number; color?: string }[];
  label?: string;
  metric: Metric;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="d4-tip">
      <p className="d4-tip__label">{label}</p>
      {payload.map((p) => (
        <p key={p.name}>
          <span className="d4-tip__swatch" style={{ background: p.color }} aria-hidden="true" />
          {p.name}: <strong>{metric === "visits" ? pl(p.value) : `${pl(p.value, 2)} zł`}</strong>
          {metric === "visits" ? " odwiedzin" : " za odwiedziny"}
        </p>
      ))}
    </div>
  );
}

function MonthsChart() {
  const dark = usePrefersDark();
  const c = series(dark);
  const [metric, setMetric] = useState<Metric>("visits");
  const months = [
    { m: "czerwiec", ...facts.june },
    { m: "lipiec", ...facts.july },
  ];
  const data = months.map((row) => ({
    m: row.m,
    Facebook: row.Facebook[metric],
    Instagram: row.Instagram[metric],
  }));
  const fmt = (v: number) => (metric === "visits" ? pl(v) : `${pl(v, 2)} zł`);

  return (
    <Figure
      n={2}
      title={metric === "visits" ? "Odwiedziny profili z reklam, czerwiec i lipiec" : "Koszt jednej odwiedziny, czerwiec i lipiec"}
      source={`Czerwiec: „${facts.june.sentence}” Lipiec: ${cs.d3.paragraphs[0]} ${cs.d3.paragraphs[1]}`}
    >
      <ToggleGroup
        type="single"
        value={metric}
        onValueChange={(v) => v && setMetric(v as Metric)}
        className="d4-seg"
        aria-label="Miara na wykresie"
      >
        <ToggleGroupItem value="visits" className="d4-seg__item">
          Odwiedziny
        </ToggleGroupItem>
        <ToggleGroupItem value="cost" className="d4-seg__item">
          Koszt za odwiedziny
        </ToggleGroupItem>
      </ToggleGroup>
      <ul className="d4-legend" aria-hidden="true">
        {channelNames.map((ch) => (
          <li key={ch}>
            <span style={{ background: c[ch] }} />
            {ch}
          </li>
        ))}
      </ul>
      <div className="d4-plot">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 28, right: 8, bottom: 0, left: 8 }} barGap={6} barCategoryGap="22%">
            <CartesianGrid vertical={false} stroke={c.grid} />
            <XAxis dataKey="m" axisLine={false} tickLine={false} tick={{ fill: c.muted, fontSize: 14 }} />
            <YAxis hide domain={[0, metric === "visits" ? 2000 : 0.6]} />
            <Tooltip cursor={{ fill: c.grid, fillOpacity: 0.35 }} content={<TipBox metric={metric} />} />
            {channelNames.map((ch) => (
              <Bar key={ch} dataKey={ch} name={ch} fill={c[ch]} isAnimationActive={false} maxBarSize={72}>
                {data.map((d) => (
                  <Cell key={d.m} fill={c[ch]} />
                ))}
                <LabelList dataKey={ch} position="top" formatter={fmt} className="d4-plot__label" fill={c.ink} />
              </Bar>
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
      <table className="d4-sr">
        <caption>Odwiedziny i koszt za odwiedziny w czerwcu i lipcu</caption>
        <thead>
          <tr>
            <th scope="col">Miesiąc</th>
            <th scope="col">Facebook</th>
            <th scope="col">Instagram</th>
          </tr>
        </thead>
        <tbody>
          {months.map((row) => (
            <tr key={row.m}>
              <th scope="row">{row.m}</th>
              <td>
                {pl(row.Facebook.visits)} odwiedzin, {pl(row.Facebook.cost, 2)} zł
              </td>
              <td>
                {pl(row.Instagram.visits)} odwiedzin, {pl(row.Instagram.cost, 2)} zł
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Figure>
  );
}

/* ------------------------------------------------------------------ */
/* Ryc. 3 – lipiec: skąd są odbiorcy                                    */
/* ------------------------------------------------------------------ */

function LocalityChart() {
  const [sel, setSel] = useState<Channel>("Facebook");
  return (
    <Figure n={3} title="Odbiorcy w lipcu: udział Polski i Zgorzelca w społeczności">
      <div className="d4-loc" role="group" aria-label="Wybierz kanał, aby zobaczyć źródło danych">
        {channelNames.map((ch) => {
          const l = facts.locality[ch];
          return (
            <button
              key={ch}
              type="button"
              className="d4-loc__row"
              aria-pressed={sel === ch}
              onClick={() => setSel(ch)}
              onMouseEnter={() => setSel(ch)}
            >
              <span className="d4-loc__name">{ch}</span>
              <span className="d4-loc__track" aria-hidden="true">
                <span className="d4-loc__pl" style={{ width: `${l.poland}%` }}>
                  <span className="d4-loc__town" style={{ width: `${(l.town / l.poland) * 100}%` }} />
                </span>
              </span>
              <span className="d4-loc__nums">
                <span>
                  <strong>{pl(l.poland, 1)}%</strong> z Polski
                </span>
                <span>
                  <strong>{pl(l.town, 1)}%</strong> Zgorzelec
                </span>
              </span>
            </button>
          );
        })}
      </div>
      <ul className="d4-legend d4-legend--loc" aria-hidden="true">
        <li>
          <span className="d4-loc__key d4-loc__key--town" />
          Zgorzelec
        </li>
        <li>
          <span className="d4-loc__key d4-loc__key--pl" />
          Polska
        </li>
        <li>
          <span className="d4-loc__key d4-loc__key--rest" />
          pozostali
        </li>
      </ul>
      <p className="d4-fig__quote" aria-live="polite">
        <span className="d4-fig__quote-ch">{sel}.</span> {facts.locality[sel].sentence}
      </p>
    </Figure>
  );
}

/* ------------------------------------------------------------------ */
/* Ryc. 4 – osiem kroków projektu, podświetlane przy przewijaniu         */
/* ------------------------------------------------------------------ */

function FlowTimeline() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const steps = cs.summary.flow;
  const [lit, setLit] = useState(reduce ? steps.length : 0);
  const [hover, setHover] = useState<number | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (!reduce) setLit(Math.max(1, Math.ceil(p * steps.length)));
  });

  return (
    <Figure n={4} title={cs.summary.intro ?? cs.summary.title}>
      <ol className="d4-flow" ref={ref} onMouseLeave={() => setHover(null)}>
        {steps.map((s, i) => {
          const on = hover !== null ? i <= hover : i < lit;
          return (
            <li
              key={s.label}
              className="d4-flow__step"
              data-on={on || undefined}
              data-current={(hover !== null ? i === hover : i === lit - 1) || undefined}
              onMouseEnter={() => setHover(i)}
            >
              <span className="d4-flow__dot" aria-hidden="true">
                {i + 1}
              </span>
              <span className="d4-flow__label">{s.label}</span>
            </li>
          );
        })}
      </ol>
    </Figure>
  );
}

/* ------------------------------------------------------------------ */
/* Referencje                                                          */
/* ------------------------------------------------------------------ */

function LetterDialog({ r, children }: { r: (typeof references)[number]; children: ReactNode }) {
  return (
    <Dialog>
      <DialogTrigger className="d4-letterbtn">{children}</DialogTrigger>
      <DialogContent className="d4-dialog">
        <DialogTitle className="d4-dialog__title">Referencje: {r.company}</DialogTitle>
        <DialogDescription className="d4-dialog__desc">
          {r.author}, {r.position}
        </DialogDescription>
        <div className="d4-dialog__scroll">
          <img src={r.letterImage} alt={`List referencyjny od ${r.company}`} />
        </div>
        <a href={r.letterPdf} className="d4-link">
          Pobierz list w PDF
        </a>
      </DialogContent>
    </Dialog>
  );
}

function References() {
  const [lead, ...rest] = references;
  return (
    <section className="d4-refs" id="referencje" aria-labelledby="d4-refs-title">
      <div className="d4-wrap">
        <RunningHead section="Referencje" folio={2} />
        <h2 id="d4-refs-title" className="d4-sr">
          Referencje
        </h2>
        <div className="d4-refs__grid">
          <figure className="d4-refs__lead">
            <blockquote>
              <p className="d4-refs__quote">„{lead.quote}”</p>
              <p className="d4-refs__desc">{lead.description}</p>
            </blockquote>
            <figcaption className="d4-byline">
              <img src={lead.logo} alt={lead.company} className="d4-byline__logo" loading="lazy" />
              <span>
                <strong>{lead.author}</strong>
                {lead.position}
              </span>
            </figcaption>
          </figure>
          <LetterDialog r={lead}>
            <span className="d4-letterbtn__paper">
              <img src={lead.letterImage} alt="" loading="lazy" />
            </span>
            <span className="d4-letterbtn__label">
              <FileText aria-hidden="true" />
              Zobacz list referencyjny {lead.company}
            </span>
          </LetterDialog>
          {rest.map((r) => (
            <figure key={r.id} className="d4-refs__side">
              <blockquote>
                <p className="d4-refs__quote d4-refs__quote--small">„{r.quote}”</p>
              </blockquote>
              <figcaption className="d4-byline">
                <img src={r.logo} alt={r.company} className="d4-byline__logo" loading="lazy" />
                <span>
                  <strong>{r.author}</strong>
                  {r.position}
                </span>
              </figcaption>
              <LetterDialog r={r}>
                <span className="d4-letterbtn__label">
                  <FileText aria-hidden="true" />
                  Zobacz list referencyjny
                </span>
              </LetterDialog>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Reportaż: case study                                                */
/* ------------------------------------------------------------------ */

function Feature() {
  const { start, d1, d2, d3, growth, spotlight, note, channels, summary, finale } = cs;
  return (
    <article className="d4-feature" id="case-study" aria-labelledby="d4-case-title">
      <div className="d4-wrap">
        <RunningHead section="Case study" folio={3} />
        <header className="d4-feature__head">
          <h2 id="d4-case-title" className="d4-feature__title">
            {caseStudy.title}
          </h2>
          <dl className="d4-standfirst">
            <div>
              <dt>Okres</dt>
              <dd>{caseStudy.period}</dd>
            </div>
            <div>
              <dt>Branża</dt>
              <dd>{caseStudy.industry}</dd>
            </div>
            <div>
              <dt>Zakres</dt>
              <dd>{caseStudy.scope}</dd>
            </div>
          </dl>
        </header>

        <div className="d4-story">
          <p className="d4-lead">{caseStudy.lead}</p>

          <div className="d4-story__row">
            <div className="d4-cols">
              <h3 className="d4-crosshead">{start.title}</h3>
              <p>{start.paragraphs[0]}</p>
              <p>{start.paragraphs[1]}</p>
              <p>{start.paragraphs[2]}</p>
            </div>
            <SlopeChart />
          </div>

          <aside className="d4-factbox" aria-label="Pierwszy, niepełny miesiąc kampanii">
            <p className="d4-factbox__text">{start.paragraphs[3]}</p>
            <dl className="d4-factbox__figs">
              {start.stats?.map((s) => (
                <div key={s.label}>
                  <dd>
                    {s.value.replace(/\+$/, "")}
                    {s.value.endsWith("+") && <span className="d4-stats__plus">+</span>}
                  </dd>
                  <dt>{s.label}</dt>
                </div>
              ))}
            </dl>
          </aside>

          <section className="d4-decision" aria-labelledby="d4-dec1">
            <header className="d4-decision__head">
              <p className="d4-decision__n" aria-hidden="true">
              {d1.number}
            </p>
            <h3 id="d4-dec1" className="d4-crosshead d4-crosshead--big">
              {sentence(afterColon(d1.title))}
            </h3>
            </header>
            <div className="d4-cols">
              <p>{d1.paragraphs[0]}</p>
              <p>{d1.paragraphs[2]}</p>
            </div>
            {d1.flow && (
              <ol className="d4-path" aria-label="Ścieżka kampanii">
                {d1.flow.map((f) => (
                  <li key={f.label}>{f.label}</li>
                ))}
              </ol>
            )}
            {d1.statement && <PullQuote>{d1.statement}</PullQuote>}
          </section>

          <section className="d4-decision" aria-labelledby="d4-dec2">
            <header className="d4-decision__head">
              <p className="d4-decision__n" aria-hidden="true">
              {d2.number}
            </p>
            <h3 id="d4-dec2" className="d4-crosshead d4-crosshead--big">
              {sentence(afterColon(d2.title))}
            </h3>
            </header>
            <div className="d4-cols">
              <p>{d2.paragraphs[0]}</p>
              <p>{d2.paragraphs[2]}</p>
            </div>
            <PullQuote>{d2.paragraphs[1]}</PullQuote>
          </section>

          <section className="d4-decision d4-decision--chart" aria-labelledby="d4-dec3">
            <header className="d4-decision__head">
              <p className="d4-decision__n" aria-hidden="true">
              {d3.number}
            </p>
            <h3 id="d4-dec3" className="d4-crosshead d4-crosshead--big">
              {sentence(afterColon(d3.title))}
            </h3>
            </header>
            <div className="d4-story__row">
              <div className="d4-cols d4-cols--single">
                <p>{d3.intro[0]}</p>
                <p>{d3.intro[1]}</p>
                <p>{d3.paragraphs[2]}</p>
                <p>{d3.paragraphs[3]}</p>
              </div>
              <MonthsChart />
            </div>
            {d3.statement && <PullQuote>{d3.statement}</PullQuote>}
          </section>
        </div>
      </div>

      {/* Rozkładówka na śliwkowym polu: rezultat */}
      <div className="d4-spread">
        <div className="d4-wrap">
          <RunningHead section={growth.eyebrow ?? "Rezultat"} folio={4} tone="onplum" />
          <h3 className="d4-spread__title">{sentence(afterColon(growth.title))}</h3>
          <div className="d4-spread__grid">
            <div className="d4-spread__big">
              {growth.items.map((g) => (
                <p key={g.name} className="d4-bignum">
                  <span className="d4-bignum__v">
                    {g.from} <span aria-hidden="true">→</span>
                    <span className="d4-sr"> do </span> {g.to}
                  </span>
                  <span className="d4-bignum__l">obserwujących, {g.name}</span>
                </p>
              ))}
              <div className="d4-spot">
                <p className="d4-spot__v">{spotlight.value}</p>
                <p className="d4-spot__l">{spotlight.label}</p>
                {spotlight.statement && <PullQuote tone="onplum">{spotlight.statement}</PullQuote>}
              </div>
            </div>
            <div className="d4-spread__figs">
              <LocalityChart />
              <div className="d4-channels">
                <p className="d4-channels__intro">{channels.intro}</p>
                {channels.channels.map((ch) => (
                  <div key={ch.name} className="d4-channels__item">
                    <h4>{ch.name}</h4>
                    <p>{ch.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="d4-wrap">
        <div className="d4-close">
          <div className="d4-close__flow">
            <h3 className="d4-crosshead">{summary.title}</h3>
            <p className="d4-close__opening">{summary.opening}</p>
            <FlowTimeline />
          </div>
          <aside className="d4-note" aria-labelledby="d4-note-title">
            <h4 id="d4-note-title" className="d4-note__title">
              {note.eyebrow}
            </h4>
            {note.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </aside>
        </div>
        <div className="d4-feature__end">
          <p className="d4-feature__final">{finale.statement}</p>
          <div className="d4-feature__actions">
            <Btn label={finale.ctaButton ?? cta.primaryAlt} />
            <a href={caseStudyHref} className="d4-link">
              Przeczytaj całe case study
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Nagłówek (winieta)                                                  */
/* ------------------------------------------------------------------ */

function Masthead() {
  return (
    <header className="d4-mast">
      <div className="d4-wrap d4-mast__in">
        <a href="#top" className="d4-logo" aria-label="Digitilio – początek strony">
          <img src={brand.logoNav} alt="" width={34} height={34} />
          <span>{brand.name}</span>
        </a>
        <nav aria-label="Główna" className="d4-nav">
          {nav.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
          <a href={languageLink.href} lang="en" aria-label="English version">
            {languageLink.label}
          </a>
        </nav>
        <button type="button" className="d4-btn d4-btn--plum d4-btn--small d4-mast__cta" onClick={openContact}>
          {cta.nav}
        </button>
        <Sheet>
          <SheetTrigger className="d4-burger" aria-label="Menu">
            <Menu aria-hidden="true" />
          </SheetTrigger>
          <SheetContent side="right" className="d4-sheet">
            <SheetTitle className="d4-sheet__title">Menu</SheetTitle>
            <nav aria-label="Menu mobilne" className="d4-sheet__nav">
              {nav.map((n) => (
                <SheetClose asChild key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </SheetClose>
              ))}
              <a href={languageLink.href} lang="en">
                English
              </a>
            </nav>
            <Btn label={cta.nav} />
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

function FloatingCta() {
  const show = useFloatingCta("d4-cover", ["kontakt", "d4-footer"]);
  return (
    <div className="d4-float" data-show={show || undefined} aria-hidden={!show}>
      <button type="button" className="d4-btn d4-btn--plum d4-float__btn" onClick={openContact} tabIndex={show ? 0 : -1}>
        <span className="d4-float__long">{cta.primaryAlt}</span>
        <span className="d4-float__short">{cta.nav}</span>
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Strona                                                              */
/* ------------------------------------------------------------------ */

export default function ReportazZDanymi() {
  const [firstAbout, ...restAbout] = about.paragraphs;
  const [nameLead, nameRest] = firstAbout.split(brand.person);

  return (
    <div className="d4" id="top">
      <a href="#main" className="d4-skip">
        Przejdź do treści
      </a>
      <Masthead />

      <main id="main">
        {/* OKŁADKA */}
        <section className="d4-cover" id="d4-cover" aria-labelledby="d4-title">
          <div className="d4-wrap d4-cover__grid">
            <div className="d4-cover__text">
              <p className="d4-cover__strap">
                <span>{brand.person}</span>
                <span>{brand.role}</span>
              </p>
              <h1 id="d4-title" className="d4-cover__title">
                <span className="d4-cover__lead">{hero.titleLead}</span>{" "}
                <span className="d4-cover__accent">{hero.titleAccent}</span>
              </h1>
              <div className="d4-cover__cta">
                <Btn label={hero.cta} tone="saffron" />
                <span>{hero.note}</span>
              </div>
            </div>
            <figure className="d4-cover__photo">
              <img
                src={photos.portrait.src}
                alt={photos.portrait.alt}
                width={photos.portrait.width}
                height={photos.portrait.height}
              />
            </figure>
          </div>
        </section>

        <References />

        <Feature />

        {/* PROBLEM – artykuł wiodący */}
        <section className="d4-section d4-problem" aria-labelledby="d4-problem-title">
          <div className="d4-wrap">
            <RunningHead section={problem.eyebrow} folio={5} />
            <div className="d4-problem__grid">
              <h2 id="d4-problem-title" className="d4-h2 d4-h2--huge">
                {problem.title}
              </h2>
              <div className="d4-problem__body">
                <p className="d4-lead d4-lead--plain">{hero.lede}</p>
                <p className="d4-body">{problem.lede}</p>
              </div>
            </div>
            <ul className="d4-runins">
              {problem.items.map((p) => (
                <li key={p.number}>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* USŁUGI – spis treści */}
        <section className="d4-section d4-toc" id="uslugi" aria-labelledby="d4-services-title">
          <div className="d4-wrap">
            <RunningHead section={services.eyebrow} folio={6} />
            <div className="d4-toc__grid">
              <div className="d4-toc__head">
                <h2 id="d4-services-title" className="d4-h2">
                  {services.title}
                </h2>
                <p className="d4-body">{services.lede}</p>
              </div>
              <ol className="d4-toc__list">
                {services.items.map((s) => (
                  <li key={s.number}>
                    <span className="d4-toc__n" aria-hidden="true">
                      {s.number}
                    </span>
                    <div>
                      <h3>{s.title}</h3>
                      <p>{s.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <PullQuote>{services.closing}</PullQuote>
          </div>
        </section>

        {/* PROCES */}
        <section className="d4-section d4-process" id="jak-pracuje" aria-labelledby="d4-process-title">
          <div className="d4-wrap">
            <RunningHead section={process.eyebrow} folio={7} />
            <h2 id="d4-process-title" className="d4-h2">
              {process.title}
            </h2>
            <p className="d4-body d4-process__lede">{process.lede}</p>
            <ol className="d4-steps">
              {process.steps.map((s) => (
                <li key={s.number}>
                  <span className="d4-steps__n" aria-hidden="true">
                    {s.number}
                  </span>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </li>
              ))}
            </ol>
            <PullQuote>{process.closing}</PullQuote>
          </div>
        </section>

        {/* O MNIE – profil */}
        <section className="d4-section d4-profile" id="o-mnie" aria-labelledby="d4-about-title">
          <div className="d4-wrap">
            <RunningHead section={about.eyebrow} folio={8} />
            <div className="d4-profile__grid">
              <figure className="d4-profile__photo">
                <img
                  src={photos.about.src}
                  alt={photos.about.alt}
                  width={photos.about.width}
                  height={photos.about.height}
                  loading="lazy"
                />
                <figcaption>
                  {brand.person}, {brand.role}
                </figcaption>
              </figure>
              <div className="d4-profile__text">
                <h2 id="d4-about-title" className="d4-h2 d4-h2--huge">
                  {about.title}
                </h2>
                <div className="d4-cols d4-cols--profile">
                  <p className="d4-dropcap">
                    {nameLead}
                    <strong>{brand.person}</strong>
                    {nameRest}
                  </p>
                  {restAbout.map((p) => (
                    <p key={p.slice(0, 20)}>{p}</p>
                  ))}
                </div>
              </div>
            </div>
            <dl className="d4-stats">
              {stats.map((s) => (
                <div key={s.label}>
                  <dd>
                    {s.value.replace(/\+$/, "")}
                    {s.value.endsWith("+") && <span className="d4-stats__plus">+</span>}
                  </dd>
                  <dt>
                    <span>{s.label}</span>
                    <span className="d4-stats__hint">{s.hint}</span>
                  </dt>
                </div>
              ))}
            </dl>
            <div className="d4-profile__end">
              <figure className="d4-profile__desk">
                <img
                  src={photos.desk.src}
                  alt={photos.desk.alt}
                  width={photos.desk.width}
                  height={photos.desk.height}
                  loading="lazy"
                />
              </figure>
              <div>
                <PullQuote>{about.statement}</PullQuote>
                <Btn label={about.cta} />
              </div>
            </div>
          </div>
        </section>

        {/* DLA KOGO + CO ZYSKUJESZ */}
        <section className="d4-section d4-fit" aria-labelledby="d4-fit-title">
          <div className="d4-wrap">
            <RunningHead section={forWhom.eyebrow} folio={9} />
            <h2 id="d4-fit-title" className="d4-h2">
              {forWhom.title}
            </h2>
            <div className="d4-fit__grid">
              <div>
                <p className="d4-body">{forWhom.lede}</p>
                <ul className="d4-runins d4-runins--stack">
                  {forWhom.situations.map((s) => (
                    <li key={s.title}>
                      <h3>{s.title}</h3>
                      <p>{s.description}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="d4-gain">
                <h3 className="d4-gain__title">{benefits.title}</h3>
                <dl>
                  {benefits.items.map((b) => (
                    <div key={b.title}>
                      <dt>{b.title}</dt>
                      <dd>{b.description}</dd>
                    </div>
                  ))}
                </dl>
                <p className="d4-gain__close">{benefits.closing}</p>
              </div>
            </div>
          </div>
        </section>

        {/* KONTAKT – ostatnia strona */}
        <section className="d4-back" id="kontakt" aria-labelledby="d4-contact-title">
          <div className="d4-wrap">
            <RunningHead section={contact.eyebrow} folio={10} tone="onplum" />
            <div className="d4-back__grid">
              <h2 id="d4-contact-title" className="d4-back__title">
                {contact.title}
              </h2>
              <div className="d4-back__body">
                <p>{contact.lede}</p>
                <div className="d4-cover__cta">
                  <Btn label={contact.cta} tone="saffron" />
                  <span>{contact.note}</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="d4-footer" id="d4-footer">
        <div className="d4-wrap">
          <div className="d4-footer__grid">
            <div className="d4-footer__brand">
              <a href="#top" className="d4-logo" aria-label="Digitilio – początek strony">
                <img src={brand.logoNav} alt="" width={34} height={34} />
                <span>{brand.name}</span>
              </a>
              <p>
                {brand.person}, {brand.role}
              </p>
              <a href={brand.linkedin} className="d4-link">
                LinkedIn
              </a>
            </div>
            <div>
              <h2 className="d4-footer__h">{certificates.title}</h2>
              <p className="d4-footer__lede">{certificates.lede}</p>
              <ul className="d4-footer__certs">
                {certificates.items.map((c) => (
                  <li key={c.label}>
                    <a href={c.href}>{c.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="d4-badges">
              {certificates.badges.map((b) => (
                <img key={b.alt} src={b.src} alt={b.alt} width={72} height={72} loading="lazy" />
              ))}
            </div>
          </div>
          <div className="d4-footer__bottom">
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
