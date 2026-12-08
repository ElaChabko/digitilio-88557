/**
 * C1 „Sito” – ilustracje. Jeden alfabet: kropki ze znaku Digitilio.
 * Dużo małych kropek = przypadkowe działania. Kilka dużych = decyzje.
 * Kolory idą przez klasy (.k-ink, .k-sun …), żeby ciemny motyw działał też w SVG.
 */
import type { CSSProperties } from "react";

/* Deterministyczny los – ten sam układ przy każdym renderze. */
const rng = (seed: number) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};

type Dot = { x: number; y: number; r: number; tone: "ink" | "sun" | "vio" | "ring" };

const scatter = (() => {
  const rand = rng(7);
  const dots: Dot[] = [];
  const tones: Dot["tone"][] = ["ink", "ink", "vio", "ring", "sun", "ink", "ring", "vio"];
  let guard = 0;
  while (dots.length < 44 && guard < 4000) {
    guard++;
    const r = 4 + Math.pow(rand(), 2.2) * 15;
    const x = 24 + rand() * 512;
    const y = 22 + rand() * 262;
    if (dots.some((d) => Math.hypot(d.x - x, d.y - y) < d.r + r + 7)) continue;
    dots.push({ x, y, r, tone: tones[dots.length % tones.length] });
  }
  return dots;
})();

const dotClass = (tone: Dot["tone"]) =>
  tone === "ring" ? "k-ring" : tone === "sun" ? "k-sun" : tone === "vio" ? "k-vio" : "k-ink";

/** Hero: chaos nad sitem, porządek pod nim – w trzech kolumnach. */
export function SieveArt() {
  const cols = [93, 280, 467];
  return (
    <svg className="sieve" viewBox="0 0 560 640" aria-hidden="true" focusable="false">
      <g className="sieve-top">
        {scatter.map((d, i) => (
          <circle
            key={i}
            cx={d.x}
            cy={d.y}
            r={d.r}
            className={`${dotClass(d.tone)} pop`}
            style={{ "--d": `${(i % 11) * 45}ms` } as CSSProperties}
          />
        ))}
      </g>

      {/* Sito: belka z trzema prześwitami. Żółta kopia lekko przesunięta – jak druk z przesunięciem matryc. */}
      <g>
        <path className="k-sun" d="M26 326h44v22H26zM142 326h102v22H142zM316 326h104v22H316zM492 326h46v22h-46z" transform="translate(7 7)" />
        <path className="k-ink" d="M20 320h44v22H20zM136 320h102v22H136zM310 320h104v22H310zM486 320h54v22h-54z" />
      </g>

      {/* Teraz: dwie duże decyzje */}
      <g className="fall" style={{ "--d": "700ms" } as CSSProperties}>
        <circle cx={cols[0] + 6} cy={446} r={50} className="k-ink" />
        <circle cx={cols[0]} cy={440} r={50} className="k-sun" />
        <circle cx={cols[0] + 6} cy={566} r={42} className="k-ink" />
        <circle cx={cols[0]} cy={560} r={42} className="k-sun" />
      </g>

      {/* Może poczekać: trzy średnie, odłożone */}
      <g className="fall" style={{ "--d": "900ms" } as CSSProperties}>
        <circle cx={cols[1]} cy={420} r={26} className="k-ring-thick" />
        <circle cx={cols[1]} cy={496} r={26} className="k-ring-thick" />
        <circle cx={cols[1]} cy={572} r={26} className="k-ring-thick" />
      </g>

      {/* Świadomie zrezygnować: małe, przekreślone, wysypują się poza kadr */}
      <g className="fall" style={{ "--d": "1100ms" } as CSSProperties}>
        <circle cx={cols[2] - 20} cy={410} r={9} className="k-mute" />
        <circle cx={cols[2] + 16} cy={432} r={7} className="k-mute" />
        <circle cx={cols[2] - 6} cy={468} r={10} className="k-mute" />
        <circle cx={cols[2] + 24} cy={500} r={6} className="k-mute" />
        <circle cx={cols[2] - 18} cy={528} r={8} className="k-mute" />
        <circle cx={cols[2] + 10} cy={566} r={9} className="k-mute" />
        <path d={`M${cols[2] - 44} 600 L${cols[2] + 44} 384`} className="k-strike" />
      </g>
    </svg>
  );
}

/* ---------------- Piktogramy problemów (72×72) ---------------- */

