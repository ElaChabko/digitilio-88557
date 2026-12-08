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

### Warianty rundy 1

| id | nazwa | projektant | skille | kierunek w skrócie |
|---|---|---|---|---|
| v0 | obecna strona | – | – | punkt odniesienia |
| a1 | Czerwony długopis | A | frontend-design | strona jako dokument strategii poprawiany czerwonym długopisem |
| a2 | Macierz | A | frontend-design | tablica priorytetów „teraz / może poczekać / rezygnujemy”, płaskie pola koloru |
| a3 | Wieczorna rozmowa | A | frontend-design | zawsze ciemna, kinowa, śliwka i ciepłe światło lampy, dowody na początku |
| b1 | Głębia | B | theme-factory + frontend-design | motyw Ocean Depths: zejście od jasnej powierzchni do granatowych decyzji |
| b2 | Przejrzystość | B | theme-factory + frontend-design | motyw Arctic Frost: jasno, chłodno, szeryfowe nagłówki, Ela na pierwszym planie |
| b3 | Kropka | B | theme-factory + frontend-design | motyw Midnight Galaxy jako płaskie plany, kropki ze znaku Digitilio |
| c1 | Sito | C | canvas-design + frontend-design | polska szkoła plakatu: kropki przesiewane z chaosu w trzy decyzje |
| c2 | Mapa decyzji | C | canvas-design + frontend-design | kartografia: poziomice, trasa od plątaniny działań do celu |
| c3 | Równowaga | C | canvas-design + frontend-design | nocna galeria z mobilami Caldera: priorytety jako ciężary |
| d1 | Ultramaryna | D | web-artifacts-builder + frontend-design | szwajcarski porządek, selektor „W jakiej sytuacji jesteś?” |
| d2 | Dziennik decyzji | D | web-artifacts-builder + frontend-design | dowody przed obietnicami: case study jako dziennik decyzji z wykresami |
| d3 | Przy jednym stole | D | web-artifacts-builder + frontend-design | ciepło i osobiście, autotest „Dla kogo”, karuzela procesu |
| f1 | Siatka priorytetów | F | ui-ux-pro-max + frontend-design | Swiss Style, 12 kolumn, schemat słupków porządkujących działania |
| f2 | Wydanie | F | ui-ux-pro-max + frontend-design | Editorial / Magazine: strona jak profil w magazynie |
| f3 | Tablica | F | ui-ux-pro-max + frontend-design | Bento Grid: gęsto, dowody w pierwszej tablicy, przyklejony przycisk |

### Recenzja przed wystawieniem (2026-12-08)

Recenzent (impeccable critique + audit + lista cech „AI” z frontend-design, wyniki Nielsena /32):
c2 28, c1 27, a1 26, d2 25, f2 25, a3 24, c3 24, d1 24, d3 24, f1 24, b1 23, a2 22, b3 22, f3 22, b2 21.
Najmocniejsze wg recenzenta: c2, c1, a1 (potem d2). Główne uwagi: bliźniacze pary d1↔f1 i a3↔c3,
sortownik w a2 podsuwał porady spoza treści, CTA poniżej pierwszego ekranu (a1, a3, b3),
widoczny znak wodny na zdjęciu przy biurku (b1, b2), paski po lewej przy cytatach, klawiatura
w widżetach. Poprawki odesłane projektantom; w laboratorium poprawiono centralnie strzałki
w widżetach (gdy fokus z klawiatury) i polską typografię w kicie (półpauzy, twarde spacje).

Uwaga o zasobach: `src/assets/contact-bottom-image.webp` (Ela przy biurku) ma w prawym dolnym rogu
znak „iskry” typowy dla generatorów obrazów – warto potwierdzić pochodzenie zdjęcia, zanim trafi na stronę.

_Wyniki, komentarze i decyzje: do uzupełnienia po głosowaniu._
