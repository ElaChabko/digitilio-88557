# Design lab – dziennik

Ocena nowego wyglądu strony Digitilio metodą „Design lab”: dużo wariantów, głosowanie
lubię / nie lubię (Marek i Ela osobno), pytania TAK/NIE, kolejne rundy składane z głosów.
Jak działa laboratorium: `lab/README.md`. Gałąź: `design-lab-trial` (bez push, bez merge).
Na produkcję nic nie trafia bez decyzji Eli (najpierw podgląd przed / po, potem osobna gałąź).

## Punkt wyjścia (2026-12-08)

- Kontekst produktu: `PRODUCT.md`. Obecny wygląd (= wariant 0): `DESIGN.md`, `.impeccable/design.json`.
- Skille dostępne w sesji: frontend-design, theme-factory, canvas-design, web-artifacts-builder,
  algorithmic-art, webapp-testing, playground, ui-ux-pro-max, impeccable – komplet.
- Inspiracje (solowi konsultanci): April Dunford (aprildunford.com) – twarz eksperta, jedna jasna
  obietnica i dowody (książka, klienci) od razu; DemandMaven (Asia Orangio) – zdjęcie właścicielki
  i język, z którego od razu widać, dla kogo to jest; Jason D. Farrell – usługi w dwóch czytelnych
  kolumnach i duża porcja opinii zamiast ogólników. Bierzemy: twarz + jedno zdanie obietnicy +
  dowód (referencje, case study) blisko góry strony.

## Runda 1 – strona główna

- **Data:** 2026-12-08
- **Pula:** 15 nowych wariantów (5 projektantów × 3 kierunki) + wariant 0 (obecna strona), na ślepo,
  w innej kolejności dla każdej osoby. 20 pytań TAK/NIE (`lab/rounds/r1/questions.json`).

| Projektant | Skille | Warianty |
|---|---|---|
| A | frontend-design | a1, a2, a3 |
| B | theme-factory + frontend-design | b1, b2, b3 |
| C | canvas-design + frontend-design | c1, c2, c3 |
| D | web-artifacts-builder + frontend-design | d1, d2, d3 |
| F | ui-ux-pro-max + frontend-design | f1, f2, f3 |

Kontrola jakości: każdy projektant sam ogląda zrzuty (390 / 1440 / 2560 px, jasny i ciemny motyw,
`npm run lab:shot`), potem osobny recenzent (impeccable critique + audit + lista cech „wygenerowane
przez AI” z frontend-design) odsyła poprawki.

_Wyniki, komentarze i decyzje: do uzupełnienia po głosowaniu._
