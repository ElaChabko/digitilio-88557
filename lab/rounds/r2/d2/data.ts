/**
 * Dane case study i drobne hooki wariantu (kopia w każdym folderze projektanta D,
 * żeby każdy wariant był samowystarczalny). Wszystkie liczby pochodzą z
 * src/content/caseStudies/meta-ads-lokalny-biznes.ts przez @lab/kit (caseStudy).
 * Wartości liczbowe do wykresów są parsowane z tekstu case study, nie wpisywane ręcznie,
 * poza miejscami opisanymi niżej, gdzie liczba stoi w zdaniu (wtedy cytujemy zdanie obok).
 */
import { useEffect, useState } from "react";
import { caseStudy } from "@lab/kit";
import type { CaseStudySection } from "@/content/caseStudies/types";

type Of<T extends CaseStudySection["type"]> = Extract<CaseStudySection, { type: T }>;
export const pick = <T extends CaseStudySection["type"]>(type: T, nth = 0) =>
  caseStudy.sections.filter((s): s is Of<T> => s.type === type)[nth];

export const cs = {
  start: pick("text", 0),
  d1: pick("decision", 0),
  d2: pick("decision", 1),
  d3: pick("comparison", 0),
  growth: pick("growth", 0),
  spotlight: pick("spotlight", 0),
  quality: pick("text", 1),
  channels: pick("channels", 0),
  summary: pick("summary", 0),
  note: pick("note", 0),
  finale: pick("final", 0),
};

/** „Decyzja 1: najpierw …” -> „najpierw …” */
export const afterColon = (t: string) => (t.includes(": ") ? t.slice(t.indexOf(": ") + 2) : t);
export const sentence = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

/** „1826”, „57 383”, „0,14 zł” -> liczba. */
export const num = (v: string) => Number(v.replace(/[^\d,.-]/g, "").replace(",", "."));

/** Liczby, które w case study stoją w zdaniach (cytowane obok wykresu). */
export const facts = {
  /** Czerwiec: „1793 odwiedziny profili: 764 na Facebooku i 1029 na Instagramie. Koszt … 0,22 zł i 0,32 zł” (cs.d3.intro[2]). */
  june: { Facebook: { visits: 764, cost: 0.22 }, Instagram: { visits: 1029, cost: 0.32 }, sentence: cs.d3.intro[2] },
  /** Lipiec: pozycje porównania (cs.d3.items). */
  july: Object.fromEntries(
    cs.d3.items.map((i) => [i.name, { visits: num(i.primaryValue), cost: num(i.secondaryValue ?? "0") }]),
  ) as Record<"Facebook" | "Instagram", { visits: number; cost: number }>,
  /** Lipiec, struktura odbiorców: FB 97,9% z Polski, Zgorzelec 11,6% (cs.growth.paragraphs[0]);
   *  IG 44,3% z Polski, Zgorzelec 2,5% (cs.spotlight.paragraphs[3]). */
  locality: {
    Facebook: { poland: 97.9, town: 11.6, sentence: cs.growth.paragraphs[0] },
    Instagram: { poland: 44.3, town: 2.5, sentence: cs.spotlight.paragraphs[3] },
  },
  /** Obserwujący (cs.growth.items). */
  followers: Object.fromEntries(
    cs.growth.items.map((i) => [i.name, { from: num(i.from), to: num(i.to), period: i.period }]),
  ) as Record<"Facebook" | "Instagram", { from: number; to: number; period: string }>,
};

export type Channel = "Facebook" | "Instagram";
export const channelNames: Channel[] = ["Facebook", "Instagram"];

/** Format liczby po polsku: 1830 -> „1830”, 57383 -> „57 383”, 0.14 -> „0,14”. */
export const pl = (n: number, digits = 0) =>
  n.toLocaleString("pl-PL", { minimumFractionDigits: digits, maximumFractionDigits: digits }).replace(/ /g, " ");

export function usePrefersDark() {
  const [dark, setDark] = useState(() => window.matchMedia("(prefers-color-scheme: dark)").matches);
  useEffect(() => {
    const m = window.matchMedia("(prefers-color-scheme: dark)");
    const on = () => setDark(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return dark;
}

/**
 * Pływający przycisk rozmowy: widoczny po minięciu progu (np. hero),
 * chowa się, gdy w widoku jest którykolwiek z elementów `hideOn` (kontakt, stopka).
 */
export function useFloatingCta(showAfterId: string | null, hideOnIds: string[]) {
  const [past, setPast] = useState(showAfterId === null);
  const [blocked, setBlocked] = useState(false);
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    if (showAfterId) {
      const el = document.getElementById(showAfterId);
      if (el) {
        const o = new IntersectionObserver(([e]) => setPast(!e.isIntersecting && e.boundingClientRect.top < 0), {
          threshold: 0,
        });
        o.observe(el);
        observers.push(o);
      }
    }
    const visible = new Set<Element>();
    const o2 = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setBlocked(visible.size > 0);
    });
    hideOnIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) o2.observe(el);
    });
    observers.push(o2);
    return () => observers.forEach((o) => o.disconnect());
  }, [showAfterId, hideOnIds.join("|")]); // eslint-disable-line react-hooks/exhaustive-deps
  return past && !blocked;
}
