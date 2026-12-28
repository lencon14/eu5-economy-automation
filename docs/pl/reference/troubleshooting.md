---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-ref-diag"
chapterGroup: "Dokumentacja techniczna"
chapterCode: "R2"
chapterLead: "Dokładne progi, domyślne wartości i diagnostyka"
refBadges: [{"cls": "is-cadence", "text": "Tabela diagnostyczna"}, {"cls": "is-on", "text": "Szybkie rozpoznanie"}]
---

# Warunek → zachowanie i diagnostyka


Skorzystaj z tych tabel, gdy chcesz wiedzieć, **dlaczego** mod coś zbudował, pominął, zamknął albo wstrzymał.

## 1. Słownik statusów „Ostatni kandydaci”

Wyświetlane na stronie **Budowle** w sekcji **Ostatni kandydaci** (obejmują ostatni cykl oceny):

| Etykieta statusu | Dokładny warunek wywołujący | Jak to zmienić |
| --- | --- | --- |
| **Nie można budować** | Sprawdzenie budowy silnika gry odrzuciło poziom (maks. poziom, brak technologii/prawa, zablokowane miejsce lub Skarbiec) | Sprawdź podpowiedź przycisku budowy w grze w tej lokacji |
| **Oczekiwanie na zapisy** | Istnieją mniej niż **3 miesiące** zapisów zysku | Poczekaj, aż zbiorą się 3 miesięczne zapisy |
| **Brak oczekiwanej wartości** | Oczekiwana wartość miesięczna (zysk minus spadek z 3 mies.) wynosi `≤ 0` | Zmień metody produkcji lub usuń niedobory nakładów/popytu |
| **Zbyt długi zwrot** | Suma wartości przez `bazowe_miesiące_zwrotu + miesiące_wydłużenia` `< cena` | Zwiększ `Najdłuższy zwrot (miesiące)`, obniż koszt budowy lub poczekaj na wydłużenie |
| **Brak towarów** | Wymaganego materiału budowlanego brakuje na rynku **oraz** nie udało się odczytać jego zapasów | Sprowadź materiał przez handel / zlecenia handlowe |
| **Brak pracowników** | `bezrobotni + awansowani_w(okres_awansu) < obsada_nowego_poziomu` | Zwiększ `Miesiące na awans` (domyślnie `24`) lub poczekaj na społeczności |
| **Odłożone w tym miesiącu** | Przeszła wszystkie sprawdzenia, ale zabrakło budżetu miesięcznego, limitu na rynek lub limitu ogólnego (`50/mies.`) | Zwiększ `Rozpoczęcia na rynek i miesiąc` (domyślnie `6`), obniż rezerwę lub poczekaj do następnego miesiąca |
| **Rozpoczęto** | Budowa została zakolejkowana podczas ostatniego przeglądu | — |
| **W budowie** | W tej lokacji buduje się już jeden poziom | — |
| **Limit budowli** | Przekracza Wspierane poziomy budowli (`Przestrzegaj limitu budowli` WŁ.) **lub** lokacja leży na froncie wojny | Wyłącz `Przestrzegaj limitu budowli` lub poczekaj na pokój / przesunięcie frontu |

## 2. „Dlaczego mod nic teraz nie buduje?”

Sprawdź te warunki od góry do dołu (pierwszy spełniony zatrzymuje wszystkie nowe rozpoczęcia):

| Nr | Warunek | Efekt | Rozwiązanie / sprawdzenie |
| --- | --- | --- | --- |
| 1 | Główny przełącznik `Buduj i ulepszaj automatycznie` jest **WYŁ.** | Niczego nie zaczyna; tylko kończy oddawanie przejętych elementów | Otwórz ustawienia → włącz koło zębate w lewym górnym rogu |
| 2 | `dług > 12 × nadwyżka_miesięczna` LUB `(dług > 0 ORAZ saldo ≤ 0)` | Wszystkie nowe budowy wstrzymane (MP działają nadal) | Spłać dług, ustabilizuj saldo lub włącz `Buduj także przy długach` |
| 3 | `Skarbiec ≤ złoto_do_zachowania` | Brak wolnych środków ponad rezerwę (`≥ 50 d` lub `50 d + deficyt`) | Obniż `Dukaty do zachowania` / `Minimum Dukatów` albo zwiększ nadwyżkę |
| 4 | Wojna ORAZ nie da się jeszcze odczytać utrzymania wojska | Wszystkie budowy wstrzymane do odczytu | Poczekaj na następny miesięczny przegląd |
| 5 | Każdy kandydat leży na **froncie wojny** (odl. `≤ 50` od granicy wroga, oblężenie/okupacja lub sąsiad) | Brak budów w lokacjach frontowych | Poczekaj na przesunięcie frontu lub koniec wojny |
| 6 | `Co budować` ustawiono na **`Oznaczone`** | Ignoruje wszystkie nieoznaczone budowle; czeka bez znaczników automatycznej rozbudowy | Oznacz budowle w grze lub wróć do `Wszystko` |
| 7 | `Przestrzegaj limitu budowli` jest **WŁ.** | Blokuje poziomy powyżej Wspieranych poziomów budowli | Wyłącz opcję lub poczekaj na wyższy limit |
| 8 | `Miesiące na awans` wynosi `0` | Wymaga wszystkich pracowników bezrobotnych **dzisiaj** | Przywróć domyślne `24` miesiące |

