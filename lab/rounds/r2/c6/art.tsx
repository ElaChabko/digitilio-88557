/**
 * C6 „Kolaż” – wycinanki z papieru i zdjęć. Brzegi są „darte”: wielokąty z drobnymi,
 * deterministycznymi zębami (clip-path w CSS albo ścieżka SVG).
 */
import type { CSSProperties } from "react";

const rng = (seed: number) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};

type Edges = { top?: number; right?: number; bottom?: number; left?: number };

/**
 * clip-path: polygon(...) z dartymi krawędziami. Amplituda w px na każdej krawędzi
 * (0 = prosta). Punkty co ~2–4% długości boku.
 */
export function torn(seed: number, edges: Edges = { top: 7, right: 0, bottom: 7, left: 0 }): CSSProperties {
  const rand = rng(seed);
  const pts: string[] = [];
  const step = () => 1.6 + rand() * 2.6;
  const amp = (a = 0) => (a ? (rand() * a).toFixed(1) : "0");
  // góra: od lewej do prawej
  for (let x = 0; x < 100; x += step()) pts.push(`${x.toFixed(2)}% ${amp(edges.top)}px`);
  pts.push(`100% ${amp(edges.top)}px`);
  // prawa: z góry na dół
  for (let y = 0; y < 100; y += step()) pts.push(`calc(100% - ${amp(edges.right)}px) ${y.toFixed(2)}%`);
  // dół: od prawej do lewej
  for (let x = 100; x > 0; x -= step()) pts.push(`${x.toFixed(2)}% calc(100% - ${amp(edges.bottom)}px)`);
  pts.push(`0% calc(100% - ${amp(edges.bottom)}px)`);
  // lewa: z dołu do góry
  for (let y = 100; y > 0; y -= step()) pts.push(`${amp(edges.left)}px ${y.toFixed(2)}%`);
  return { clipPath: `polygon(${pts.join(", ")})` };
}

/** Darty pasek SVG o długości proporcjonalnej do wartości. */
function stripPath(len: number, h: number, seed: number) {
  const rand = rng(seed);
  let d = `M0 ${(rand() * 3).toFixed(1)}`;
  for (let x = 6; x < len; x += 5 + rand() * 6) d += ` L${x.toFixed(1)} ${(rand() * 3.5).toFixed(1)}`;
  // poszarpany koniec
  for (let y = 0; y <= h; y += 4 + rand() * 5) d += ` L${(len - rand() * 7).toFixed(1)} ${Math.min(h, y).toFixed(1)}`;
  for (let x = len; x > 0; x -= 5 + rand() * 6) d += ` L${x.toFixed(1)} ${(h - rand() * 3.5).toFixed(1)}`;
  return d + ` L0 ${h} Z`;
}

/**
 * Wzrost jako dwa paski darte z papieru: długość proporcjonalna do liczby obserwujących
 * (wspólna skala dla wszystkich pasków).
 */
export function TornBars({ from, to, max, seed }: { from: number; to: number; max: number; seed: number }) {
  const W = 1000;
  const h = 64;
  return (
    <svg className="torn-bars" viewBox={`0 0 ${W} ${h * 2 + 24}`} aria-hidden="true" focusable="false">
      <path d={stripPath((from / max) * W, h, seed)} className="tb-from" />
      <g transform={`translate(0 ${h + 24})`}>
        <path d={stripPath((to / max) * W, h, seed + 9)} className="tb-to grow-x" />
      </g>
    </svg>
  );
}

/** Wycinanki do kroków procesu: koło, połówka, pasy, łuk. */
export function CutShape({ kind }: { kind: 0 | 1 | 2 | 3 }) {
  return (
    <svg className="cut-shape" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      {kind === 0 && (
        <g>
          <circle cx="60" cy="60" r="48" className="cs-vio" />
          <circle cx="78" cy="44" r="16" className="cs-lime" />
        </g>
      )}
      {kind === 1 && (
        <g>
          <path d="M12 64 A48 48 0 0 1 108 64 Z" className="cs-vio" />
          <rect x="12" y="72" width="96" height="14" className="cs-lime" />
          <rect x="30" y="94" width="60" height="10" className="cs-ink" />
        </g>
      )}
      {kind === 2 && (
        <g>
          <rect x="14" y="18" width="92" height="18" className="cs-vio" />
          <rect x="14" y="48" width="70" height="18" className="cs-vio" />
          <rect x="14" y="78" width="46" height="18" className="cs-lime" />
        </g>
      )}
      {kind === 3 && (
        <g>
          <path d="M20 96 A44 44 0 1 1 100 72" className="cs-arc" />
          <path d="M88 60 L104 74 L90 90 Z" className="cs-ink" />
          <circle cx="20" cy="96" r="12" className="cs-lime" />
        </g>
      )}
    </svg>
  );
}