export function ProblemIcon({ kind }: { kind: 0 | 1 | 2 | 3 }) {
  return (
    <svg className="picto" viewBox="0 0 72 72" aria-hidden="true" focusable="false">
      {kind === 0 && (
        <g>
          <rect x="8" y="14" width="24" height="7" rx="3.5" className="k-ink" transform="rotate(-28 20 17)" />
          <rect x="40" y="10" width="24" height="7" rx="3.5" className="k-sun" transform="rotate(34 52 13)" />
          <rect x="10" y="48" width="24" height="7" rx="3.5" className="k-ink" transform="rotate(52 22 51)" />
          <rect x="40" y="50" width="24" height="7" rx="3.5" className="k-ink" transform="rotate(-12 52 53)" />
          <circle cx="36" cy="35" r="4" className="k-vio" />
        </g>
      )}
      {kind === 1 && (
        <g>
          <path d="M20 46 Q36 66 52 46" className="k-line" />
          <circle cx="28" cy="40" r="5" className="k-ink" />
          <circle cx="40" cy="40" r="5" className="k-sun" />
          <circle cx="34" cy="30" r="5" className="k-ink" />
          <circle cx="46" cy="28" r="5" className="k-vio" />
          <circle cx="22" cy="28" r="5" className="k-ring" />
          <circle cx="40" cy="18" r="5" className="k-ink" />
          <circle cx="28" cy="16" r="5" className="k-sun" />
          <circle cx="56" cy="40" r="5" className="k-ink" />
          <circle cx="62" cy="56" r="5" className="k-ring" />
          <circle cx="12" cy="44" r="5" className="k-vio" />
        </g>
      )}
      {kind === 2 && (
        <g>
          <rect x="8" y="18" width="34" height="6" rx="3" className="k-ink" />
          <rect x="8" y="33" width="26" height="6" rx="3" className="k-ink" />
          <rect x="8" y="48" width="38" height="6" rx="3" className="k-ink" />
          <circle cx="56" cy="36" r="11" className="k-dash" />
        </g>
      )}
      {kind === 3 && (
        <g>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
            const x = 36 + Math.cos(a) * 25;
            const y = 36 + Math.sin(a) * 25;
            return (
              <g key={i}>
                <line x1="36" y1="36" x2={x} y2={y} className="k-thin" />
                <circle cx={x} cy={y} r="5" className={i === 0 ? "k-sun" : "k-ring"} />
              </g>
            );
          })}
          <circle cx="36" cy="36" r="8" className="k-ink" />
        </g>
      )}
    </svg>
  );
}

/* ---------------- Piktogramy usług (na ciemnej płaszczyźnie) ---------------- */

export function ServiceIcon({ kind }: { kind: 0 | 1 | 2 | 3 }) {
  return (
    <svg className="picto picto--plane" viewBox="0 0 88 88" aria-hidden="true" focusable="false">
      {kind === 0 && (
        <g>
          <circle cx="14" cy="20" r="4" className="p-dot" />
          <circle cx="30" cy="12" r="3" className="p-dot" />
          <circle cx="70" cy="18" r="4" className="p-dot" />
          <circle cx="12" cy="62" r="3" className="p-dot" />
          <circle cx="38" cy="38" r="6" className="p-sun" />
          <circle cx="46" cy="46" r="4" className="p-sun" />
          <circle cx="42" cy="42" r="20" className="p-ring" />
          <path d="M57 57 L76 76" className="p-bar" />
        </g>
      )}
      {kind === 1 && (
        <g>
          <circle cx="10" cy="20" r="4" className="p-dot" />
          <circle cx="22" cy="64" r="4" className="p-dot" />
          <circle cx="16" cy="42" r="4" className="p-dot" />
          <path d="M28 44 H74" className="p-thin" />
          <path d="M66 36 L76 44 L66 52" className="p-thin" />
          <circle cx="38" cy="44" r="5" className="p-sun" />
          <circle cx="52" cy="44" r="5" className="p-sun" />
        </g>
      )}
      {kind === 2 && (
        <g>
          <path d="M14 70 H34 V50 H54 V30 H74" className="p-thin" />
          <circle cx="24" cy="70" r="7" className="p-sun" />
          <circle cx="44" cy="50" r="7" className="p-sun" />
          <circle cx="64" cy="30" r="7" className="p-dot" />
        </g>
      )}
      {kind === 3 && (
        <g>
          <circle cx="44" cy="44" r="26" className="p-ring" />
          <circle cx="44" cy="44" r="9" className="p-sun" />
          <circle cx="70" cy="44" r="6" className="p-dot" />
          <circle cx="44" cy="18" r="4" className="p-dot" />
          <circle cx="25.6" cy="62.4" r="4" className="p-dot" />
        </g>
      )}
    </svg>
  );
}

