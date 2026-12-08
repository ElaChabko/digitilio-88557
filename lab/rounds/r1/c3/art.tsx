/**
 * C3 „Równowaga” – ruchome rzeźby (mobile). Każda belka jest naprawdę zrównoważona:
 * masa krążka = r², punkt zawieszenia liczony z równowagi momentów (m₁·a = m₂·b).
 * Duży krążek po krótkiej stronie równoważy całą kaskadę drobnych – jedna decyzja zamiast wielu działań.
 */
import type { CSSProperties, ReactNode } from "react";

type Tone = "red" | "cobalt" | "sun" | "black" | "ring";
type Disc = { kind: "disc"; r: number; tone: Tone; label?: string };
type Beam = { kind: "beam"; len: number; drop: number; left: MNode; right: MNode; sway?: number };
type MNode = Disc | Beam;

const mass = (n: MNode): number => (n.kind === "disc" ? n.r * n.r : mass(n.left) + mass(n.right));

type Box = { x0: number; y0: number; x1: number; y1: number };

/** Rozmieszcza węzeł zawieszony w punkcie (x, y). Zwraca elementy SVG i obrys. */
function layout(n: MNode, x: number, y: number, key: string, depth = 0, still = false): { el: ReactNode; box: Box } {
  if (n.kind === "disc") {
    const cy = y + n.r;
    return {
      el: (
        <g key={key}>
          <circle cx={x} cy={cy} r={n.r} className={`d-${n.tone}`} />
          {n.label && (
            <text x={x} y={cy + n.r * 0.32} className={`d-label on-${n.tone}`} style={{ fontSize: n.r * 0.9 }}>
              {n.label}
            </text>
          )}
        </g>
      ),
      box: { x0: x - n.r, y0: y, x1: x + n.r, y1: y + 2 * n.r },
    };
  }
  const mL = mass(n.left);
  const mR = mass(n.right);
  const a = (n.len * mR) / (mL + mR); // ramię lewe
  const b = n.len - a; // ramię prawe
  const lx = x - a;
  const rx = x + b;
  const L = layout(n.left, lx, y + n.drop, `${key}l`, depth + 1, still);
  const R = layout(n.right, rx, y + n.drop, `${key}r`, depth + 1, still);
  const sag = Math.min(14, n.len * 0.04);
  const el = (
    <g
      key={key}
      className={still ? undefined : "sway"}
      style={
        {
          transformOrigin: `${x}px ${y}px`,
          "--t": `${7 + depth * 1.7}s`,
          "--a": `${(n.sway ?? 2.2) * (depth % 2 ? -1 : 1)}deg`,
        } as CSSProperties
      }
    >
      <path d={`M${lx} ${y} Q ${x} ${y - sag} ${rx} ${y}`} className="wire wire-beam" />
      <circle cx={x} cy={y} r={3.2} className="pivot" />
      <path d={`M${lx} ${y} V${y + n.drop}`} className="wire" />
      <path d={`M${rx} ${y} V${y + n.drop}`} className="wire" />
      {L.el}
      {R.el}
    </g>
  );
  return {
    el,
    box: {
      x0: Math.min(lx, L.box.x0, R.box.x0),
      y0: y - sag,
      x1: Math.max(rx, L.box.x1, R.box.x1),
      y1: Math.max(L.box.y1, R.box.y1),
    },
  };
}

function Mobile({
  tree,
  hang,
  className,
  pad = 16,
  still = false,
}: {
  tree: MNode;
  hang: number;
  className: string;
  pad?: number;
  still?: boolean;
}) {
  const { el, box } = layout(tree, 0, hang, "m", 0, still);
  const x0 = box.x0 - pad;
  const w = box.x1 - box.x0 + pad * 2;
  const h = box.y1 + pad;
  return (
    <svg className={className} viewBox={`${x0} 0 ${w} ${h}`} aria-hidden="true" focusable="false">
      <path d={`M0 0 V${hang}`} className="wire" />
      {el}
    </svg>
  );
}

/* ---------------- Hero ---------------- */

const heroTree: Beam = {
  kind: "beam",
  len: 380,
  drop: 150,
  sway: 1.4,
  left: { kind: "disc", r: 100, tone: "red" },
  right: {
    kind: "beam",
    len: 240,
    drop: 120,
    left: { kind: "disc", r: 44, tone: "cobalt" },
    right: {
      kind: "beam",
      len: 170,
      drop: 100,
      left: { kind: "disc", r: 32, tone: "black" },
      right: {
        kind: "beam",
        len: 120,
        drop: 80,
        left: { kind: "disc", r: 23, tone: "sun" },
        right: {
          kind: "beam",
          len: 76,
          drop: 60,
          left: { kind: "disc", r: 14, tone: "ring" },
          right: { kind: "disc", r: 11, tone: "cobalt" },
        },
      },
    },
  },
};

export function HeroMobile() {
  return <Mobile tree={heroTree} hang={90} className="mobile mobile-hero" pad={20} />;
}

