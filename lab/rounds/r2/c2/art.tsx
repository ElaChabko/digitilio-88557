/**
 * C2 „Plansze” – ilustracje do plansz. Każda animuje się, gdy plansza wejdzie w widok
 * (CSS na [data-in] sekcji). Bez danych poza kitem: kształty są tylko proporcjonalne do liczb z case study.
 */
import type { CSSProperties } from "react";

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

const rng = (seed: number) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};

/** Hero: rozsypane kropki zbierają się w jedno duże koło. */
export function GatherArt() {
  const rand = rng(5);
  const dots = Array.from({ length: 28 }, (_, i) => {
    const a = (i / 28) * Math.PI * 2;
    const tx = 300 + Math.cos(a) * 190;
    const ty = 300 + Math.sin(a) * 190;
    const sx = 40 + rand() * 520;
    const sy = 40 + rand() * 520;
    return { tx, ty, dx: sx - tx, dy: sy - ty, r: 7 + rand() * 9, i };
  });
  return (
    <svg className="art gather" viewBox="0 0 600 600" aria-hidden="true" focusable="false">
      <circle cx="300" cy="300" r="150" className="a-sun core" />
      {dots.map((d) => (
        <circle
          key={d.i}
          cx={d.tx}
          cy={d.ty}
          r={d.r}
          className={d.i % 5 === 0 ? "a-sun dot" : "a-lil dot"}
          style={v({ "--dx": `${d.dx}px`, "--dy": `${d.dy}px`, "--d": `${d.i * 30}ms` })}
        />
      ))}
    </svg>
  );
}

/** Wzrost: dwa pasy o długości proporcjonalnej do liczby obserwujących (jedna skala). */
export function GrowthBars({ from, to, max }: { from: number; to: number; max: number }) {
  return (
    <svg className="art bars" viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <rect x="0" y="0" width={(from / max) * 1000} height="44" className="a-ink-soft" />
      <rect x="0" y="64" width={(to / max) * 1000} height="56" className="a-ink grow-x" />
    </svg>
  );
}

/** Problem: cztery grupy kropek odpływają od siebie. */
export function DriftArt() {
  const groups = [
    { x: 120, y: 110, c: "a-lil" },
    { x: 380, y: 90, c: "a-sun" },
    { x: 150, y: 330, c: "a-vio" },
    { x: 420, y: 320, c: "a-lil" },
  ];
  return (
    <svg className="art drift" viewBox="0 0 560 440" aria-hidden="true" focusable="false">
      {groups.map((g, gi) => (
        <g key={gi} className="grp" style={v({ "--gx": `${(gi % 2 ? 1 : -1) * 40}px`, "--gy": `${(gi < 2 ? -1 : 1) * 30}px` })}>
          {[0, 1, 2, 3, 4].map((k) => (
            <circle
              key={k}
              cx={g.x + Math.cos(k * 1.3) * (22 + k * 14)}
              cy={g.y + Math.sin(k * 1.3) * (22 + k * 14)}
              r={k === 0 ? 36 : 16 - k * 2}
              className={g.c}
            />
          ))}
        </g>
      ))}
    </svg>
  );
}

/** Proces: linia z czterema węzłami rysuje się przy wejściu planszy. */
export function PathArt() {
  return (
    <svg className="art path" viewBox="0 0 1000 140" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
      <path d="M40 100 C200 100 220 40 360 40 S560 110 680 100 S860 30 960 40" className="a-line draw" pathLength={1} />
      {[
        [40, 100],
        [360, 40],
        [680, 100],
        [960, 40],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === 0 ? 26 : 18} className={i === 0 ? "a-sun node" : "a-lil node"} style={v({ "--d": `${300 + i * 260}ms` })} />
      ))}
    </svg>
  );
}

/** Kontakt: drobne kroki prowadzą do jednego koła. */
export function StepsArt() {
  return (
    <svg className="art steps" viewBox="0 0 480 300" aria-hidden="true" focusable="false">
      {[
        [30, 250, 8], [80, 220, 10], [134, 236, 12], [186, 196, 14], [238, 204, 16],
      ].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} className="a-ink dot2" style={v({ "--d": `${i * 120}ms` })} />
      ))}
      <circle cx="370" cy="120" r="96" className="a-vio big" />
    </svg>
  );
}
