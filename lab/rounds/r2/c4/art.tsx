/**
 * C4 „Mapa decyzji, jasny fiolet” – kartografia. Mapa poziomicowa jest pierwszym ekranem,
 * trasa od plątaniny działań do szczytu rysuje się przy przewijaniu (postęp tylko rośnie).
 */
import { useEffect, useRef, type CSSProperties } from "react";

const rng = (seed: number) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};

/** Zamknięta, wygładzona krzywa (Catmull-Rom -> Bézier) wokół punktu. */
function blob(cx: number, cy: number, r: number, phase: number, sx = 1, sy = 1) {
  const N = 48;
  const pts: [number, number][] = [];
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    const k = 1 + 0.16 * Math.sin(3 * a + phase) + 0.08 * Math.sin(5 * a + phase * 1.7) + 0.05 * Math.sin(8 * a - phase);
    pts.push([cx + Math.cos(a) * r * k * sx, cy + Math.sin(a) * r * k * sy]);
  }
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < N; i++) {
    const p0 = pts[(i - 1 + N) % N];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % N];
    const p3 = pts[(i + 2) % N];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d + "Z";
}

/** Plątanina: przypadkowe działania jako splątana linia. */
function tangle(cx: number, cy: number, size: number, seed: number) {
  const rand = rng(seed);
  let d = `M${cx} ${cy}`;
  for (let i = 0; i < 14; i++) {
    const x = cx + (rand() - 0.5) * size * 2;
    const y = cy + (rand() - 0.5) * size;
    const c1x = cx + (rand() - 0.5) * size * 2.4;
    const c1y = cy + (rand() - 0.5) * size * 1.4;
    d += ` Q${c1x.toFixed(1)} ${c1y.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
}

type Layout = {
  w: number;
  h: number;
  summit: [number, number];
  tangle: [number, number];
  route: string;
  sx: number;
  sy: number;
  labelTangle: [number, number];
  labelSummit: [number, number];
};

const DESKTOP: Layout = {
  w: 1600,
  h: 1000,
  summit: [1190, 430],
  tangle: [930, 880],
  route:
    "M930 880 C1010 860 1090 850 1150 800 C1230 740 1080 720 1030 660 C980 600 1110 600 1200 590 C1300 580 1310 520 1250 500 C1210 486 1190 470 1190 440",
  sx: 1.25,
  sy: 0.85,
  labelTangle: [930, 958],
  labelSummit: [1214, 404],
};

const MOBILE: Layout = {
  w: 800,
  h: 1400,
  summit: [520, 1010],
  tangle: [250, 1290],
  route:
    "M250 1290 C280 1300 380 1290 430 1250 C500 1190 360 1170 340 1120 C320 1070 460 1080 520 1070 C580 1060 560 1030 520 1020",
  sx: 0.95,
  sy: 0.8,
  labelTangle: [250, 1362],
  labelSummit: [544, 984],
};

function MapSvg({ layout, labels, className }: { layout: Layout; labels: [string, string]; className: string }) {
  const { w, h, summit, sx, sy } = layout;
  const maskId = `c4-route-${className}`;
  const levels = Array.from({ length: 16 }, (_, i) => 40 + i * 70);
  return (
    <svg className={`map ${className}`} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse">
          <path d={layout.route} className="route-mask" pathLength={1} />
        </mask>
      </defs>
      {/* Pasy wysokości: od zewnątrz (jasne) do szczytu (ciemny fiolet) */}
      {[...levels].reverse().map((r, i) => {
        const level = levels.length - 1 - i;
        const filled = level < 6;
        return (
          <path
            key={r}
            d={blob(summit[0], summit[1], r, level * 0.35, sx, sy)}
            className={filled ? `band band-${level}` : "contour"}
          />
        );
      })}
      <path d={tangle(layout.tangle[0], layout.tangle[1], 46, 9)} className="tangle" />
      <path d={layout.route} className="route" mask={`url(#${maskId})`} />
      <g className="summit-mark">
        <path d={`M${summit[0]} ${summit[1] - 30} l14 24 h-28 z`} className="peak" />
        <circle cx={summit[0]} cy={summit[1] + 4} r="9" className="peak-dot" />
      </g>
      <text x={layout.labelTangle[0]} y={layout.labelTangle[1]} className="map-label" textAnchor="middle">
        {labels[0]}
      </text>
      <text x={layout.labelSummit[0]} y={layout.labelSummit[1]} className="map-label map-label--summit">
        {labels[1]}
      </text>
    </svg>
  );
}

/** Mapa na pierwszy ekran; trasa rośnie z przewijaniem i nigdy się nie cofa. */
export function HeroMap({ labels }: { labels: [string, string] }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      el.style.setProperty("--p", "1");
      return;
    }
    let max = 0;
    let raf = 0;
    const update = () => {
      raf = 0;
      const h = el.offsetHeight || window.innerHeight;
      const p = Math.min(1, 0.3 + window.scrollY / (h * 0.75));
      if (p > max) {
        max = p;
        el.style.setProperty("--p", max.toFixed(3));
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const t = window.setTimeout(update, 350);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div className="hero-map" ref={ref} style={{ "--p": 0 } as CSSProperties}>
      <MapSvg layout={DESKTOP} labels={labels} className="map-wide" />
      <MapSvg layout={MOBILE} labels={labels} className="map-tall" />
    </div>
  );
}

/**
 * Profil wysokości: wysokość wzgórza proporcjonalna do liczby obserwujących
 * (start i koniec okresu), jedna skala dla obu kanałów.
 */
export function ElevationProfile({
  items,
}: {
  items: { name: string; from: number; to: number; fromLabel: string; toLabel: string }[];
}) {
  const W = 1000;
  const H = 420;
  const base = 370;
  const max = Math.max(...items.map((i) => i.to));
  const k = 270 / max;
  const seg = W / items.length;
  return (
    <svg className="profile" viewBox={`0 0 ${W} ${H}`} aria-hidden="true" focusable="false">
      {[0.25, 0.5, 0.75, 1].map((f) => (
        <path key={f} d={`M0 ${base - 270 * f} H${W}`} className="grid-line" />
      ))}
      {items.map((it, i) => {
        const x0 = i * seg + 84;
        const x1 = x0 + seg - 140;
        const y0 = base - it.from * k;
        const y1 = base - it.to * k;
        // Tylko dwa prawdziwe punkty (początek i koniec okresu) – łączy je prosty stok.
        const d = `M${x0} ${base} L${x0} ${y0} L${x1} ${y1} L${x1} ${base} Z`;
        return (
          <g key={it.name} className={`hill hill-${i}`}>
            <path d={d} className="hill-fill" />
            <path d={`M${x0} ${y0} L${x1} ${y1}`} className="hill-line draw" pathLength={1} />
            <path d={`M${x1} ${y1 - 30} l12 20 h-24 z`} className="peak" />
            <text x={x1} y={y1 - 42} textAnchor="middle" className="spot">
              {it.toLabel}
            </text>
            {/* Wartość początkowa po lewej stronie punktu startu, z dala od nazwy kanału pod osią. */}
            <text x={x0 - 12} y={y0 + 9} textAnchor="end" className="spot spot--low">
              {it.fromLabel}
            </text>
            <text x={x0} y={base + 32} className="hill-name">
              {it.name}
            </text>
          </g>
        );
      })}
      <path d={`M0 ${base} H${W}`} className="base-line" />
    </svg>
  );
}

/** Symbole legendy do problemów (32×32). */
export function LegendSymbol({ kind }: { kind: 0 | 1 | 2 | 3 }) {
  return (
    <svg className="sym" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      {kind === 0 && (
        <g className="sym-ink">
          <circle cx="10" cy="12" r="3.5" />
          <circle cx="36" cy="9" r="3.5" />
          <circle cx="22" cy="26" r="3.5" className="sym-rose" />
          <circle cx="8" cy="38" r="3.5" />
          <circle cx="38" cy="36" r="3.5" />
        </g>
      )}
      {kind === 1 && (
        <g className="sym-line">
          <path d="M24 44 V26" />
          <path d="M24 26 L8 6 M24 26 L18 4 M24 26 L30 4 M24 26 L40 6" />
          <circle cx="24" cy="26" r="3.5" className="sym-rose-fill" />
        </g>
      )}
      {kind === 2 && (
        <g className="sym-line">
          <path d={blob(24, 24, 18, 0.4)} />
          <path d={blob(24, 24, 11, 1.2)} />
          <path d={blob(24, 24, 4.5, 2)} />
        </g>
      )}
      {kind === 3 && (
        <g className="sym-line">
          <path d="M4 24 H18" />
          <path d="M18 24 L42 8 M18 24 L44 18 M18 24 L44 30 M18 24 L42 40" />
          <circle cx="18" cy="24" r="3.5" className="sym-rose-fill" />
        </g>
      )}
    </svg>
  );
}

/** Kreska trasy jako symbol usługi (jak w legendzie map: różne rodzaje szlaków). */
export function TrailSymbol({ kind }: { kind: 0 | 1 | 2 | 3 }) {
  const cls = ["trail-solid", "trail-dash", "trail-dot", "trail-double"][kind];
  return (
    <svg className="trail-sym" viewBox="0 0 120 24" aria-hidden="true" focusable="false">
      {kind === 3 ? (
        <g className={cls}>
          <path d="M4 8 H116" />
          <path d="M4 16 H116" />
        </g>
      ) : (
        <path d="M4 12 H116" className={cls} />
      )}
    </svg>
  );
}

/** Proces jako podejście: cztery punkty na wznoszącej się linii. */
export function ClimbArt() {
  const pts: [number, number][] = [
    [20, 210],
    [275, 168],
    [530, 112],
    [785, 52],
  ];
  return (
    <svg className="climb" viewBox="0 0 1000 250" aria-hidden="true" focusable="false">
      <path d="M0 240 C160 232 220 200 275 178 S460 130 530 120 S720 70 1000 30 L1000 250 L0 250 Z" className="climb-fill" />
      <path d="M20 210 C140 206 200 190 275 168 S460 124 530 112 S700 70 785 52" className="climb-route draw" pathLength={1} />
      {pts.map(([x, y], i) => (
        <g key={x}>
          <circle cx={x} cy={y} r={i === 0 ? 16 : 12} className={i === 3 ? "climb-top" : "climb-pt"} />
        </g>
      ))}
    </svg>
  );
}
