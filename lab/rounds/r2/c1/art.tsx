/**
 * C1 „Sito, fiolet” – wycinanki. Płaskie płaszczyzny jak z kolorowego papieru,
 * jedna ciepła nuta (cynober). Kolory przez klasy (.f-*), żeby ciemny motyw działał w SVG.
 */
import type { CSSProperties } from "react";

const rng = (seed: number) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};

type Tone = "lil" | "wht" | "ink" | "ver" | "ring";
type Dot = { x: number; y: number; r: number; tone: Tone };

const scatter: Dot[] = (() => {
  const rand = rng(11);
  const dots: Dot[] = [];
  const tones: Tone[] = ["lil", "ink", "wht", "ring", "lil", "ink", "ring", "wht", "lil", "ver"];
  let guard = 0;
  while (dots.length < 46 && guard < 6000) {
    guard++;
    const r = 5 + Math.pow(rand(), 2.2) * 21;
    const x = 26 + rand() * 548;
    const y = 24 + rand() * 270;
    if (dots.some((d) => Math.hypot(d.x - x, d.y - y) < d.r + r + 8)) continue;
    dots.push({ x, y, r, tone: tones[dots.length % tones.length] });
  }
  return dots;
})();

const cls = (t: Tone) => `f-${t}`;
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/** Hero: chaos działań nad sitem, pod sitem trzy decyzje. */
export function SieveArt() {
  const cols = [100, 300, 500];
  return (
    <svg className="sieve" viewBox="0 0 600 690" aria-hidden="true" focusable="false">
      <g>
        {scatter.map((d, i) => (
          <circle
            key={i}
            cx={d.x}
            cy={d.y}
            r={d.r}
            className={`${cls(d.tone)} pop`}
            style={delay((i % 13) * 40)}
          />
        ))}
      </g>

      {/* Sito: wycięta płyta z trzema otworami, pod nią przesunięty cień druku */}
      <path className="f-deep" d="M14 344h60a28 28 0 0 0 52 0h122a28 28 0 0 0 52 0h122a28 28 0 0 0 52 0h112v44H14z" />
      <path className="f-ink" d="M6 334h68a26 26 0 0 0 52 0h122a26 26 0 0 0 52 0h122a26 26 0 0 0 52 0h120v44H6z" />

      <g className="fall" style={delay(650)}>
        <circle cx={cols[0] + 8} cy={480} r={62} className="f-deep" />
        <circle cx={cols[0]} cy={472} r={62} className="f-ver" />
        <circle cx={cols[0] + 8} cy={610} r={46} className="f-deep" />
        <circle cx={cols[0]} cy={602} r={46} className="f-ver" />
      </g>
      <g className="fall" style={delay(850)}>
        <circle cx={cols[1]} cy={448} r={30} className="f-ring-thick" />
        <circle cx={cols[1]} cy={530} r={30} className="f-ring-thick" />
        <circle cx={cols[1]} cy={612} r={30} className="f-ring-thick" />
      </g>
      <g className="fall" style={delay(1050)}>
        {[
          [-24, 430, 9], [18, 452, 7], [-6, 492, 11], [26, 528, 6], [-20, 560, 8], [12, 604, 10], [-8, 640, 6],
        ].map(([dx, y, r], i) => (
          <circle key={i} cx={cols[2] + dx} cy={y} r={r} className="f-lil" />
        ))}
        <path d={`M${cols[2] - 52} 664 L${cols[2] + 52} 408`} className="f-strike" />
      </g>
    </svg>
  );
}

/* ---------------- Piktogramy problemów (wycinanki 96×96) ---------------- */

export function ProblemArt({ kind }: { kind: 0 | 1 | 2 | 3 }) {
  return (
    <svg className="picto" viewBox="0 0 96 96" aria-hidden="true" focusable="false">
      {kind === 0 && (
        <g>
          <rect x="6" y="14" width="38" height="14" className="f-vio" transform="rotate(-24 25 21)" />
          <rect x="52" y="10" width="36" height="14" className="f-ink" transform="rotate(30 70 17)" />
          <rect x="10" y="62" width="34" height="14" className="f-ink" transform="rotate(48 27 69)" />
          <rect x="52" y="64" width="38" height="14" className="f-lil" transform="rotate(-14 71 71)" />
          <circle cx="48" cy="46" r="8" className="f-ver" />
        </g>
      )}
      {kind === 1 && (
        <g>
          <path d="M12 58h72l-14 30H26z" className="f-ink" />
          {[
            [26, 46, 9, "f-vio"], [46, 44, 10, "f-lil"], [66, 46, 9, "f-vio"], [36, 28, 9, "f-ink"],
            [58, 26, 9, "f-ver"], [47, 10, 8, "f-lil"], [80, 26, 7, "f-vio"], [16, 28, 7, "f-lil"],
          ].map(([x, y, r, c], i) => (
            <circle key={i} cx={x as number} cy={y as number} r={r as number} className={c as string} />
          ))}
        </g>
      )}
      {kind === 2 && (
        <g>
          <rect x="8" y="58" width="14" height="30" className="f-lil" />
          <rect x="28" y="40" width="14" height="48" className="f-vio" />
          <rect x="48" y="24" width="14" height="64" className="f-ink" />
          <circle cx="78" cy="22" r="13" className="f-ring" />
          <rect x="74" y="40" width="8" height="8" className="f-ver" />
        </g>
      )}
      {kind === 3 && (
        <g>
          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const a = (i / 7) * Math.PI * 2 - Math.PI / 2;
            return (
              <circle
                key={i}
                cx={48 + Math.cos(a) * 34}
                cy={48 + Math.sin(a) * 34}
                r={i === 0 ? 10 : 7}
                className={i === 0 ? "f-ver" : "f-lil"}
              />
            );
          })}
          <circle cx="48" cy="48" r="16" className="f-vio" />
        </g>
      )}
    </svg>
  );
}

