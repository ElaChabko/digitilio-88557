/**
 * Scena case study d6 (fioletowa plansza). Każdy krok ma własny wykres z danych case study;
 * przy przewijaniu plansza przechodzi między nimi. Tylko prawdziwe punkty danych.
 */
import { AnimatePresence, motion } from "framer-motion";
import { cs, facts, channelNames, pl, type Channel } from "./data";

const ease = [0.22, 1, 0.36, 1] as const;

function Bar({ value, max, animate, tone, delay = 0 }: { value: number; max: number; animate: boolean; tone: "a" | "b"; delay?: number }) {
  return (
    <span className="d6-bar">
      <motion.span
        className={`d6-bar__fill d6-bar__fill--${tone}`}
        initial={animate ? { scaleX: 0 } : false}
        animate={{ scaleX: value / max }}
        transition={animate ? { duration: 0.8, ease, delay } : { duration: 0 }}
      />
    </span>
  );
}

const tone = (c: Channel) => (c === "Facebook" ? "a" : "b");

/* 0 – Punkt wyjścia */
function StartFigures() {
  const stats = cs.start.stats ?? [];
  return (
    <div className="d6-stage__figs">
      <p className="d6-stage__cap">Pierwszy, niepełny miesiąc kampanii</p>
      <dl>
        {stats.map((s) => (
          <div key={s.label}>
            <dd>{s.value}</dd>
            <dt>{s.label}</dt>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* 1 – Decyzja 1: ścieżka + koszty kliknięć w lutym */
function FlowCosts({ animate }: { animate: boolean }) {
  const flow = cs.d1.flow ?? [];
  const [clicks, booksy, messenger] = cs.d1.stats ?? [];
  const range = messenger.value.replace(/-/g, "–");
  return (
    <div className="d6-stage__flow">
      <ol className="d6-chain" aria-label="Struktura kampanii">
        {flow.map((f, i) => (
          <motion.li
            key={f.label}
            initial={animate ? { opacity: 0, y: 8 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={animate ? { duration: 0.5, ease, delay: i * 0.08 } : { duration: 0 }}
          >
            {f.label}
          </motion.li>
        ))}
      </ol>
      <div className="d6-costs">
        <p className="d6-stage__cap">
          {clicks.value} {clicks.label}
        </p>
        <div className="d6-costs__row">
          <span className="d6-costs__name">{booksy.label}</span>
          <Bar value={0.72} max={0.8} animate={animate} tone="b" />
          <span className="d6-costs__val">{booksy.value}</span>
        </div>
        <div className="d6-costs__row">
          <span className="d6-costs__name">{messenger.label}</span>
          <span className="d6-bar">
            <motion.span
              className="d6-bar__fill d6-bar__fill--a"
              initial={animate ? { scaleX: 0 } : false}
              animate={{ scaleX: 0.39 / 0.8 }}
              transition={animate ? { duration: 0.8, ease, delay: 0.1 } : { duration: 0 }}
            />
            <span className="d6-bar__range" style={{ left: `${(0.39 / 0.8) * 100}%`, width: `${(0.05 / 0.8) * 100}%` }} />
          </span>
          <span className="d6-costs__val">{range}</span>
        </div>
      </div>
    </div>
  );
}

/* 2 – Decyzja 2: zdanie zamiast wykresu */
function Verdict() {
  return (
    <blockquote className="d6-stage__quote">
      <p>{cs.d2.paragraphs[1]}</p>
    </blockquote>
  );
}

/* 3 – Decyzja 3: czerwiec vs lipiec, odwiedziny i koszt */
function Comparison({ animate }: { animate: boolean }) {
  const max = 2000;
  return (
    <figure className="d6-stage__cmp">
      <figcaption className="d6-stage__cap">Odwiedziny profili i stron: czerwiec i lipiec</figcaption>
      {channelNames.map((c, k) => (
        <div key={c} className="d6-cmp">
          <p className="d6-cmp__name">
            <span className={`d6-swatch d6-swatch--${tone(c)}`} aria-hidden="true" />
            {c}
          </p>
          <div className="d6-costs__row">
            <span className="d6-costs__name">czerwiec</span>
            <Bar value={facts.june[c].visits} max={max} animate={animate} tone={tone(c)} delay={k * 0.1} />
            <span className="d6-costs__val">
              {pl(facts.june[c].visits)} <small>ok. {pl(facts.june[c].cost, 2)} zł</small>
            </span>
          </div>
          <div className="d6-costs__row">
            <span className="d6-costs__name">lipiec</span>
            <Bar value={facts.july[c].visits} max={max} animate={animate} tone={tone(c)} delay={0.15 + k * 0.1} />
            <span className="d6-costs__val">
              {pl(facts.july[c].visits)} <small>{pl(facts.july[c].cost, 2)} zł</small>
            </span>
          </div>
        </div>
      ))}
      <p className="d6-stage__foot">{cs.d3.paragraphs[2]}</p>
    </figure>
  );
}

/* 4 – Rezultat: obserwujący, dwa prawdziwe punkty na kanał */
function Growth({ animate }: { animate: boolean }) {
  const W = 400;
  const H = 300;
  const y = (v: number) => H - 30 - (v / 2000) * (H - 70);
  const [fromLabel, toLabel] = facts.followers.Facebook.period.split(" → ");
  return (
    <figure className="d6-stage__growth">
      <figcaption className="d6-stage__cap">Obserwujący, {facts.followers.Facebook.period}</figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={channelNames.map((c) => `${c}: z ${facts.followers[c].from} do ${facts.followers[c].to}`).join("; ")}>
        <line x1={60} x2={60} y1={20} y2={H - 30} className="d6-axis" />
        <line x1={340} x2={340} y1={20} y2={H - 30} className="d6-axis" />
        <text x={60} y={H - 6} className="d6-axis__label" textAnchor="middle">
          {fromLabel}
        </text>
        <text x={340} y={H - 6} className="d6-axis__label" textAnchor="middle">
          {toLabel}
        </text>
        {channelNames.map((c, k) => {
          const f = facts.followers[c];
          return (
            <g key={c} className={`d6-slope d6-slope--${tone(c)}`}>
              <motion.line
                x1={60}
                y1={y(f.from)}
                x2={340}
                y2={y(f.to)}
                initial={animate ? { pathLength: 0 } : false}
                animate={{ pathLength: 1 }}
                transition={animate ? { duration: 1, ease, delay: k * 0.15 } : { duration: 0 }}
              />
              <circle cx={60} cy={y(f.from)} r={6} />
              <circle cx={340} cy={y(f.to)} r={7} />
              <text x={48} y={y(f.from) + (k === 0 ? -8 : 16)} textAnchor="end" className="d6-slope__val">
                {f.from}
              </text>
              <text x={352} y={y(f.to) + 5} className="d6-slope__val d6-slope__val--end">
                {f.to}
              </text>
              <text x={200} y={(y(f.from) + y(f.to)) / 2 + (k === 0 ? -30 : 38)} textAnchor="middle" className="d6-slope__name">
                {c}
              </text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}

/* 5 – 1 mln wyświetleń vs lokalność odbiorców */
function Spotlight({ animate }: { animate: boolean }) {
  return (
    <figure className="d6-stage__spot">
      <p className="d6-spot__value">{cs.spotlight.value}</p>
      <p className="d6-spot__label">{cs.spotlight.label}</p>
      <figcaption className="d6-stage__cap">Odbiorcy z Polski w lipcu</figcaption>
      {channelNames.map((c, k) => (
        <div key={c} className="d6-costs__row">
          <span className="d6-costs__name">{c}</span>
          <Bar value={facts.locality[c].poland} max={100} animate={animate} tone={tone(c)} delay={k * 0.12} />
          <span className="d6-costs__val">{pl(facts.locality[c].poland, 1)}%</span>
        </div>
      ))}
    </figure>
  );
}

export const caseSteps = ["start", "d1", "d2", "d3", "growth", "spot"] as const;
export type CaseStep = (typeof caseSteps)[number];
/** Na stronie głównej trzy kroki: punkt wyjścia, porównanie kanałów, rezultat. */
export const caseBeats: readonly CaseStep[] = ["start", "d3", "growth"];

function Visual({ step, animate }: { step: CaseStep; animate: boolean }) {
  switch (step) {
    case "start":
      return <StartFigures />;
    case "d1":
      return <FlowCosts animate={animate} />;
    case "d2":
      return <Verdict />;
    case "d3":
      return <Comparison animate={animate} />;
    case "growth":
      return <Growth animate={animate} />;
    case "spot":
      return <Spotlight animate={animate} />;
  }
}

export function CaseStage({ step, animate }: { step: CaseStep; animate: boolean }) {
  if (!animate) {
    return (
      <div className="d6-stage">
        <Visual step={step} animate={false} />
      </div>
    );
  }
  return (
    <div className="d6-stage" aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={step}
          className="d6-stage__frame"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease }}
        >
          <Visual step={step} animate />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
