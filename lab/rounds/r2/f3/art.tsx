/**
 * f3 – wycinanki. Jeden alfabet: papierowe paski.
 * Splątana wstęga = przypadkowe działania; nożyczki = decyzja; proste paski = plan.
 * Kolory przez klasy (.p-violet, .p-rose …), żeby ciemny motyw działał też w SVG.
 * Żadnych napisów w ilustracjach poza liczbami z case study.
 */
import type { CSSProperties } from "react";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/** Okładka: splątana wstęga działań wchodzi w nożyczki, pod spodem zostają trzy proste paski. */
export function CutPoster() {
  return (
    <svg className="cut" viewBox="0 0 600 700" aria-hidden="true" focusable="false">
      {/* słońce z papieru */}
      <circle className="p-lav paper" cx="452" cy="168" r="138" />

      {/* splątana wstęga */}
      <path
        className="p-rose-stroke tangle"
        d="M44 96C120 22 236 118 166 182S34 186 86 116 270 46 300 132 210 262 164 214 252 92 340 150 390 262 320 300 218 300 232 236 290 262 318 318 352 352 384 356"
        fill="none"
        strokeWidth="26"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* nożyczki */}
      <g className="scissors">
        <g className="blade blade--a">
          <path className="p-ink paper" d="M300 350 L548 312 L554 334 L300 366 Z" />
          <rect className="p-ink" x="262" y="346" width="40" height="12" rx="4" transform="rotate(-24 282 352)" />
          <circle className="p-rose-stroke" cx="232" cy="322" r="32" fill="none" strokeWidth="16" />
        </g>
        <g className="blade blade--b">
          <path className="p-cream paper" d="M300 350 L554 386 L548 408 L300 366 Z" />
          <rect className="p-ink" x="262" y="358" width="40" height="12" rx="4" transform="rotate(24 282 364)" />
          <circle className="p-rose-stroke" cx="232" cy="398" r="32" fill="none" strokeWidth="16" />
        </g>
        <circle className="p-rose" cx="300" cy="358" r="9" />
      </g>

      {/* ścinki */}
      <rect className="p-rose paper scrap" style={d(1500)} x="400" y="430" width="44" height="18" rx="3" transform="rotate(28 422 439)" />
      <rect className="p-lav paper scrap" style={d(1620)} x="470" y="456" width="30" height="14" rx="3" transform="rotate(-36 485 463)" />
      <rect className="p-rose paper scrap" style={d(1740)} x="520" y="430" width="22" height="12" rx="3" transform="rotate(64 531 436)" />

      {/* trzy proste paski: kierunek */}
      <rect className="p-cream paper strip" style={d(1200)} x="44" y="500" width="470" height="46" rx="3" />
      <rect className="p-rose paper strip" style={d(1350)} x="44" y="566" width="330" height="46" rx="3" />
      <rect className="p-lav paper strip" style={d(1500)} x="44" y="632" width="190" height="46" rx="3" />
    </svg>
  );
}

/** Case study: papierowe słupki w prawdziwych proporcjach (obserwujący). */
export function PaperBars({ items }: { items: { name: string; from: string; to: string }[] }) {
  const n = (v: string) => Number(v.replace(/\s/g, ""));
  const max = Math.max(...items.map((i) => n(i.to)));
  const H = 300;
  const colW = 64;
  const groupW = 220;
  return (
    <svg className="bars" viewBox={`0 0 ${items.length * groupW + 20} ${H + 90}`} role="img" aria-labelledby="bars-t">
      <title id="bars-t">
        {items.map((i) => `${i.name}: z ${i.from} do ${i.to} obserwujących`).join("; ")}
      </title>
      <line className="p-ink-stroke" x1="0" x2={items.length * groupW + 20} y1={H + 20} y2={H + 20} strokeWidth="3" />
      {items.map((it, gi) => {
        const x0 = 20 + gi * groupW;
        const hFrom = Math.max(6, (n(it.from) / max) * H);
        const hTo = (n(it.to) / max) * H;
        return (
          <g key={it.name}>
            <rect className="p-lav paper bar" x={x0} y={H + 20 - hFrom} width={colW} height={hFrom} rx="3" />
            <rect
              className="p-rose paper bar bar--to"
              style={d(200 + gi * 150)}
              x={x0 + colW + 14}
              y={H + 20 - hTo}
              width={colW}
              height={hTo}
              rx="3"
            />
            <text className="bars__num" x={x0 + colW / 2} y={H + 8 - hFrom} textAnchor="middle">
              {it.from}
            </text>
            <text className="bars__num bars__num--to" x={x0 + colW * 1.5 + 14} y={H + 8 - hTo} textAnchor="middle">
              {it.to}
            </text>
            <text className="bars__name" x={x0 + colW + 7} y={H + 58} textAnchor="middle">
              {it.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Winiety kroków procesu (kolejność 1–4). */
export function StepArt({ i }: { i: number }) {
  return (
    <svg className="step-art" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <rect className="p-cream paper" x="8" y="10" width="104" height="100" rx="4" transform={`rotate(${[-3, 2, -2, 3][i]} 60 60)`} />
      {i === 0 && (
        <g>
          <circle className="p-violet-stroke" cx="54" cy="52" r="22" fill="none" strokeWidth="10" />
          <rect className="p-rose" x="70" y="70" width="34" height="12" rx="3" transform="rotate(45 87 76)" />
        </g>
      )}
      {i === 1 && (
        <g>
          <rect className="p-rose paper" x="24" y="32" width="72" height="14" rx="2" />
          <rect className="p-violet paper" x="24" y="54" width="52" height="14" rx="2" />
          <rect className="p-lav paper" x="24" y="76" width="32" height="14" rx="2" />
        </g>
      )}
      {i === 2 && (
        <g>
          <path className="p-violet" d="M26 26h52l16 16v52H26z" />
          <path className="p-lav" d="M78 26v16h16z" />
          <rect className="p-cream" x="36" y="50" width="44" height="6" rx="2" />
          <rect className="p-cream" x="36" y="62" width="34" height="6" rx="2" />
          <rect className="p-rose" x="36" y="74" width="24" height="6" rx="2" />
        </g>
      )}
      {i === 3 && (
        <g>
          <path className="p-violet-stroke" d="M38 74a26 26 0 1 1 44 4" fill="none" strokeWidth="11" strokeLinecap="round" />
          <path className="p-rose" d="M70 70l22 2-8 20z" />
        </g>
      )}
    </svg>
  );
}
