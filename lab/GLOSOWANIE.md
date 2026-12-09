# Głosowanie w design labie – instrukcja dla Eli

Laboratorium pokazuje kolejne wersje strony głównej Digitilio. Oceniasz je jak w Tinderze
(podoba się / nie podoba się) i odpowiadasz na kilka pytań TAK/NIE. Marek już zagłosował,
Twoje głosy zapisują się osobno.

Działa tylko na Twoim komputerze (tryb deweloperski), nic nie trafia na prawdziwą stronę.

## 0. Jednorazowo: przygotuj komputer

Wszystkie polecenia wpisujesz w **Terminalu**:
- **Mac:** Cmd + Spacja → wpisz „Terminal” → Enter.
- **Windows:** Start → wpisz „PowerShell” → Enter.

Polecenie wpisujesz (albo wklejasz) i zatwierdzasz klawiszem **Enter**.

**Node.js** (uruchamia laboratorium):
1. Wpisz `node -v`.
2. Jeśli pokaże się numer **v18** lub wyższy (np. `v22.11.0`) – masz, przejdź dalej.
3. Jeśli pokaże błąd albo niższą wersję: pobierz wersję **LTS** z https://nodejs.org,
   zainstaluj jak zwykły program, **zamknij i otwórz Terminal na nowo** i sprawdź `node -v` jeszcze raz.

**Git** (pobiera i odsyła pliki z GitHuba):
1. Wpisz `git --version`.
2. Jeśli pokaże numer wersji – masz.
3. Jeśli nie: na Macu system sam zaproponuje instalację „narzędzi wiersza poleceń” – zgódź się
   i poczekaj kilka minut. Na Windows pobierz z https://git-scm.com/download/win i zainstaluj
   z domyślnymi ustawieniami.

Przy pierwszym połączeniu z GitHubem może otworzyć się okno logowania – zaloguj się kontem,
na którym jest repozytorium `ElaChabko/digitilio-88557`.

## 1. Pobierz projekt z gałęzią laboratorium

Skopiuj i wklej do Terminalu **po kolei** (każdą linię osobno, Enter po każdej):

```sh
cd ~/Desktop
git clone https://github.com/ElaChabko/digitilio-88557.git digitilio-lab
cd digitilio-lab
git checkout design-lab-trial
```

Co się dzieje:
- `cd ~/Desktop` – przechodzisz na Pulpit (tam powstanie folder projektu),
- `git clone …` – pobierasz projekt do nowego folderu **digitilio-lab** na Pulpicie,
- `cd digitilio-lab` – wchodzisz do tego folderu,
- `git checkout design-lab-trial` – przełączasz się na wersję z laboratorium.
  Powinien pojawić się komunikat `Switched to a new branch 'design-lab-trial'`.

Jeśli folder `digitilio-lab` już istnieje (np. robisz to drugi raz), zamiast tego wpisz:

```sh
cd ~/Desktop/digitilio-lab
git checkout design-lab-trial
git pull
```

## 2. Zainstaluj i uruchom laboratorium

Nadal w tym samym oknie Terminalu (w folderze `digitilio-lab`):

```sh
npm install
```

Trwa to 1–3 minuty i tylko za pierwszym razem. Żółte ostrzeżenia (`npm warn`) są normalne.
Na końcu pojawi się coś w rodzaju `added 400 packages`.

Potem:

```sh
npm run dev
```

Po kilku sekundach zobaczysz:

```
  VITE v5.4.19  ready in 300 ms
  ➜  Local:   http://localhost:8080/
```

Otwórz przeglądarkę (najlepiej Chrome) i wejdź na:

**http://localhost:8080/lab**

Ważne:
- **Nie zamykaj Terminalu** podczas głosowania – to on „trzyma” laboratorium. Okno możesz zminimalizować.
- Jeśli zamiast `8080` w Terminalu jest inny numer (np. `8081`), użyj go: `http://localhost:8081/lab`.
- Gdy wrócisz do głosowania innego dnia: otwórz Terminal, wpisz `cd ~/Desktop/digitilio-lab`,
  potem `npm run dev` i znowu wejdź na http://localhost:8080/lab. Postęp się zapamiętuje.

## 3. Zagłosuj

1. Na ekranie startowym kliknij **Ela**.
2. Wybierz rundę. Są dwie – zagłosuj w obu:
   - **Runda 1** – 16 wersji + 20 pytań,
   - **Runda 2** – 31 wersji + 12 pytań.
3. Każda wersja otwiera się na cały ekran. Przewiń ją myszą lub gładzikiem, potem zagłosuj:

| klawisz | co robi |
|---|---|
| **→** | podoba mi się (TAK) |
| **←** | nie podoba mi się (NIE) |
| **↓** | pomiń (nie mam zdania) |
| **Backspace** | cofnij ostatni głos |
| **K** | komentarz do tej wersji (Enter zapisuje) |
| **M** | podgląd jak na telefonie |

To samo można zrobić przyciskami na dole ekranu.

- Wersje są **bez nazw** – nazwa i autor pokazują się dopiero po Twoim głosie.
- Jedna z wersji to obecna strona; nie wiesz która – oceniaj tak samo jak inne.
- Komentarze bardzo pomagają („za ciemno”, „świetny pierwszy ekran”, „za dużo tekstu”).
- Możesz przerwać w dowolnym momencie i wrócić później – postęp się zapisuje.
- Formularz kontaktowy i linki do innych podstron są w laboratorium wyłączone – to celowe.

Każdy głos zapisuje się od razu do pliku `lab/votes.json`.

## 4. Odeślij głosy

Po zakończeniu kliknij w okno Terminalu i zatrzymaj laboratorium skrótem **Ctrl+C**
(na Macu też Ctrl, nie Cmd). Potem, w tym samym oknie (folder `digitilio-lab`):

```sh
git add lab/votes.json
git commit -m "Design lab: głosy Eli"
git pull
git push
```

Gotowe – Marek (i Claude) zobaczą Twoje głosy po pobraniu gałęzi.

Jeśli `git push` się nie uda albo wolisz bez gita: wyślij Markowi sam plik
`votes.json` z folderu **Pulpit → digitilio-lab → lab** (mailem, komunikatorem) – zostanie scalony
z jego głosami.
Nie edytuj tego pliku ręcznie.

## Coś nie działa?

- **`command not found: node` / `npm`** – Node.js nie jest zainstalowany albo Terminal był otwarty
  przed instalacją: zamknij Terminal, otwórz go ponownie, sprawdź `node -v`.
- **`command not found: git`** – zainstaluj Git (punkt 0).
- **`git clone` pyta o hasło i odrzuca je** – GitHub nie przyjmuje zwykłego hasła w Terminalu.
  Najprościej zainstalować GitHub Desktop (https://desktop.github.com), zalogować się, wybrać
  File → Clone repository → `ElaChabko/digitilio-88557`, potem u góry „Current branch” →
  `design-lab-trial`, a następnie Repository → „Open in Terminal” i przejść do punktu 2.
- **`npm install` kończy się czerwonym błędem** – sprawdź `node -v` (musi być 18 lub wyżej).
- **`Port 8080 is in use`** – nic złego, użyj adresu, który Terminal pokazał zamiast niego.
- **Strona /lab jest pusta albo pokazuje błąd** – upewnij się, że jesteś na gałęzi
  `design-lab-trial` (`git branch` pokazuje ją z gwiazdką) i że `npm run dev` nadal działa w Terminalu.
- **„Nie mogę odczytać głosów”** – laboratorium działa tylko przy uruchomionym `npm run dev`.
