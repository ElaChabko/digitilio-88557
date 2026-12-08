/**
 * Wejście kitu dla wariantów:  import { hero, services, openContact } from "@lab/kit";
 * (alias "@lab" -> lab/, ustawiony tylko w lab/tsconfig i vite.config)
 */
export * from "./content";

/** Otwiera w ramce labu zaślepkę formularza kontaktowego (formularz jest wyłączony). */
export const openContact = () => {
  window.dispatchEvent(new CustomEvent("lab:contact"));
};
