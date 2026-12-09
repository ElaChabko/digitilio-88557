/**
 * C5 „Szkicownik strategii” – rysunki odręczne. Kreski mają drobne, deterministyczne drgania
 * (dwa pociągnięcia jak markerem), a filtr SVG dodaje nierówność tuszu.
 * Napisy w rysunkach pochodzą z kitu (tytuły problemów, kroków, słowa z leadów).
 */
import type { ReactNode } from "react";

const rng = (seed: number) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};

/** Odręczna linia: dwa lekko różne pociągnięcia. */
export function rLine(x1: number, y1: number, x2: number, y2: number, seed = 1, wobble = 2.2) {
  const rand = rng(seed);
  const j = () => (rand() - 0.5) * wobble * 2;
  const stroke = () => {
    const mx = (x1 + x2) / 2 + j() * 1.5;
    const my = (y1 + y2) / 2 + j() * 1.5;
    return `M${(x1 + j()).toFixed(1)} ${(y1 + j()).toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${(x2 + j()).toFixed(1)} ${(y2 + j()).toFixed(1)}`;
  };
  return `${stroke()} ${stroke()}`;
}

/** Odręczne kółko: elipsa z zakładką na końcu, jak przy zakreślaniu markerem. */
export function rEllipse(cx: number, cy: number, rx: number, ry: number, seed = 1, turns = 1.12) {
  const rand = rng(seed);
  const start = rand() * Math.PI * 2;
  const steps = 40;
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const t = start + (i / steps) * Math.PI * 2 * turns;
    const k = 1 + (rand() - 0.5) * 0.06 + (i / steps) * 0.05;
    const x = cx + Math.cos(t) * rx * k;
    const y = cy + Math.sin(t) * ry * k;
    d += `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)} `;
  }
  return d;
}

/** Odręczna strzałka z grotem. */
export function rArrow(x1: number, y1: number, x2: number, y2: number, seed = 1, bend = 0.18) {
  const rand = rng(seed);
  const mx = (x1 + x2) / 2 - (y2 - y1) * bend + (rand() - 0.5) * 4;
  const my = (y1 + y2) / 2 + (x2 - x1) * bend + (rand() - 0.5) * 4;
  const a = Math.atan2(y2 - my, x2 - mx);
  const h = 14;
  const l = [x2 - Math.cos(a - 0.5) * h, y2 - Math.sin(a - 0.5) * h];
  const r = [x2 - Math.cos(a + 0.5) * h, y2 - Math.sin(a + 0.5) * h];
  return `M${x1} ${y1} Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2} ${y2} M${l[0].toFixed(1)} ${l[1].toFixed(1)} L${x2} ${y2} L${r[0].toFixed(1)} ${r[1].toFixed(1)}`;
}

/** Bazgroł – plątanina. */
export function scribble(cx: number, cy: number, w: number, h: number, seed = 3, n = 16) {
  const rand = rng(seed);
  let d = `M${cx} ${cy}`;
  for (let i = 0; i < n; i++) {
    d += ` Q${(cx + (rand() - 0.5) * w * 1.3).toFixed(1)} ${(cy + (rand() - 0.5) * h * 1.3).toFixed(1)} ${(cx + (rand() - 0.5) * w).toFixed(1)} ${(cy + (rand() - 0.5) * h).toFixed(1)}`;
  }
  return d;
}

/** Wspólne filtry (nierówny tusz, postrzępiony brzeg plam koloru). Raz na stronę. */
export function SketchDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <filter id="c5-ink" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.2" />
        </filter>
        <filter id="c5-rough" x="-3%" y="-3%" width="106%" height="106%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="8" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="18" />
        </filter>
      </defs>
    </svg>
  );
}

function Svg({ vb, className, children }: { vb: string; className: string; children: ReactNode }) {
  return (
    <svg className={className} viewBox={vb} aria-hidden="true" focusable="false">
      <g filter="url(#c5-ink)">{children}</g>
    </svg>
  );
}

/**
 * Hero: szkic sita. Na górze słowa z kitu (kanały z opisu problemu) i bazgroły,
 * sito, pod nim trzy decyzje.
 */
