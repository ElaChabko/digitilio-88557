/**
 * Ramka jednego wariantu: /lab/frame.html?round=r1&id=a1
 *
 * Dokument ramki nie ładuje żadnych stylów strony – wariant przynosi wszystko sam.
 * Elementy labu (zaślepka formularza, komunikaty) siedzą w Shadow DOM, żeby nie
 * mieszały się ze stylami wariantu.
 */
import { Component, StrictMode, type ComponentType, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { loadVariant } from "./shell/registry";

const params = new URLSearchParams(location.search);
const round = params.get("round") ?? "r1";
const id = params.get("id") ?? "";
const embedded = window.parent !== window;

/* ---------------- Warstwa labu w Shadow DOM ---------------- */

const host = document.createElement("div");
host.setAttribute("data-lab-overlay", "");
document.documentElement.appendChild(host);
const shadow = host.attachShadow({ mode: "open" });
shadow.innerHTML = `
  <style>
    :host { all: initial; }
    .toast {
      position: fixed; left: 50%; bottom: 24px; transform: translate(-50%, 12px);
      z-index: 2147483647; max-width: min(92vw, 420px);
      font: 500 14px/1.45 system-ui, -apple-system, "Segoe UI", sans-serif;
      color: #fafafa; background: #1c1c1f; border-radius: 10px;
      padding: 10px 14px; box-shadow: 0 8px 24px rgb(0 0 0 / 0.25);
      opacity: 0; pointer-events: none; transition: opacity .2s, transform .2s;
    }
    .toast.on { opacity: 1; transform: translate(-50%, 0); }
    .backdrop {
      position: fixed; inset: 0; z-index: 2147483646; display: none;
      place-items: center; background: rgb(10 10 12 / 0.55); padding: 16px;
    }
    .backdrop.on { display: grid; }
    .dialog {
      width: min(100%, 420px); background: #fff; color: #18181b; border-radius: 14px;
      padding: 24px; font: 400 15px/1.55 system-ui, -apple-system, "Segoe UI", sans-serif;
      box-shadow: 0 24px 60px rgb(0 0 0 / 0.3);
    }
    .dialog h2 { margin: 0 0 8px; font-size: 18px; font-weight: 650; }
    .dialog p { margin: 0 0 18px; color: #52525b; }
    .dialog button {
      font: 600 14px/1 system-ui, sans-serif; border: 0; border-radius: 8px;
      padding: 11px 16px; background: #18181b; color: #fff; cursor: pointer;
    }
    .dialog button:focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
  </style>
  <div class="toast" role="status" aria-live="polite"></div>
  <div class="backdrop" role="dialog" aria-modal="true" aria-labelledby="lab-contact-title">
    <div class="dialog">
      <h2 id="lab-contact-title">Tu otworzy się formularz kontaktowy</h2>
      <p>W laboratorium formularz jest wyłączony. Na prawdziwej stronie ten przycisk otwiera formularz umówienia 15-minutowej rozmowy.</p>
      <button type="button">Zamknij</button>
    </div>
  </div>
`;

const toastEl = shadow.querySelector<HTMLDivElement>(".toast")!;
const backdrop = shadow.querySelector<HTMLDivElement>(".backdrop")!;
const closeBtn = shadow.querySelector<HTMLButtonElement>(".dialog button")!;
let toastTimer = 0;

const toast = (message: string) => {
  toastEl.textContent = message;
  toastEl.classList.add("on");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toastEl.classList.remove("on"), 2600);
};

const openContactStub = () => {
  backdrop.classList.add("on");
  closeBtn.focus();
};
const closeContactStub = () => backdrop.classList.remove("on");

closeBtn.addEventListener("click", closeContactStub);
backdrop.addEventListener("click", (e) => {
  if (e.target === backdrop) closeContactStub();
});
window.addEventListener("lab:contact", openContactStub);

/* ---------------- Linki: zostajemy w wariancie ---------------- */

document.addEventListener(
  "click",
  (event) => {
    const anchor = (event.target as Element | null)?.closest?.("a[href]");
    if (!anchor) return;
    const href = anchor.getAttribute("href") ?? "";
    if (href.startsWith("#") || href === "") return;
    event.preventDefault();
    toast("W laboratorium linki poza stronę główną są wyłączone.");
  },
  true,
);

/* ---------------- Klawisze -> powłoka labu ---------------- */

const LAB_KEYS = new Set(["ArrowLeft", "ArrowRight", "ArrowDown", "Backspace", "k", "K", "m", "M"]);

const isEditable = (target: EventTarget | null) => {
  const el = target as HTMLElement | null;
  if (!el) return false;
  return (
    el.isContentEditable ||
    ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName) ||
    el.getAttribute?.("role") === "slider"
  );
};

/**
 * Strzałki w widżetach (zakładki, radio, grupy przełączników, listy) zostają w wariancie,
 * ale tylko gdy fokus przyszedł z klawiatury (:focus-visible). Po kliknięciu myszą
 * strzałki dalej głosują – inaczej „→” po kliknięciu zakładki przełączałby zakładkę.
 */
const COMPOSITE =
  '[role="tablist"],[role="radiogroup"],[role="toolbar"],[role="listbox"],[role="menu"],' +
  '[role="menubar"],[role="tree"],[role="grid"],[role="group"][data-orientation],[data-orientation][dir]';

const isWidgetArrow = (event: KeyboardEvent) => {
  if (!event.key.startsWith("Arrow")) return false;
  const el = event.target as HTMLElement | null;
  if (!el || el === document.body || !el.closest?.(COMPOSITE)) return false;
  try {
    return el.matches(":focus-visible");
  } catch {
    return false;
  }
};

if (embedded) {
  window.addEventListener(
    "keydown",
    (event) => {
      if (backdrop.classList.contains("on")) {
        if (event.key === "Escape") closeContactStub();
        return;
      }
      if (!LAB_KEYS.has(event.key) || isEditable(event.target) || isWidgetArrow(event)) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      event.preventDefault();
      event.stopPropagation();
      window.parent.postMessage({ type: "lab-key", key: event.key }, location.origin);
    },
    true,
  );
} else {
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeContactStub();
  });
}

/* ---------------- Render wariantu ---------------- */

class Boundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <pre style={{ padding: 24, whiteSpace: "pre-wrap", font: "14px/1.5 ui-monospace, monospace", color: "#b91c1c" }}>
        Wariant {round}/{id} się wysypał:{"\n"}
        {String(this.state.error.stack ?? this.state.error)}
      </pre>
    );
  }
}

const root = createRoot(document.getElementById("root")!);
const loader = loadVariant(round, id);

if (!loader) {
  root.render(
    <p style={{ padding: 24, font: "16px system-ui" }}>
      Nie ma wariantu {round}/{id}.
    </p>,
  );
} else {
  loader
    .then((mod) => {
      const Variant = mod.default as ComponentType;
      root.render(
        <StrictMode>
          <Boundary>
            <Variant />
          </Boundary>
        </StrictMode>,
      );
      document.documentElement.dataset.labReady = "1";
    })
    .catch((error) => {
      root.render(
        <pre style={{ padding: 24, whiteSpace: "pre-wrap", font: "14px/1.5 ui-monospace, monospace", color: "#b91c1c" }}>
          Nie udało się załadować wariantu {round}/{id}:{"\n"}
          {String(error?.stack ?? error)}
        </pre>,
      );
      document.documentElement.dataset.labReady = "error";
    });
}