## 3. „Dlaczego metoda produkcji się nie przełączyła?”

| Przyczyna | Dokładne sprawdzenie |
| --- | --- |
| Poprawa poniżej progu | Zysk musi przekroczyć **`max(0.02, 10% × max(|najlepsza|, |obecna|))`** |
| Brakuje nakładu | Niedobór nakładu **`> 5%`** ORAZ zapasy **`< 12 miesięcy`** (tylko stojące budowle mogą to obejść) |
| Brak tabeli niedoborów | Zaraz po wczytaniu zapisu czeka na miesięczną tabelę niedoborów |
| Aktywne ograniczenie tempa | Nakładu brakowało w którejkolwiek z **ostatnich 6 tabel miesięcznych** (1 zmiana w pierwszym odstępie, potem limit nadwyżki podaży) |
| Wykluczenie | Typ wyłączony w **Według typu → Metody** lub lokacja w **Pominięte lokacje** |
| Przełącznik WYŁ. | Opcja `Metody produkcji` jest wyłączona |

## 4. Szybka diagnostyka poszczególnych systemów

| System | Częsty powód braku działania |
| --- | --- |
| **Droga** | Standard: inna droga moda w budowie, `MA ≥ 75%`, zysk `< 0.5`, zysk bliskości `< 1`, przekroczony zwrot lub brak drewna/kamienia/piasku. Najlepsze trasy / Pełna siatka: limit miesięczny (`1–50`, dom. `5`) lub wyłączona wymiana |
| **Urbanizacja** | Limit równoczesny (`1–4`, `1`/prowincję) pełny; wykluczony surowiec (`złoto/srebro/żelazo/konie`), wójt, `< 1` wolne miejsce, strata netto lub brak surowca (`< 12m`); żywność 12m na minusie lub zapas `< 24m`; konto `< 700 / 2,500 / 8,800` lub kasa `< 1,200 / 4,400 / 16,000` (lub `1.1×`) |
| **Nowy rynek** | `Wył.` lub `Pokaż propozycje`; `MA ≥ 50%`; `< 6` lokacji; zysk poniżej błędu szacunku; zwrot `> 0.5×` przy oszczędzaniu; blokada 1 r. / 5 lat; bunt `> 50%` i `≥ 10%`; przeniesienie bardziej opłacalne |
| **Przeniesienie rynku** | `Wył.` lub `Pokaż propozycje`; rynek stolicy; wykluczony w `Wg rynku → Przenieś`; blokada 5 lat lub 1 r. globalnie; nowy rynek bardziej opłacalny |
| **Gabinet** | Zadanie w rocznej pauzie (nie pilne, bunt `< 75%`); miejsce `Wykl.`, `Tylko to` lub miejsce **13+** (maks. 12 delegowanych); `Łagodzenie` pominięte (`25%` przy min. podatku) |
| **Patrol / Budowa okrętów** | Wojna lub `Przygotowania wojenne`; flota niepowierzona; tryb Bezpośrednio wymaga naprawionych flot w portach własnych; `Wzburzone morze` bez `Priorytetu`; limit marynarzy (`50%`/`50%`); okno rekrutacji otwarte ręcznie |

## 5. Macierz odwracalności i usuwania moda

| Działanie | Natychmiastowy efekt | Następny przegląd miesięczny |
| --- | --- | --- |
| Wyłącz **Cła eksportowe** | Przywraca cła sprzed zmiany moda (`0`, jeśli nie było to `0` ani limit); przywraca `Cła` w grze, jeśli mod je wyłączył | — |
| Wyłącz **Zamykanie i otwieranie** | Od razu cofa subwencje moda; zaczyna otwierać budowle zamknięte przez mod | Ponawia otwieranie zablokowanych budowli |
| Wyłącz tylko **Subwencje** | Zachowuje obecne subwencje do następnego przeglądu | Cofa subwencje moda |
| Wyłącz **Handel na rynkach** | Oddaje rynki prowadzone przez mod automatyzacji gry (aktywny handel i ręczne wyłączenia zostają) | — |
| Wyłącz **Zlecenia handlowe** | Anuluje zlecenia moda; oddaje przejęte zlecenia gracza w obecnym stanie (zastąpione wielotowarowe nie wracają) | — |
| Wyłącz **główny przełącznik** | Niczego nie zaczyna; uruchamia przywracanie automatyzacji | Kończy oczekujące otwieranie / oddawanie |
| **Usuwanie moda z zapisu** | Zawsze najpierw wyłącz **główny przełącznik** — w przeciwnym razie automatyzacje gry wyłączone przez mod zostaną wyłączone, aż włączysz je w Panelu automatyzacji | — |
