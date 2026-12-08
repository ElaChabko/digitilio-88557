/**
 * C2 „Mapa decyzji” – kartografia. Poziomice = teren marketingu, plątanina = przypadkowe działania,
 * czerwona trasa = wytyczony kierunek, przerywana pętla = powrót do danych.
 * Kolory przez klasy (.m-*), więc ciemny motyw („mapa nocna”) działa także w SVG.
 */
import type { CSSProperties } from "react";

type Pt = [number, number];

const rng = (seed: number) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};

const f = (n: number) => Math.round(n * 10) / 10;

/** Gładka, zamknięta krzywa przez punkty (Catmull-Rom → Bézier). */
const closed = (pts: Pt[]) => {
  const n = pts.length;
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const p3 = pts[(i + 2) % n];
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d + "Z";
};

/** Otwarta gładka krzywa. */
const open = (pts: Pt[]) => {
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
};

/** Poziomice jednego wzgórza: wspólne harmoniczne, więc linie układają się w siebie. */
const hill = (cx: number, cy: number, r0: number, step: number, levels: number, seed: number, squash = 0.78) => {
  const rand = rng(seed);
  const harm = [2, 3, 5, 7].map((k, i) => ({ k, a: [0.11, 0.07, 0.035, 0.02][i], p: rand() * Math.PI * 2 }));
  const out: string[] = [];
  for (let l = 0; l < levels; l++) {
    const r = r0 + l * step;
    const pts: Pt[] = [];
    const N = 56;
    for (let j = 0; j < N; j++) {
      const t = (j / N) * Math.PI * 2;
      let m = 1;
      for (const h of harm) m += h.a * (1 + l * 0.05) * Math.sin(h.k * t + h.p + l * 0.09);
      pts.push([cx + Math.cos(t) * r * m, cy + Math.sin(t) * r * m * squash]);
    }
    out.push(closed(pts));
  }
  return out;
};

/* ---------------- HERO: mapa całej drogi ---------------- */

const heroHillA = hill(700, 250, 34, 44, 14, 11);
const heroHillB = hill(40, 930, 110, 52, 7, 5, 0.7);

const tangle = (() => {
  const pts: Pt[] = [];
  for (let i = 0; i <= 150; i++) {
    const t = (i / 150) * Math.PI * 2 * 1.15;
    pts.push([
      168 + 74 * Math.sin(3 * t + 0.4) + 34 * Math.cos(5 * t),
      640 + 46 * Math.sin(4 * t + 1) + 28 * Math.cos(7 * t + 0.3),
    ]);
  }
  return open(pts);
})();

export const heroWaypoints: { p: Pt; label: string; side: "l" | "r" }[] = [
  { p: [318, 572], label: "diagnoza", side: "r" },
  { p: [452, 470], label: "priorytety", side: "r" },
  { p: [578, 372], label: "plan", side: "l" },
  { p: [700, 252], label: "wdrożenie", side: "r" },
];

const heroRoute = open([
  [236, 640],
  [280, 600],
  heroWaypoints[0].p,
  [380, 536],
  heroWaypoints[1].p,
  [508, 432],
  heroWaypoints[2].p,
  [640, 320],
  heroWaypoints[3].p,
]);

/**
 * compact = kadr na telefon: przycięty do trasy, żeby cztery przystanki wypełniały szerokość,
 * a podpisy zostały na mapie (większe, przez CSS).
 */
