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

### Wyniki rundy 1 (stan na 2026-12-09)

Głosował Marek (36/36: 16 wariantów + 20 pytań). **Ela jeszcze nie głosowała** – runda 1 zostaje
otwarta w labie (wybór rundy na ekranie startowym).

- **TAK:** a1 Czerwony długopis, a3 Wieczorna rozmowa, b2 Przejrzystość, c1 Sito, d2 Dziennik decyzji, f2 Wydanie.
- **pominięte:** v0 (obecna strona), b1, b3, c2, c3, d1, d3.
- **NIE:** a2 Macierz, f1 Siatka priorytetów, f3 Tablica.
- **Komentarzy:** brak.
- **Pytania – TAK:** jasna strona, więcej koloru (płaszczyzny), fiolet zostaje, gradienty i poświaty OK,
  własne ilustracje, animacje przy przewijaniu, elementy interaktywne, mało tekstu na pierwszym ekranie,
  przycisk rozmowy widoczny cały czas, referencje wysoko, case study na stronie głównej, mocno wyeksponowane
  liczby o Eli, odważnie i nietypowo, mobile first. **NIE:** gęstsza strona.
  **Pominięte (otwarte):** nagłówki szeryfowe, zaokrąglenia, zdjęcia vs ilustracje, przycisk w hero, artykuły.
- **Wariant 0** wypadł w środku (pominięty) – nie wygrał, ale nie został odrzucony.
- **Skille:** frontend-design (A) 2 tak / 1 nie; theme-factory, canvas-design, web-artifacts-builder po 1 tak /
  0 nie / 2 pominięte; ui-ux-pro-max (F, skill społeczności) 1 tak / 2 nie. Oficjalne skille 5 tak / 1 nie,
  skille społeczności 1 tak / 2 nie. Wygrane łączą: szeryf lub redakcyjny charakter (b2, f2, a3), jeden mocny
  pomysł-metafora (długopis, sito, dziennik), dowody wysoko.
- **Obserwacja:** mimo „jasna strona = TAK” wygrał jeden ciemny wariant (a3) – w rundzie 2 zostaje jedna ciemna opcja.

## Runda 2 – strona główna (start 2026-12-09)

- **Decyzja Marka:** dwa razy więcej wariantów niż w rundzie 1 (30 + wariant 0), ta sama liczba agentów (5).
- **Oparte tylko na głosach Marka** (Ela nie głosowała w rundzie 1).
- **Brief wspólny:** `lab/rounds/r2/BRIEF.md` (odpowiedzi z rundy 1 są wiążące dla wszystkich wariantów).
- **Pytania:** 12, tylko o to, co zostało otwarte lub wyszło z głosów (`lab/rounds/r2/questions.json`).
- **Przydział (więcej dla wygrywających, eksperymentalny F zostaje):**

| Projektant | Skille | Warianty | Rodziny |
|---|---|---|---|
| A | frontend-design | a1–a7 (7) | a1 ×2, a1×f2, a3 ×2 (w tym jedyny ciemny), a3×b2, nowy: kinetyczna typografia |
| B | theme-factory + frontend-design | b1–b6 (6) | b2 ×2, b2×d2, nowy motyw, druga szansa r1:b3, „v0 po liftingu” |
| C | canvas-design + frontend-design | c1–c6 (6) | c1 ×2, c1×d2, druga szansa r1:c2, a1×c1 szkicownik, nowy: kolaż |
| D | web-artifacts-builder + frontend-design | d1–d6 (6) | d2 ×3 (w tym scrollytelling), d2×a1, d2×f2, druga szansa r1:d3 |
| F | ui-ux-pro-max + frontend-design | f1–f5 (5) | f2 ×2, f2×c1, 2 nowe style z katalogu |

Porzucone: r1 a2, f1, f3. `meta.json` w rundzie 2 ma pola `kind` (refined / hybrid / second-chance / new)
i `family` (z których wariantów rundy 1 pochodzi) – `npm run lab:votes` grupuje po nich wyniki.

### Recenzja rundy 2 przed wystawieniem (2026-12-09)

Wyniki recenzenta (/32): c1 27, c2 27, a1 26, b2 26, c3 26, a4 25, a6 25, b4 25, f2 25, a2 24, b1 24,
c4 24, c5 24, c6 24, d1 24, d2 24, f1 24, f3 24, a5 23, b3 23, b5 23, d3 23, d5 23, d6 23, f5 23,
f4 22, a3 21, b6 21, d4 20, a7 19. Top 5 recenzenta: c1, c2, b2, a1, c3.
Wszystkie 30: brak poziomego scrolla, brak zmyślonych treści, znak wodny wycięty, przyklejony przycisk działa.
Bliźniaki i kto się przesuwa: a1↔a3 (a3), a4↔a5 (a5), a7↔f5 (f5), f1↔a2↔d4 (a2, d4), d1↔d2↔d5 (d1, d5),
b1↔b3 (b3), a1↔d3 (d3), c1↔c5 (c5). Powtarzające się: kontrast pierścieni fokusu na kolorowych planach,
CTA pod linią zgięcia na desktopie (A), słabo wyeksponowane liczby (B), za gęste case study (d4).
Decyzja globalna: nadtytuły z kitu najwyżej przy 3 sekcjach, zwykłym tekstem.
Uwaga: projektanci A i D w pierwszym przebiegu użyli pomocniczych sub-agentów (A: a4–a6, D: d2–d6),
zanim dotarła informacja o limicie 5 agentów; poprawki robią już sami.

_Wyniki rundy 2: do uzupełnienia po głosowaniu._
