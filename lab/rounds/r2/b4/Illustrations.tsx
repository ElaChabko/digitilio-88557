/**
 * b4 „Śliwkowy sad” – własne ilustracje w stylu wycinanki: płaskie kształty w kolorach
 * śliwki, morwy, moreli i szafranu, lekko nieregularne krawędzie. Bez tekstu w środku.
 * Jedyny zaaranżowany ruch strony: kreski się rysują, kształty osiadają przy pierwszym
 * pojawieniu się na ekranie (wyłączone przy prefers-reduced-motion).
 */
import type { ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export const draw: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  show: (i: number = 0) => ({
    pathLength: 1,
    opacity: 1,
    transition: { pathLength: { duration: 1.1, delay: 0.12 * i, ease }, opacity: { duration: 0.2, delay: 0.12 * i } },
  }),
};

export const settle: Variants = {
  hidden: { opacity: 0, y: 14, scale: 0.92 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.8, delay: 0.1 * i, ease },
  }),
};

const box = { transformBox: "fill-box" as const, transformOrigin: "50% 60%" };

type IllProps = { className?: string };

function Ill({ viewBox, className, children }: { viewBox: string; className?: string; children: ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <motion.svg
      viewBox={viewBox}
      className={`b4-ill ${className ?? ""}`}
      aria-hidden="true"
      focusable="false"
      initial={reduced ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.35 }}
    >
      {children}
    </motion.svg>
  );
}

/** Gałązka śliwy z owocami – znak motywu, w hero. */
export function PlumBranch({ className }: IllProps) {
  return (
    <Ill viewBox="0 0 260 210" className={className}>
      <motion.path className="s-ink" strokeWidth={6} d="M8 44 C 60 32, 110 56, 150 46 S 214 30, 238 22" variants={draw} custom={0} />
      <motion.path className="s-ink" strokeWidth={4} d="M118 50 C 122 70, 120 86, 112 102" variants={draw} custom={2} />
      <motion.path className="s-ink" strokeWidth={4} d="M172 40 C 180 58, 184 72, 182 88" variants={draw} custom={3} />
      <motion.path className="f-saffron" d="M60 40 C 68 16, 94 6, 114 9 C 106 30, 86 46, 60 40 Z" variants={settle} custom={2} style={box} />
      <motion.path className="f-peach" d="M150 46 C 160 68, 186 80, 206 73 C 198 52, 178 42, 150 46 Z" variants={settle} custom={3} style={box} />
      <motion.path className="f-saffron" d="M28 42 C 32 62, 52 74, 70 70 C 64 50, 50 40, 28 42 Z" variants={settle} custom={4} style={box} />
      <motion.path className="f-plum" d="M112 100 C 130 100, 140 116, 138 132 C 136 151, 122 160, 108 158 C 91 156, 83 142, 87 125 C 90 111, 99 100, 112 100 Z" variants={settle} custom={5} style={box} />
      <motion.path className="f-mulberry" d="M182 86 C 198 88, 206 102, 202 117 C 198 131, 186 138, 173 134 C 161 130, 157 116, 161 104 C 165 93, 173 86, 182 86 Z" variants={settle} custom={6} style={box} />
      <motion.path className="f-plum" d="M232 22 C 244 27, 248 41, 242 51 C 236 59, 224 59, 219 51 C 214 41, 220 26, 232 22 Z" variants={settle} custom={7} style={box} />
      <motion.path className="s-shine" strokeWidth={3.5} d="M97 120 C 99 113, 105 109, 110 110" variants={draw} custom={8} />
      <motion.path className="s-shine" strokeWidth={3} d="M168 102 C 170 96, 175 93, 179 94" variants={draw} custom={9} />
    </Ill>
  );
}