export function HeroMap({ compact = false }: { compact?: boolean }) {
  return (
    <svg
      className={compact ? "map map-hero map-compact" : "map map-hero map-full"}
      viewBox={compact ? "84 136 716 600" : "0 0 1000 820"}
      aria-hidden="true"
      focusable="false"
    >
      <g className="m-contours">
        {heroHillB.map((d, i) => (
          <path key={`b${i}`} d={d} className={i % 3 === 2 ? "m-c m-c-index" : "m-c"} />
        ))}
        {heroHillA.map((d, i) => (
          <path key={`a${i}`} d={d} className={i % 4 === 3 ? "m-c m-c-index" : "m-c"} />
        ))}
      </g>

      {/* plątanina przypadkowych działań */}
      <path d={tangle} className="m-tangle" />

      {/* powrót do danych: pętla korekty */}
      <path d="M716 270 C 880 330, 860 560, 640 540 S 470 500, 466 486" className="m-return" />
      <path d="M478 500 L464 486 L484 480" className="m-return m-return-head" />

      {/* trasa */}
      <path d={heroRoute} className="m-route m-draw" pathLength={1} />

      {heroWaypoints.map((w, i) => {
        const side = compact && i === 3 ? "l" : w.side;
        const r = compact ? 24 : 17;
        return (
          <g key={w.label} className="m-wp" style={{ "--d": `${600 + i * 380}ms` } as CSSProperties}>
            <circle cx={w.p[0]} cy={w.p[1]} r={r} className="m-wp-dot" />
            <text x={w.p[0]} y={w.p[1] + (compact ? 9 : 6)} className="m-wp-num">
              {i + 1}
            </text>
            <text
              x={w.p[0] + (side === "r" ? r + 12 : -(r + 12))}
              y={w.p[1] + (compact ? 11 : 7)}
              textAnchor={side === "r" ? "start" : "end"}
              className="m-label"
            >
              {w.label}
            </text>
          </g>
        );
      })}

      {/* cel */}
      <g className="m-wp" style={{ "--d": "2200ms" } as CSSProperties}>
        <path d="M700 234 V160" className="m-pole" />
        <path d="M700 160 L752 176 L700 194 Z" className="m-flag" />
      </g>

      {/* róża wiatrów */}
      <g transform="translate(908 96)" className="m-compass">
        <circle r="34" className="m-c" />
        <path d="M0 -46 L8 0 L0 8 L-8 0 Z" className="m-needle" />
        <path d="M0 46 L8 0 L0 -8 L-8 0 Z" className="m-needle-s" />
      </g>
    </svg>
  );
}

/* ---------------- Legenda problemów (64×64) ---------------- */

const legendRings = hill(32, 32, 9, 8, 3, 21, 0.85);

export function LegendSymbol({ kind }: { kind: 0 | 1 | 2 | 3 }) {
  return (
    <svg className="legend-sym" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      {kind === 0 && (
        <g>
          {[[12, 16], [46, 10], [30, 30], [10, 48], [52, 44], [36, 54]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={4} className={i === 2 ? "m-route-fill" : "m-ink-fill"} />
          ))}
        </g>
      )}
      {kind === 1 && (
        <g>
          <path d="M6 22 C 22 26, 26 28, 30 32 C 26 36, 22 38, 6 42" className="m-c m-c-index" />
          <path d="M58 22 C 42 26, 38 28, 34 32 C 38 36, 42 38, 58 42" className="m-c m-c-index" />
          {[8, 20, 32, 44, 56].map((x, i) => (
            <path key={x} d={`M${x} 4 Q ${(x + 32) / 2} 18 32 30`} className={i === 2 ? "m-route-thin" : "m-ink-thin"} />
          ))}
          <path d="M32 34 V60" className="m-route-thin" />
        </g>
      )}
      {kind === 2 && (
        <g>
          {legendRings.map((d, i) => (
            <path key={i} d={d} className="m-c m-c-strong" />
          ))}
          <circle cx="54" cy="12" r="7" className="m-dash" />
        </g>
      )}
      {kind === 3 && (
        <g>
          <path d="M6 32 H26" className="m-route-thin" />
          <path d="M26 32 C 36 32, 40 10, 58 8" className="m-ink-thin" />
          <path d="M26 32 C 38 32, 42 24, 58 24" className="m-ink-thin" />
          <path d="M26 32 C 38 32, 42 40, 58 40" className="m-ink-thin" />
          <path d="M26 32 C 36 32, 40 54, 58 56" className="m-ink-thin" />
          <circle cx="26" cy="32" r="4" className="m-route-fill" />
        </g>
      )}
    </svg>
  );
}

/* ---------------- Usługi: małe arkusze mapy (160×110) ---------------- */