/* ---------------- Proces: ta sama garść kropek w czterech stanach ---------------- */

export function StepArt({ step }: { step: 0 | 1 | 2 | 3 }) {
  return (
    <svg className="step-art" viewBox="0 0 220 130" aria-hidden="true" focusable="false">
      {step === 0 && (
        <g>
          <circle cx="120" cy="64" r="50" className="f-paper2" />
          {[
            [26, 30, 7], [52, 90, 5], [76, 22, 6], [104, 64, 10], [128, 30, 5], [140, 98, 7],
            [160, 56, 6], [190, 26, 5], [196, 96, 8], [38, 64, 6], [92, 108, 5], [124, 70, 4],
          ].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} className={i === 3 || i === 6 ? "f-ver" : "f-vio"} />
          ))}
        </g>
      )}
      {step === 1 && (
        <g>
          <circle cx="50" cy="66" r="40" className="f-ver" />
          <circle cx="128" cy="66" r="22" className="f-ring" />
          <circle cx="180" cy="54" r="7" className="f-lil" />
          <circle cx="198" cy="80" r="6" className="f-lil" />
          <path d="M166 100 L214 34" className="f-strike-ink" />
        </g>
      )}
      {step === 2 && (
        <g>
          <rect x="10" y="60" width="200" height="10" className="f-ink" />
          {[24, 70, 116, 162, 200].map((x, i) => (
            <rect
              key={x}
              x={x - (i === 0 ? 16 : 11)}
              y={65 - (i === 0 ? 16 : 11)}
              width={i === 0 ? 32 : 22}
              height={i === 0 ? 32 : 22}
              className={i === 0 ? "f-ver" : "f-vio"}
            />
          ))}
        </g>
      )}
      {step === 3 && (
        <g>
          <path d="M24 100 H160 a36 36 0 0 0 0 -72 H72" className="f-loop" />
          <path d="M84 14 L66 28 L84 42 Z" className="f-ink" />
          <circle cx="24" cy="100" r="14" className="f-ver" />
          <circle cx="78" cy="100" r="9" className="f-vio" />
          <circle cx="126" cy="100" r="9" className="f-vio" />
        </g>
      )}
    </svg>
  );
}

/**
 * Case study: pola kół są proporcjonalne do liczby obserwujących
 * (prawdziwe dane z kitu), jedna skala dla obu kanałów.
 */
export function GrowthArt({ from, to, max }: { from: number; to: number; max: number }) {
  const R = 100;
  const W = 380;
  const k = R / Math.sqrt(max);
  const r1 = Math.max(5, Math.sqrt(from) * k);
  const r2 = Math.sqrt(to) * k;
  const base = 2 * R + 12;
  const c1 = 4 + r1;
  const c2 = W - r2 - 12;
  return (
    <svg className="growth" viewBox={`0 0 ${W} ${base + 4}`} aria-hidden="true" focusable="false">
      <rect x="0" y={base} width={W} height="4" className="f-lil" />
      <circle cx={c1} cy={base - r1} r={r1} className="f-ring-lil" />
      <circle cx={c2 + 10} cy={base - r2 + 2} r={r2} className="f-vio" />
      <circle cx={c2} cy={base - r2} r={r2} className="f-ver grow" />
    </svg>
  );
}

/** Zamknięcie: rozsypane drobiny zbierają się w jedno koło – następny krok. */
export function NextStepArt() {
  const trail = [
    [24, 238, 6], [58, 206, 7], [92, 222, 8], [124, 182, 10], [160, 192, 12], [196, 150, 14],
  ];
  return (
    <svg className="next-art" viewBox="0 0 440 340" aria-hidden="true" focusable="false">
      {trail.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} className="f-ink" style={{ opacity: 0.4 + i * 0.1 }} />
      ))}
      <circle cx="334" cy="128" r="100" className="f-ink" />
      <circle cx="318" cy="112" r="100" className="f-deep2" />
    </svg>
  );
}

/** Duży cudzysłów z wycinanki (dwa koła z ogonkami). */
export function QuoteMark() {
  return (
    <svg className="qmark" viewBox="0 0 80 56" aria-hidden="true" focusable="false">
      <circle cx="18" cy="38" r="16" className="f-ver" />
      <path d="M4 36 C6 16 16 6 30 2 L32 8 C22 12 16 20 16 30 Z" className="f-ver" />
      <circle cx="60" cy="38" r="16" className="f-ver" />
      <path d="M46 36 C48 16 58 6 72 2 L74 8 C64 12 58 20 58 30 Z" className="f-ver" />
    </svg>
  );
}