/** Lupa nad wykresem słupkowym – diagnoza. */
export function Magnifier({ className }: IllProps) {
  return (
    <Ill viewBox="0 0 220 200" className={className}>
      <motion.path className="s-ink" strokeWidth={4} d="M14 176 L 206 172" variants={draw} custom={0} />
      <motion.path className="f-peach" d="M30 174 L 31 120 L 58 117 L 57 174 Z" variants={settle} custom={1} style={box} />
      <motion.path className="f-mulberry" d="M70 174 L 71 92 L 98 95 L 97 174 Z" variants={settle} custom={2} style={box} />
      <motion.path className="f-saffron" d="M110 174 L 112 132 L 138 129 L 137 174 Z" variants={settle} custom={3} style={box} />
      <motion.path className="f-plum" d="M150 173 L 151 70 L 178 73 L 177 173 Z" variants={settle} custom={4} style={box} />
      <motion.circle className="f-glass" cx={126} cy={80} r={42} variants={settle} custom={5} style={box} />
      <motion.path className="s-ink" strokeWidth={7} d="M126 38 C 151 37, 169 57, 168 81 C 167 104, 148 122, 124 121 C 101 120, 84 101, 85 79 C 86 56, 104 39, 126 38 Z" variants={draw} custom={5} />
      <motion.path className="s-ink" strokeWidth={12} d="M157 112 L 194 148" variants={draw} custom={7} />
    </Ill>
  );
}

/** Sito: wiele kropek wpada, trzy wypadają – wybór priorytetów. */
export function Sieve({ className }: IllProps) {
  const above: [number, number, number, string][] = [
    [40, 30, 6, "f-peach"], [62, 52, 5, "f-saffron"], [84, 22, 7, "f-mulberry"], [104, 48, 5, "f-peach"],
    [126, 28, 6, "f-saffron"], [148, 54, 5, "f-mulberry"], [170, 26, 6, "f-peach"], [186, 56, 4, "f-saffron"],
    [52, 76, 4, "f-mulberry"], [94, 74, 5, "f-saffron"], [138, 76, 4, "f-peach"], [174, 78, 5, "f-mulberry"],
  ];
  return (
    <Ill viewBox="0 0 220 230" className={className}>
      {above.map(([cx, cy, r, c], i) => (
        <motion.circle key={i} className={c} cx={cx} cy={cy} r={r} variants={settle} custom={i * 0.4} style={box} />
      ))}
      <motion.path className="f-plum" d="M22 98 L 198 94 C 190 140, 150 164, 110 164 C 70 164, 32 144, 22 98 Z" variants={settle} custom={2} style={box} />
      <motion.path className="s-shine-soft" strokeWidth={2.5} d="M50 112 L 172 110 M60 128 L 162 126 M76 144 L 146 143 M80 102 C 82 130, 92 152, 96 160 M110 100 L 110 162 M140 100 C 138 130, 128 152, 124 160" variants={draw} custom={4} />
      <motion.path className="s-ink" strokeWidth={7} d="M12 98 L 206 92 L 218 84" variants={draw} custom={1} />
      <motion.circle className="f-saffron" cx={94} cy={190} r={8} variants={settle} custom={7} style={box} />
      <motion.circle className="f-saffron" cx={113} cy={208} r={8} variants={settle} custom={8} style={box} />
      <motion.circle className="f-saffron" cx={133} cy={192} r={8} variants={settle} custom={9} style={box} />
    </Ill>
  );
}

/** Kartka notesu: dwie pozycje odhaczone, jedna świadomie skreślona – plan. */
export function Notebook({ className }: IllProps) {
  return (
    <Ill viewBox="0 0 210 230" className={className}>
      <motion.path className="f-peach" d="M40 28 L 182 20 L 194 214 L 32 220 Z" variants={settle} custom={0} style={box} />
      <motion.path className="f-page" d="M30 18 L 174 10 L 184 204 L 22 210 Z" variants={settle} custom={1} style={box} />
      {[52, 82, 112, 142].map((x, i) => (
        <motion.circle key={x} className="f-ink" cx={x} cy={24} r={4.5} variants={settle} custom={2 + i * 0.3} style={box} />
      ))}
      <motion.path className="s-ink-soft" strokeWidth={6} d="M66 72 L 152 68" variants={draw} custom={2} />
      <motion.path className="s-plum" strokeWidth={6} d="M38 70 L 46 79 L 57 58" variants={draw} custom={3} />
      <motion.path className="s-ink-soft" strokeWidth={6} d="M66 114 L 160 110" variants={draw} custom={4} />
      <motion.path className="s-ink" strokeWidth={3} d="M45 104 C 52 104, 54 110, 53 115 C 51 121, 41 121, 39 115 C 37 109, 40 104, 45 104 Z" variants={draw} custom={4} />
      <motion.path className="s-mulberry" strokeWidth={6} d="M58 114 C 92 106, 132 120, 170 108" variants={draw} custom={6} />
      <motion.path className="s-ink-soft" strokeWidth={6} d="M66 156 L 142 153" variants={draw} custom={7} />
      <motion.path className="s-plum" strokeWidth={6} d="M38 154 L 46 163 L 57 142" variants={draw} custom={8} />
      <motion.circle className="f-saffron" cx={158} cy={186} r={13} variants={settle} custom={9} style={box} />
    </Ill>
  );
}