/* ---------------- Proces: kaskada czterech kroków ---------------- */

/* Inna sylwetka niż w hero: zygzak w dół (1 → 2 → 3/4), nieruchomy – jedyny ruch zostaje w hero. */
const processTree: Beam = {
  kind: "beam",
  len: 300,
  drop: 96,
  left: { kind: "disc", r: 46, tone: "red", label: "1" },
  right: {
    kind: "beam",
    len: 260,
    drop: 104,
    left: {
      kind: "beam",
      len: 200,
      drop: 96,
      left: { kind: "disc", r: 34, tone: "black", label: "3" },
      right: { kind: "disc", r: 36, tone: "sun", label: "4" },
    },
    right: { kind: "disc", r: 42, tone: "cobalt", label: "2" },
  },
};

export function ProcessMobile() {
  return <Mobile tree={processTree} hang={50} className="mobile mobile-process" pad={14} still />;
}

/* ---------------- Problemy: cztery stany braku równowagi (120×96) ---------------- */

export function Imbalance({ kind }: { kind: 0 | 1 | 2 | 3 }) {
  return (
    <svg className="imb" viewBox="0 0 120 96" aria-hidden="true" focusable="false">
      {kind === 0 && (
        <g>
          {[
            [16, 30, 7, "cobalt"],
            [40, 58, 9, "red"],
            [62, 18, 6, "black"],
            [84, 46, 8, "sun"],
            [104, 70, 6, "red"],
          ].map(([x, y, r, t]) => (
            <g key={String(x)}>
              <path d={`M${x} 0 V${Number(y) - Number(r)}`} className="wire" />
              <circle cx={x} cy={y} r={r} className={`d-${t}`} />
            </g>
          ))}
        </g>
      )}
      {kind === 1 && (
        <g>
          <path d="M60 0 V18" className="wire" />
          <g transform="rotate(16 60 18)">
            <path d="M12 18 H108" className="wire wire-beam" />
            <circle cx="60" cy="18" r="2.5" className="pivot" />
            {[22, 32, 42, 52, 62, 72, 82, 92, 102].map((x, i) => (
              <g key={x}>
                <path d={`M${x} 18 V${30 + (i % 3) * 7}`} className="wire" />
                <circle cx={x} cy={36 + (i % 3) * 7} r="5" className={i % 2 ? "d-cobalt" : "d-red"} />
              </g>
            ))}
            <path d="M14 18 V30" className="wire" />
            <circle cx="14" cy="34" r="4" className="d-black" />
          </g>
        </g>
      )}
      {kind === 2 && (
        <g>
          <path d="M6 88 H114" className="wire" />
          <circle cx="26" cy="78" r="10" className="d-red" />
          <circle cx="47" cy="81" r="7" className="d-black" />
          <circle cx="64" cy="76" r="12" className="d-cobalt" />
          <circle cx="84" cy="81" r="7" className="d-sun" />
          <circle cx="99" cy="80" r="8" className="d-ring" />
          <path d="M60 0 V26" className="wire wire-dash" />
        </g>
      )}
      {kind === 3 && (
        <g>
          <path d="M50 0 V22" className="wire" />
          <g transform="rotate(-9 50 22)">
            <path d="M14 22 H86" className="wire wire-beam" />
            <circle cx="50" cy="22" r="2.5" className="pivot" />
            <path d="M14 22 V40" className="wire" />
            <circle cx="14" cy="52" r="12" className="d-red" />
            <path d="M86 22 V40" className="wire" />
            <circle cx="86" cy="52" r="12" className="d-black" />
          </g>
          <circle cx="106" cy="76" r="9" className="d-ghost" />
          <path d="M106 64 V48" className="wire wire-dash" />
        </g>
      )}
    </svg>
  );
}

/* ---------------- Czego nie robić: krążek zdjęty, równowaga zostaje ---------------- */

export function LetGo() {
  return (
    <svg className="letgo" viewBox="0 0 320 240" aria-hidden="true" focusable="false">
      <path d="M150 0 V40" className="wire" />
      <path d="M40 40 Q 150 32 260 40" className="wire wire-beam" />
      <circle cx="150" cy="40" r="3.2" className="pivot" />
      <path d="M40 40 V86" className="wire" />
      <circle cx="40" cy="120" r="34" className="d-red" />
      <path d="M260 40 V96" className="wire" />
      <circle cx="260" cy="118" r="22" className="d-cobalt" />
      {/* zdjęty krążek – świadomie odpuszczony */}
      <path d="M200 40 V70" className="wire wire-dash" />
      <circle cx="214" cy="200" r="16" className="d-ghost" />
    </svg>
  );
}

/* ---------------- Kontakt: jeden krążek, jedna decyzja ---------------- */

export function OneDisc() {
  return (
    <svg className="onedisc" viewBox="0 0 200 300" aria-hidden="true" focusable="false">
      <path d="M100 0 V150" className="wire" />
      <circle cx="100" cy="210" r="60" className="d-sun" />
    </svg>
  );
}