export function SieveSketch({ words, outcomes }: { words: string[]; outcomes: [string, string, string] }) {
  const pos: [number, number, number][] = [
    [90, 70, -8],
    [330, 52, 5],
    [180, 150, 4],
    [420, 140, -6],
    [70, 220, 3],
    [300, 228, -3],
  ];
  return (
    <Svg vb="0 0 560 640" className="sieve">
      {words.slice(0, 6).map((w, i) => (
        <text
          key={w}
          x={pos[i][0]}
          y={pos[i][1]}
          transform={`rotate(${pos[i][2]} ${pos[i][0]} ${pos[i][1]})`}
          className="sk-word"
        >
          {w}
        </text>
      ))}
      <path d={scribble(250, 110, 60, 40, 5, 10)} className="sk-pencil" />
      <path d={scribble(470, 220, 50, 40, 7, 9)} className="sk-pencil" />
      {/* lejek-sito */}
      <path d={rLine(30, 290, 530, 290, 11)} className="sk-ink" />
      <path d={rLine(30, 290, 200, 380, 12)} className="sk-ink" />
      <path d={rLine(530, 290, 360, 380, 13)} className="sk-ink" />
      <path d={rLine(200, 380, 360, 380, 14)} className="sk-ink" />
      {[60, 110, 160, 210, 260, 310, 360, 410, 460, 500].map((x, i) => (
        <path key={x} d={rLine(x, 300, x + (280 - x) * 0.32, 372, 20 + i, 1.4)} className="sk-hatch" />
      ))}
      {/* trzy wyjścia */}
      <path d={rArrow(230, 392, 110, 470, 31)} className="sk-vio" />
      <path d={rArrow(280, 392, 280, 474, 32, 0)} className="sk-vio" />
      <path d={rArrow(330, 392, 450, 470, 33, -0.18)} className="sk-vio" />
      <path d={rEllipse(110, 540, 92, 58, 41)} className="sk-red" />
      <text x="110" y="548" className="sk-out" textAnchor="middle">
        {outcomes[0]}
      </text>
      <path d={rEllipse(280, 540, 66, 40, 42)} className="sk-pencil-thin" />
      <text x="280" y="532" className="sk-out sk-out--sm" textAnchor="middle">
        <tspan x="280">{outcomes[1].split(" ")[0]}</tspan>
        <tspan x="280" dy="26">
          {outcomes[1].split(" ").slice(1).join(" ")}
        </tspan>
      </text>
      <text x="450" y="532" className="sk-out sk-out--sm sk-out--muted" textAnchor="middle">
        <tspan x="450">{outcomes[2].split(" ")[0]}</tspan>
        <tspan x="450" dy="26">
          {outcomes[2].split(" ").slice(1).join(" ")}
        </tspan>
      </text>
      <path d={rLine(388, 512, 512, 556, 51, 1.6)} className="sk-red-thin" />
    </Svg>
  );
}

/** Odręczny cudzysłów. */
export function QuoteSketch({ seed = 1 }: { seed?: number }) {
  return (
    <Svg vb="0 0 70 48" className="q-sketch">
      <path d="M26 6 C12 12 8 22 9 33" className="sk-vio" />
      <path d={rEllipse(17, 35, 8, 8, seed, 1)} className="sk-vio-fill" />
      <path d="M60 6 C46 12 42 22 43 33" className="sk-vio" />
      <path d={rEllipse(51, 35, 8, 8, seed + 1, 1)} className="sk-vio-fill" />
    </Svg>
  );
}

/** Case study: odręczne słupki o wysokości proporcjonalnej do liczby obserwujących. */
export function GrowthSketch({
  bars,
}: {
  bars: { label: string; group: string; value: number; text: string; tone: "pencil" | "vio" | "red" }[];
}) {
  const H = 300;
  const max = Math.max(...bars.map((b) => b.value));
  const w = 70;
  const gap = 46;
  const W = bars.length * (w + gap) + 20;
  return (
    <Svg vb={`0 0 ${W} ${H + 90}`} className="growth-sk">
      <path d={rLine(0, H + 10, W, H + 10, 61, 1.5)} className="sk-ink" />
      {bars.map((b, i) => {
        const x = 20 + i * (w + gap);
        const h = (b.value / max) * (H - 30);
        const y = H + 10 - h;
        const hatch = [];
        for (let k = 8; k < h; k += 9) hatch.push(rLine(x + 4, y + k, x + w - 4, y + k - 10, 70 + i * 10 + k, 1.2));
        return (
          <g key={`${b.group}-${b.label}`}>
            <path d={`${rLine(x, H + 10, x, y, 80 + i)} ${rLine(x, y, x + w, y, 90 + i)} ${rLine(x + w, y, x + w, H + 10, 100 + i)}`} className={`sk-${b.tone === "pencil" ? "ink" : b.tone}`} />
            <path d={hatch.join(" ")} className={`sk-hatch sk-hatch--${b.tone}`} />
            <text x={x + w / 2} y={y - 12} textAnchor="middle" className="sk-num">
              {b.text}
            </text>
            <text x={x + w / 2} y={H + 40} textAnchor="middle" className="sk-cap">
              {b.label}
            </text>
            {i % 2 === 0 && (
              <text x={x + w + gap / 2} y={H + 78} textAnchor="middle" className="sk-group">
                {b.group}
              </text>
            )}
          </g>
        );
      })}
    </Svg>
  );
}