/* ---------------- Proces: ta sama gromada kropek w czterech stanach ---------------- */

export function StepArt({ step }: { step: 0 | 1 | 2 | 3 }) {
  return (
    <svg className="step-art" viewBox="0 0 200 120" aria-hidden="true" focusable="false">
      {step === 0 && (
        <g>
          {[
            [22, 30, 6], [48, 84, 4], [70, 22, 5], [96, 60, 8], [118, 32, 4], [130, 88, 6],
            [150, 50, 5], [176, 26, 4], [178, 86, 7], [34, 62, 5], [84, 98, 4],
          ].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} className={i === 3 || i === 6 ? "k-sun" : "k-ink"} />
          ))}
          <circle cx="118" cy="58" r="40" className="k-ring-thick" />
        </g>
      )}
      {step === 1 && (
        <g>
          <circle cx="42" cy="62" r="30" className="k-sun" />
          <circle cx="110" cy="62" r="18" className="k-ring-thick" />
          <circle cx="158" cy="52" r="7" className="k-mute" />
          <circle cx="178" cy="72" r="6" className="k-mute" />
          <path d="M146 88 L190 38" className="k-strike" />
        </g>
      )}
      {step === 2 && (
        <g>
          <path d="M16 60 H184" className="k-line" />
          {[16, 58, 100, 142, 184].map((x, i) => (
            <g key={x}>
              <path d={`M${x} 46 V74`} className="k-thin" />
              <circle cx={x} cy={60} r={i === 0 ? 12 : 8} className={i === 0 ? "k-sun" : "k-ink"} />
            </g>
          ))}
        </g>
      )}
      {step === 3 && (
        <g>
          <path d="M20 84 H150 C190 84 190 24 150 24 H70" className="k-line" />
          <path d="M80 12 L66 24 L80 36" className="k-line" />
          <circle cx="20" cy="84" r="10" className="k-sun" />
          <circle cx="70" cy="84" r="7" className="k-ink" />
          <circle cx="120" cy="84" r="7" className="k-ink" />
        </g>
      )}
    </svg>
  );
}

/**
 * Case study: pola kół są proporcjonalne do liczby obserwujących (prawdziwe dane z kitu),
 * jedna skala dla obu kanałów.
 */
export function GrowthDots({ from, to, max }: { from: number; to: number; max: number }) {
  const R = 92;
  const W = 360;
  const k = R / Math.sqrt(max);
  const r1 = Math.max(4, Math.sqrt(from) * k);
  const r2 = Math.sqrt(to) * k;
  const base = 2 * R + 10;
  const c1 = 8 + r1;
  const c2 = W - r2 - 10;
  const a1 = c1 + r1 + 16;
  const a2 = c2 - r2 - 16;
  return (
    <svg className="growth" viewBox={`0 0 ${W} ${base + 8}`} aria-hidden="true" focusable="false">
      <path d={`M0 ${base} H${W}`} className="k-thin" />
      <circle cx={c1} cy={base - r1} r={r1} className="k-ring-thick" />
      {a2 - a1 > 24 && (
        <g>
          <path d={`M${a1} ${base - 28} H${a2}`} className="k-thin" />
          <path d={`M${a2 - 9} ${base - 36} L${a2} ${base - 28} L${a2 - 9} ${base - 20}`} className="k-thin" />
        </g>
      )}
      <circle cx={c2 + 6} cy={base - r2 + 6} r={r2} className="k-ink" />
      <circle cx={c2} cy={base - r2} r={r2} className="k-sun" />
    </svg>
  );
}

/** Zamknięcie: rozsypane drobiny zbierają się w jeden następny krok. */
export function NextStepArt() {
  const trail = [
    [30, 200, 5], [62, 170, 6], [96, 186, 7], [128, 150, 8], [160, 160, 10], [196, 124, 12],
  ];
  return (
    <svg className="next-art" viewBox="0 0 420 320" aria-hidden="true" focusable="false">
      {trail.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} className="n-ink" style={{ opacity: 0.35 + i * 0.1 }} />
      ))}
      <circle cx="318" cy="112" r="92" className="n-ink" />
      <circle cx="304" cy="98" r="92" className="n-hole" />
    </svg>
  );
}
