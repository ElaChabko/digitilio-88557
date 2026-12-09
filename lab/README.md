# Design lab Digitilio

Laboratorium do oceniania nowych wyglądów strony metodą „lubię / nie lubię”.
Działa **tylko** w `npm run dev`: nie trafia do builda produkcyjnego, prerenderu ani sitemapy
(osobne wejście `lab/index.html`, wtyczka Vite z `apply: "serve"`, nagłówek i meta `noindex`).

- Głosowanie: `npm run dev` → http://localhost:8080/lab (instrukcja krok po kroku: `lab/GLOSOWANIE.md`)
- Wyniki: `npm run lab:votes` (opcjonalnie `-- --round r1`, `-- --json`)
- Zrzuty wariantu: `npm run lab:shot -- --id a1` (wymaga działającego `npm run dev`)
- Historia rund i decyzji: `docs/design-lab.md`

## Struktura

```
lab/
  index.html, main.tsx, shell/     powłoka do głosowania (wybór osoby, pełny ekran, klawisze)
  frame.html, frame.tsx            jeden wariant w izolacji (ładowany w <iframe>)
  kit/content.ts                   WSPÓLNY KIT TREŚCI – jedyne źródło tekstów, liczb i zdjęć
  kit/tailwind.css                 opcjonalny Tailwind dla wariantów (osobna konfiguracja)
  rounds/r1/<id>/                  warianty rundy 1 (index.tsx + style.css + meta.json)
  rounds/r1/questions.json         pytania TAK/NIE rundy 1
  votes.json                       dziennik głosów (zapisywany przez serwer dev)
  scripts/votes.mjs, shoot.mjs     raport wyników, zrzuty i automatyczne sprawdzenia
  vite-plugin-lab.ts               trasa /lab + zapis głosów (tylko dev)
```

## Kontrakt wariantu

Folder `lab/rounds/<runda>/<id>/`:

| plik | co |
|---|---|
| `index.tsx` | `export default function …()` – cała strona główna, samowystarczalna |
| `style.css` | style wariantu (importowane z `index.tsx`); wariant przynosi własny reset |
| `meta.json` | `{ "id", "name", "direction", "designer", "skills": [] }` |
| inne | dowolne pliki pomocnicze, SVG, komponenty – tylko w tym folderze |

Zasady:

1. **Treści tylko z `@lab/kit`** (`import { hero, services, references, openContact } from "@lab/kit"`).
   Wolno skracać, wybierać i przestawiać. Nie wolno dopisywać obietnic, liczb, klientów, cen,
   opinii ani case studies. Drobne etykiety interfejsu („Referencje”, „Czytaj”) są OK.
2. **Ramka nie ładuje żadnych stylów strony.** Każdy wariant ma własny reset
   (albo `import "@lab/kit/tailwind.css"` z preflightem). Nie importuj `src/index.css`
   ani sekcji strony (`src/components/*.tsx`); wolno używać prymitywów `src/components/ui/*`.
3. **Przyciski rozmowy** wołają `openContact()` – w labie pokazuje się zaślepka formularza.
   Linki do innych podstron są wyłączane przez ramkę; kotwice `#…` działają.
4. **Bez nowych paczek npm.** Dostępne: react, framer-motion, lucide-react, radix/shadcn (`@/components/ui`),
   recharts, embla-carousel, date-fns. Czcionki: Google Fonts przez `@import` na górze `style.css`
   (sprawdź polskie znaki) albo zainstalowany `@fontsource/poppins`.
5. **Obrazy tylko z kitu** (zdjęcia Eli, logo Digitilio, logotypy i skany referencji, odznaki, okładki
   artykułów) i własne grafiki SVG. Żadnych zdjęć stockowych, generowanych twarzy ani zmyślonych logotypów.
6. **390 → 2560 px**, bez poziomego scrolla. **Jasny i ciemny motyw systemu**: albo świadoma
   wersja ciemna (`prefers-color-scheme`), albo jawne `color-scheme` i kolory, które nie rozjeżdżają się
   w żadnym trybie. Kontrast AA, widoczny focus, `prefers-reduced-motion`.
7. Wariant jest oceniany na ślepo: nazwa i skille pokazują się dopiero po głosie.

## DESIGN.md a lab

`DESIGN.md` i `.impeccable/design.json` opisują **obecny** wygląd = wariant 0. Dla nowych wariantów
to punkt odniesienia, nie reguły: paleta, fonty, układ i ruch mogą się zmieniać. Uwagi hooka Impeccable
o niezgodności z DESIGN.md w plikach `lab/` pomijamy. Treść i ton z `PRODUCT.md` obowiązują wszystkich.