/** Problemy: cztery małe szkice. */
export function ProblemSketch({ kind }: { kind: 0 | 1 | 2 | 3 }) {
  return (
    <Svg vb="0 0 120 90" className="p-sketch">
      {kind === 0 && (
        <g>
          <path d={rArrow(60, 45, 14, 12, 1, 0.1)} className="sk-ink" />
          <path d={rArrow(60, 45, 108, 18, 2, -0.1)} className="sk-ink" />
          <path d={rArrow(60, 45, 20, 80, 3, -0.1)} className="sk-ink" />
          <path d={rArrow(60, 45, 106, 78, 4, 0.1)} className="sk-ink" />
          <path d={rEllipse(60, 45, 8, 8, 5)} className="sk-red" />
        </g>
      )}
      {kind === 1 && (
        <g>
          <path d={`${rLine(30, 50, 90, 50, 6)} ${rLine(30, 50, 34, 86, 7)} ${rLine(90, 50, 86, 86, 8)} ${rLine(34, 86, 86, 86, 9)}`} className="sk-ink" />
          {[
            [40, 36], [58, 30], [76, 38], [48, 16], [68, 12], [88, 22], [30, 24],
          ].map(([x, y], i) => (
            <path key={i} d={rEllipse(x, y, 8, 7, 10 + i, 1)} className={i % 3 === 0 ? "sk-vio" : "sk-pencil-thin"} />
          ))}
        </g>
      )}
      {kind === 2 && (
        <g>
          <path d={`${rLine(14, 80, 14, 10, 20)} ${rLine(14, 80, 100, 80, 21)}`} className="sk-ink" />
          <path d="M20 70 L38 58 L52 64 L68 40 L82 46" className="sk-vio" />
          <text x="98" y="40" className="sk-q">?</text>
        </g>
      )}
      {kind === 3 && (
        <g>
          <path d={rEllipse(28, 45, 14, 14, 30)} className="sk-vio" />
          {[14, 34, 56, 76].map((y, i) => (
            <path key={y} d={rArrow(44, 45, 104, y, 40 + i, 0.05)} className="sk-pencil-thin" />
          ))}
        </g>
      )}
    </Svg>
  );
}

/** Dzieli tytuł na dwie możliwie równe linie. */
function twoLines(t: string) {
  const words = t.split(" ");
  if (t.length < 16 || words.length < 2) return [t];
  let best = 1;
  let diff = Infinity;
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(" ").length;
    const b = words.slice(i).join(" ").length;
    if (Math.abs(a - b) < diff) {
      diff = Math.abs(a - b);
      best = i;
    }
  }
  return [words.slice(0, best).join(" "), words.slice(best).join(" ")];
}

/** Proces jako pętla rysowana markerem: cztery etapy i powrót do danych. */
export function LoopSketch({ titles }: { titles: string[] }) {
  const nodes: [number, number][] = [
    [140, 90],
    [480, 90],
    [480, 330],
    [140, 330],
  ];
  return (
    <Svg vb="0 0 620 420" className="loop">
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <path d={rEllipse(x, y, 128, 62, 200 + i)} className={i === 0 ? "sk-red" : "sk-ink"} />
          <text x={x} y={y - 22} textAnchor="middle" className="loop-no">
            {i + 1}
          </text>
          <text x={x} y={y + 4} textAnchor="middle" className="loop-t">
            {twoLines(titles[i] ?? "").map((line, k) => (
              <tspan key={k} x={x} dy={k === 0 ? 0 : 22}>
                {line}
              </tspan>
            ))}
          </text>
        </g>
      ))}
      <path d={rArrow(272, 86, 348, 86, 210, 0.15)} className="sk-vio" />
      <path d={rArrow(480, 158, 480, 262, 211, 0.15)} className="sk-vio" />
      <path d={rArrow(348, 334, 272, 334, 212, 0.15)} className="sk-vio" />
      <path d={rArrow(140, 262, 140, 158, 213, 0.15)} className="sk-vio" />
    </Svg>
  );
}

/** Podkreślenie markerem pod nagłówkiem. */
export function Underline({ tone = "red" }: { tone?: "red" | "vio" }) {
  return (
    <Svg vb="0 0 300 20" className="underline">
      <path d={`M4 12 C80 6 180 4 296 9 M14 16 C100 12 200 11 288 14`} className={`sk-${tone}`} />
    </Svg>
  );
}