const sheetRings = hill(80, 58, 10, 12, 5, 31, 0.72);
const sheetRingsB = hill(110, 62, 8, 11, 5, 43, 0.7);

export function SheetArt({ kind }: { kind: 0 | 1 | 2 | 3 }) {
  return (
    <svg className="sheet-art" viewBox="0 0 160 110" aria-hidden="true" focusable="false">
      {kind === 0 && (
        <g>
          {sheetRings.map((d, i) => (
            <path key={i} d={d} className="m-c m-c-strong" />
          ))}
          <circle cx="66" cy="50" r="26" className="m-lens" />
          <path d="M85 69 L104 88" className="m-lens-handle" />
        </g>
      )}
      {kind === 1 && (
        <g transform="translate(80 55)">
          <circle r="40" className="m-c m-c-strong" />
          <circle r="28" className="m-c" />
          <path d="M0 -48 L9 0 L0 9 L-9 0 Z" className="m-needle" />
          <path d="M0 48 L9 0 L0 -9 L-9 0 Z" className="m-needle-s" />
          <path d="M-48 0 H-36 M36 0 H48" className="m-ink-thin" />
        </g>
      )}
      {kind === 2 && (
        <g>
          {sheetRingsB.map((d, i) => (
            <path key={i} d={d} className="m-c" />
          ))}
          <path d="M14 96 C 40 92, 52 70, 74 70 S 100 64, 110 62" className="m-route" />
          <path d="M110 62 V24" className="m-pole" />
          <path d="M110 24 L138 33 L110 42 Z" className="m-flag" />
          <circle cx="14" cy="96" r="6" className="m-route-fill" />
        </g>
      )}
      {kind === 3 && (
        <g>
          <path d="M40 55 C 40 20, 120 20, 120 55 C 120 90, 40 90, 40 55 Z" className="m-route" />
          {[[40, 55], [80, 29], [120, 55], [80, 81]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={7} className="m-wp-dot" />
          ))}
          <path d="M74 23 L84 29 L74 35" className="m-ink-thin" />
        </g>
      )}
    </svg>
  );
}

/* ---------------- Proces: trasa w poziomie (1200×190) ---------------- */

export function ProcessRoute() {
  const xs = [150, 450, 750, 1050];
  const ys = [118, 70, 112, 62];
  const pts: Pt[] = [[0, 140], [xs[0], ys[0]], [300, 96], [xs[1], ys[1]], [600, 100], [xs[2], ys[2]], [900, 84], [xs[3], ys[3]], [1200, 40]];
  return (
    <svg className="map process-route" viewBox="0 0 1200 190" aria-hidden="true" focusable="false">
      <path d="M1050 62 C 1130 130, 1000 182, 760 176 S 470 170, 452 92" className="m-return" />
      <path d="M440 104 L452 90 L464 104" className="m-return m-return-head" />
      <path d={open(pts)} className="m-route" />
      {xs.map((x, i) => (
        <g key={x}>
          <circle cx={x} cy={ys[i]} r={24} className="m-wp-dot" />
          <text x={x} y={ys[i] + 9} className="m-wp-num m-wp-num-lg">
            {i + 1}
          </text>
        </g>
      ))}
    </svg>
  );
}

/* ---------------- Kontakt: cel na szczycie ---------------- */

const goalRings = hill(300, 150, 18, 24, 7, 77, 0.66);

export function GoalArt() {
  return (
    <svg className="map goal-art" viewBox="0 0 460 300" aria-hidden="true" focusable="false">
      {goalRings.map((d, i) => (
        <path key={i} d={d} className={i % 3 === 2 ? "m-c m-c-index" : "m-c"} />
      ))}
      <path d="M12 286 C 90 270, 140 240, 190 220 S 270 180, 300 150" className="m-route" />
      <circle cx="12" cy="286" r="7" className="m-route-fill" />
      <path d="M300 150 V70" className="m-pole" />
      <path d="M300 70 L360 88 L300 106 Z" className="m-flag" />
    </svg>
  );
}