/** Strzałka, która wraca do danych – wdrożenie i wnioski. */
export function Loop({ className }: IllProps) {
  return (
    <Ill viewBox="0 0 210 210" className={className}>
      <motion.path className="f-peach" d="M78 150 L 79 118 L 96 116 L 95 150 Z" variants={settle} custom={1} style={box} />
      <motion.path className="f-saffron" d="M102 150 L 103 100 L 120 102 L 119 150 Z" variants={settle} custom={2} style={box} />
      <motion.path className="f-mulberry" d="M126 150 L 127 82 L 144 85 L 143 150 Z" variants={settle} custom={3} style={box} />
      <motion.path className="s-ink" strokeWidth={4} d="M66 152 L 156 150" variants={draw} custom={1} />
      <motion.path className="s-plum" strokeWidth={8} d="M160 58 C 136 28, 80 26, 56 62 C 32 100, 52 162, 104 172 C 146 180, 178 148, 180 110" variants={draw} custom={0} />
      <motion.path className="f-plum" d="M166 116 L 180 92 L 196 116 Z" variants={settle} custom={6} style={box} />
    </Ill>
  );
}

/** Dwie filiżanki – krótka rozmowa. */
export function Teacups({ className }: IllProps) {
  return (
    <Ill viewBox="0 0 270 190" className={className}>
      <motion.path className="s-ink" strokeWidth={4} d="M8 170 L 262 166" variants={draw} custom={0} />
      <motion.path className="f-peach" d="M28 166 C 40 153, 112 153, 124 166 Z" variants={settle} custom={1} style={box} />
      <motion.path className="f-plum" d="M42 102 L 110 101 C 108 138, 98 156, 76 156 C 55 156, 44 138, 42 102 Z" variants={settle} custom={2} style={box} />
      <motion.path className="s-plum" strokeWidth={7} d="M108 110 C 128 110, 128 136, 103 138" variants={draw} custom={3} />
      <motion.path className="f-saffron" d="M144 166 C 156 153, 228 153, 240 166 Z" variants={settle} custom={2} style={box} />
      <motion.path className="f-mulberry" d="M158 106 L 224 105 C 222 140, 212 156, 191 156 C 170 156, 160 140, 158 106 Z" variants={settle} custom={3} style={box} />
      <motion.path className="s-mulberry" strokeWidth={7} d="M160 114 C 140 114, 140 138, 164 140" variants={draw} custom={4} />
      <motion.path className="s-steam" strokeWidth={4} d="M66 88 C 56 74, 78 64, 66 46" variants={draw} custom={5} />
      <motion.path className="s-steam" strokeWidth={4} d="M88 88 C 78 74, 100 64, 88 46" variants={draw} custom={6} />
      <motion.path className="s-steam" strokeWidth={4} d="M190 92 C 180 78, 202 68, 190 50" variants={draw} custom={7} />
    </Ill>
  );
}

/** Mały owoc śliwki – znacznik listy. */
export function PlumMark({ className }: IllProps) {
  return (
    <svg viewBox="0 0 24 28" className={`b4-plummark ${className ?? ""}`} aria-hidden="true" focusable="false">
      <path className="s-ink" strokeWidth={2} d="M12 8 C 12 5, 13 3, 15 1.5" />
      <path className="f-saffron" d="M13 6 C 15 2, 20 1, 23 2 C 21 6, 17 7, 13 6 Z" />
      <path className="f-plum" d="M12 7 C 19 7, 22 13, 21 18 C 20 24, 16 27, 11 26.5 C 5 26, 2 21, 3 15.5 C 4 10, 7 7, 12 7 Z" />
    </svg>
  );
}
