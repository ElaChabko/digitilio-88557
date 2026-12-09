import { useEffect, useState, type RefObject } from "react";
import { openContact } from "@lab/kit";

/** Elementy z [data-reveal] dostają data-in="1", gdy wejdą w widok (raz). */
export function useReveal(root: RefObject<HTMLElement>) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const items = el.querySelectorAll<HTMLElement>("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).dataset.in = "1";
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, [root]);
}

/**
 * Pływający przycisk rozmowy: pojawia się, gdy przycisk z pierwszego ekranu [data-cta-start]
 * zniknie z widoku, i chowa się, gdy widać sekcję kontaktu albo stopkę [data-cta-end].
 */
export function StickyCta({ label, className = "" }: { label: string; className?: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const start = document.querySelector("[data-cta-start]");
    const ends = Array.from(document.querySelectorAll("[data-cta-end]"));
    let startVisible = true;
    const endVisible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === start) startVisible = e.isIntersecting;
        else if (e.isIntersecting) endVisible.add(e.target);
        else endVisible.delete(e.target);
      }
      setShow(!startVisible && endVisible.size === 0);
    });
    if (start) io.observe(start);
    ends.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  return (
    <div className={`sticky-cta ${className}`} data-show={show ? "true" : "false"}>
      <button type="button" onClick={openContact} tabIndex={show ? 0 : -1}>
        {label}
      </button>
    </div>
  );
}
