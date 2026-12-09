/**
 * C3 „Plakat z danymi” – infografiki. Każdy kształt jest proporcjonalny do prawdziwej liczby
 * z case study (src/content/caseStudies): pola kwadratów, długości pasów, liczba kropek.
 */
import type { CSSProperties } from "react";

const n = (v: string) => Number(v.replace(/\s/g, "").replace(",", "."));

/**
 * Kwadraty o polu proporcjonalnym do liczby obserwujących. Mniejszy („przed”) leży
 * w rogu większego („po”). Wspólna skala `max` dla obu kanałów.
 */
export function AreaSquares({ from, to, max, tone }: { from: string; to: string; max: number; tone: "fb" | "ig" }) {
  const S = 300;
  const big = Math.sqrt(n(to) / max) * S;
  const small = Math.sqrt(n(from) / max) * S;
  return (
    <svg className={`sq sq-${tone}`} viewBox={`0 0 ${S} ${S}`} aria-hidden="true" focusable="false">
      <rect x="0" y={S - big} width={big} height={big} className="sq-to grow-sq" />
      <rect x="0" y={S - small} width={small} height={small} className="sq-from" />
    </svg>
  );
}

/** Pasy o długości proporcjonalnej do wartości (jedna skala dla pary). */
export function PairBars({
  rows,
  unit,
}: {
  rows: { name: string; value: string; tone: "fb" | "ig" }[];
  unit: string;
}) {
  const max = Math.max(...rows.map((r) => n(r.value)));
  return (
    <div className="pair">
      {rows.map((r) => (
        <div key={r.name} className={`pair-row pair-${r.tone}`}>
          <span className="pair-name">{r.name}</span>
          <span className="pair-track">
            <span className="pair-bar grow-x" style={{ "--w": `${(n(r.value) / max) * 100}%` } as CSSProperties} />
          </span>
          <span className="pair-val">
            {r.value}
            <span className="pair-unit"> {unit}</span>
          </span>
        </div>
      ))}
    </div>
  );
}

/**
 * Wykres jednostkowy: jedna kropka = jedna odwiedzina z reklam w lipcu
 * (Facebook 1826 + Instagram 509 = 2335).
 */
export function UnitDots({ fb, ig, focus }: { fb: number; ig: number; focus: "all" | "fb" | "ig" }) {
  const total = fb + ig;
  const cols = 60;
  const rows = Math.ceil(total / cols);
  const gap = 10;
  const r = 3.4;
  const dots = [];
  for (let i = 0; i < total; i++) {
    const c = i % cols;
    const row = Math.floor(i / cols);
    dots.push(<circle key={i} cx={c * gap + gap / 2} cy={row * gap + gap / 2} r={r} className={i < fb ? "u-fb" : "u-ig"} />);
  }
  return (
    <svg
      className={`units units-${focus}`}
      viewBox={`0 0 ${cols * gap} ${rows * gap}`}
      aria-hidden="true"
      focusable="false"
    >
      {dots}
    </svg>
  );
}

/** Pierścień: udział odbiorców z Polski (procent z case study). */
export function ShareRing({ pct, tone }: { pct: number; tone: "fb" | "ig" }) {
  const R = 70;
  const C = 2 * Math.PI * R;
  return (
    <svg className={`ring ring-${tone}`} viewBox="0 0 180 180" aria-hidden="true" focusable="false">
      <circle cx="90" cy="90" r={R} className="ring-bg" />
      <circle
        cx="90"
        cy="90"
        r={R}
        className="ring-fg"
        strokeDasharray={`${(pct / 100) * C} ${C}`}
        transform="rotate(-90 90 90)"
      />
    </svg>
  );
}

/** Kropki-liczniki do liczb o Eli: tyle kropek, ile wynosi minimum, plus jedna pusta („+”). */
export function CountDots({ count }: { count: number }) {
  const per = 10;
  const gap = 22;
  const rows = Math.ceil((count + 1) / per);
  return (
    <svg className="count" viewBox={`0 0 ${per * gap} ${rows * gap}`} aria-hidden="true" focusable="false">
      {Array.from({ length: count + 1 }, (_, i) => (
        <circle
          key={i}
          cx={(i % per) * gap + gap / 2}
          cy={Math.floor(i / per) * gap + gap / 2}
          r="8"
          className={i < count ? "cd-on" : "cd-plus"}
        />
      ))}
    </svg>
  );
}

/** Proces: oś z czterema etapami i powrotem do danych. */
export function ProcessLine() {
  return (
    <svg className="pline" viewBox="0 0 1000 150" aria-hidden="true" focusable="false">
      <path d="M22 110 H784" className="pl-axis" />
      <path d="M784 110 C 900 110 900 30 784 30 H 300" className="pl-back" />
      <path d="M312 18 L294 30 L312 42" className="pl-back" />
      {[22, 276, 530, 784].map((x, i) => (
        <circle key={x} cx={x} cy={110} r={i === 0 ? 20 : 15} className={i === 0 ? "pl-first" : "pl-node"} />
      ))}
    </svg>
  );
}
