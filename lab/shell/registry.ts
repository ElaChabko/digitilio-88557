/**
 * Rejestr rund: warianty (lab/rounds/<runda>/<id>/meta.json + index.tsx) i pytania
 * (lab/rounds/<runda>/questions.json). Nowy folder wariantu pojawia się sam.
 */
import type { ComponentType } from "react";

export type VariantMeta = {
  id: string;
  name: string;
  direction: string;
  designer: string;
  skills: string[];
  /** Ustawione tylko dla wariantu 0 (obecna strona). */
  baseline?: boolean;
};

export type Question = {
  id: string;
  text: string;
  /** Krótkie doprecyzowanie pod pytaniem (opcjonalne). */
  hint?: string;
  /** Temat do raportu, np. "kolor", "układ". */
  topic?: string;
};

export type Variant = VariantMeta & { round: string };

const metaFiles = import.meta.glob<VariantMeta>("../rounds/*/*/meta.json", {
  eager: true,
  import: "default",
});

const questionFiles = import.meta.glob<Question[]>("../rounds/*/questions.json", {
  eager: true,
  import: "default",
});

export const variantModules = import.meta.glob<{ default: ComponentType }>(
  "../rounds/*/*/index.tsx",
);

const roundOf = (file: string) => file.split("/rounds/")[1].split("/")[0];
const idOf = (file: string) => file.split("/rounds/")[1].split("/")[1];

const roundNumber = (round: string) => Number(round.replace(/^r/, ""));

export const variants: Variant[] = Object.entries(metaFiles)
  .filter(([file]) => variantModules[file.replace("meta.json", "index.tsx")])
  .map(([file, meta]) => ({ ...meta, id: idOf(file), round: roundOf(file) }));

export const rounds: string[] = [...new Set(variants.map((v) => v.round))].sort(
  (a, b) => roundNumber(a) - roundNumber(b),
);

export const variantsFor = (round: string) => variants.filter((v) => v.round === round);

export const questionsFor = (round: string): Question[] =>
  questionFiles[`../rounds/${round}/questions.json`] ?? [];

export const loadVariant = (round: string, id: string) =>
  variantModules[`../rounds/${round}/${id}/index.tsx`]?.();
