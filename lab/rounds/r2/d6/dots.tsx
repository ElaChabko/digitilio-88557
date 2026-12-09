/**
 * Własna grafika d6: 36 kropek = działania marketingowe. Stany od chaosu do planu.
 * Pozycje są deterministyczne (ziarno), animowane framer-motion; kolor przez klasy CSS.
 */
import { motion } from "framer-motion";

export type DotState = "hero" | "chaos" | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;

const N = 36;

function rng(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type P = { x: number; y: number; r: number; o: number; tone: "coral" | "violet" | "lav" | "ghost" };

const rand = rng(11);
const hero = Array.from({ length: N }, () => ({ x: 34 + rand() * 332, y: 34 + rand() * 332 }));
const clusterOf = (i: number) => Math.floor(i / 9);
const chaosCentres = [
  { x: 118, y: 122 },
  { x: 286, y: 104 },
  { x: 112, y: 288 },
  { x: 282, y: 280 },
];
const chaos = Array.from({ length: N }, (_, i) => {
  const c = chaosCentres[clusterOf(i)];
  const a = rand() * Math.PI * 2;
  const d = 18 + rand() * 66;
  return { x: c.x + Math.cos(a) * d, y: c.y + Math.sin(a) * d };
});
const diagCentres = [
  { x: 122, y: 122 },
  { x: 278, y: 122 },
  { x: 122, y: 278 },
  { x: 278, y: 278 },
];
const diag = Array.from({ length: N }, (_, i) => {
  const c = diagCentres[clusterOf(i)];
  const k = i % 9;
  if (k === 0) return { x: c.x, y: c.y };
  const a = ((k - 1) * Math.PI) / 4 - Math.PI / 2;
  return { x: c.x + Math.cos(a) * 36, y: c.y + Math.sin(a) * 36 };
});

/** Kolejność „przesiewania”: przeplatamy grupy, żeby do każdego rzędu trafiło coś z każdej. */
const order = Array.from({ length: N }, (_, i) => (i % 4) * 9 + Math.floor(i / 4));
const rank = new Array<number>(N);
order.forEach((dot, r) => (rank[dot] = r));
const rowOf = (i: number) => (rank[i] < 8 ? 0 : rank[i] < 20 ? 1 : 2);
const posInRow = (i: number) => (rowOf(i) === 0 ? rank[i] : rowOf(i) === 1 ? rank[i] - 8 : rank[i] - 20);
const ROW_Y = [128, 218, 308];

function place(i: number, s: DotState): P {
  const row = rowOf(i);
  const j = posInRow(i);
  if (s === "hero") {
    const tone = (["coral", "violet", "lav", "coral"] as const)[clusterOf(i)];
    return { ...hero[i], r: 5 + (i % 3) * 1.6, o: 1, tone };
  }
  if (s === "chaos") {
    const tone = (["coral", "violet", "lav", "coral"] as const)[clusterOf(i)];
    return { ...chaos[i], r: 6, o: 0.9, tone };
  }
  if (s <= 3) {
    const on = clusterOf(i) === s;
    return { ...chaos[i], r: on ? 8 : 5, o: on ? 1 : 0.5, tone: on ? "coral" : "lav" };
  }
  if (s === 4) return { ...diag[i], r: 7, o: 1, tone: "violet" };
  if (s === 5) {
    const step = [37, 23.6, 17.4][row];
    return { x: 66 + j * step, y: ROW_Y[row], r: [9, 6.5, 5][row], o: [1, 0.85, 0.5][row], tone: (["violet", "lav", "coral"] as const)[row] };
  }
  if (s === 6) {
    if (row === 0) return { x: 60 + j * 40, y: 186, r: 11, o: 1, tone: "violet" };
    if (row === 1) return { x: 66 + j * 24.4, y: 268, r: 5, o: 0.6, tone: "lav" };
    return { x: chaos[i].x, y: 360, r: 0, o: 0, tone: "ghost" };
  }
  // 7 – wdrażamy i wracamy do danych: pętla
  if (row === 0) {
    const a = -Math.PI / 2 + (j * Math.PI * 2) / 8;
    return { x: 200 + Math.cos(a) * 124, y: 200 + Math.sin(a) * 124, r: 11, o: 1, tone: "violet" };
  }
  if (row === 1) {
    const a = -Math.PI / 2 + (j * Math.PI * 2) / 12;
    return { x: 200 + Math.cos(a) * 62, y: 200 + Math.sin(a) * 62, r: 4.5, o: 0.7, tone: "lav" };
  }
  return { x: 200, y: 200, r: 0, o: 0, tone: "ghost" };
}

export const rowLabels = ["w pierwszej kolejności", "może poczekać", "zrezygnować"];

export function DotField({
  state,
  animate,
  label,
}: {
  state: DotState;
  animate: boolean;
  /** Opis stanu dla czytników ekranu. */
  label: string;
}) {
  const t = animate ? { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const } : { duration: 0 };
  const drifting = animate && (state === "hero" || state === "chaos" || (typeof state === "number" && state <= 3));
  return (
    <svg className="d6-dots" viewBox="0 0 400 400" role="img" aria-label={label}>
      {/* Linia planu i pętla */}
      <motion.line
        x1={60}
        y1={186}
        x2={340}
        y2={186}
        className="d6-dots__guide"
        initial={false}
        animate={{ pathLength: state === 6 ? 1 : 0, opacity: state === 6 ? 1 : 0 }}
        transition={t}
      />
      <motion.circle
        cx={200}
        cy={200}
        r={124}
        className="d6-dots__guide"
        initial={false}
        animate={{ pathLength: state === 7 ? 0.94 : 0, opacity: state === 7 ? 1 : 0 }}
        transition={t}
        transform="rotate(-80 200 200)"
      />
      <motion.path
        d="M 168 70 l 13 8 l -13 8"
        className="d6-dots__guide"
        initial={false}
        animate={{ opacity: state === 7 ? 1 : 0 }}
        transition={t}
      />
      {/* Podpisy rzędów (tylko z treści kroku „Ustalamy priorytety”) */}
      {rowLabels.map((text, r) =>
        animate ? (
          <motion.text
            key={text}
            x={58}
            y={ROW_Y[r] - 22}
            className={`d6-dots__label d6-dots__label--${r}`}
            initial={false}
            animate={{ opacity: state === 5 ? 1 : 0 }}
            transition={t}
          >
            {text}
          </motion.text>
        ) : (
          /* Wersja statyczna (ograniczony ruch, telefon): stan końcowy bez animacji. */
          state === 5 && (
            <text key={text} x={58} y={ROW_Y[r] - 22} className={`d6-dots__label d6-dots__label--${r}`}>
              {text}
            </text>
          )
        ),
      )}
      {Array.from({ length: N }, (_, i) => {
        const p = place(i, state);
        return (
          <g
            key={i}
            className={drifting ? "d6-dots__drift" : undefined}
            style={{ ["--dx" as string]: `${((i * 7) % 11) - 5}px`, ["--dy" as string]: `${((i * 5) % 9) - 4}px`, animationDelay: `${-(i % 7)}s` }}
          >
            <motion.circle
              className={`d6-dot d6-dot--${p.tone}`}
              initial={false}
              animate={{ cx: p.x, cy: p.y, r: p.r, opacity: p.o }}
              transition={animate ? { ...t, delay: (rank[i] % 12) * 0.018 } : t}
            />
          </g>
        );
      })}
    </svg>
  );
}
