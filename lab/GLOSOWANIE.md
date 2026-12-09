# Głosowanie w design labie – instrukcja dla Eli

Laboratorium pokazuje kolejne wersje strony głównej Digitilio. Oceniasz je jak w Tinderze
(podoba się / nie podoba się) i odpowiadasz na kilka pytań TAK/NIE. Marek już zagłosował,
Twoje głosy zapisują się osobno.

Działa tylko na Twoim komputerze (tryb deweloperski), nic nie trafia na prawdziwą stronę.

## Czego potrzebujesz (raz)

- **Node.js** w wersji 18 lub nowszej: https://nodejs.org (wersja „LTS”).
  Sprawdzenie w Terminalu: `node -v`
- **Git** i dostęp do repozytorium `ElaChabko/digitilio-88557` na GitHubie (masz – to Twoje repo).

## 1. Pobierz gałąź z laboratorium

W Terminalu:

Jeśli repozytorium nie masz jeszcze na komputerze:

```sh
git clone https://github.com/ElaChabko/digitilio-88557.git
cd digitilio-88557
git checkout design-lab-trial
```

Jeśli już je masz:

```sh
cd digitilio-88557
git fetch origin
git checkout design-lab-trial
git pull
```

## 2. Uruchom laboratorium

```sh
npm install
npm run dev
```

Gdy w Terminalu pojawi się `Local: http://localhost:8080/`, otwórz w przeglądarce:

**http://localhost:8080/lab**

(Jeśli port 8080 jest zajęty, Terminal pokaże inny adres, np. `:8081` – wtedy użyj go z `/lab` na końcu.)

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

Po zakończeniu zatrzymaj serwer w Terminalu (**Ctrl+C**), a potem:

```sh
git add lab/votes.json
git commit -m "Design lab: głosy Eli"
git pull
git push
```

Gotowe – Marek (i Claude) zobaczą Twoje głosy po pobraniu gałęzi.

Jeśli `git push` się nie uda albo wolisz bez gita: wyślij Markowi sam plik
`lab/votes.json` z folderu projektu (mailem, komunikatorem) – zostanie scalony z jego głosami.
Nie edytuj tego pliku ręcznie.

## Coś nie działa?

- **`npm install` kończy się błędem** – sprawdź `node -v` (musi być 18 lub wyżej).
- **Strona /lab jest pusta albo pokazuje błąd** – upewnij się, że jesteś na gałęzi
  `design-lab-trial` (`git branch` pokazuje ją z gwiazdką) i że `npm run dev` nadal działa w Terminalu.
- **„Nie mogę odczytać głosów”** – laboratorium działa tylko przy uruchomionym `npm run dev`.
