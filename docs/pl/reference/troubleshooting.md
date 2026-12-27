---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-ref-diag"
chapterGroup: "Dokumentacja techniczna"
chapterCode: "R2"
chapterLead: "Dokładne progi, domyślne wartości i diagnostyka"
---

# Warunek → zachowanie i diagnostyka

<div class="ea-glance">
  <span class="ea-badge is-cadence">Tabela diagnostyczna</span>
  <span class="ea-badge is-on">Szybkie rozpoznanie</span>
</div>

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
| **Droga** | Inna droga rozpoczęta przez mod jest w budowie; `DR ≥ 75%`; zysk własnych budowli `< 0.5`; zysk bliskości `< 1`; zwrot przekracza `lata_zwrotu_kontroli`; brak drewna/ociosanych kamieni/piasku; cieśnina |
| **Urbanizacja** | Jakiekolwiek własne miasteczko `< 30 tys.` (blokuje nowe miasteczka); pełny limit miast/miasteczek prowincji; wykluczony surowiec (złoto/srebro/żelazo/drewno/wełna/przyprawy/rtęć), góry, niska kontrola lub spożywcze pozyskiwanie nad rzeką; żywność rynku wpadłaby w deficyt; niespełniony próg gotówki (`1200` / `4400` / `16 000` lub `2×` / `1.5×` ostatni koszt) |
| **Nowy rynek** | Przełącznik na `Wyłączone` lub `Pokaż zalecenia`; region ma już `DR ≥ 50%`; dołącza mniej niż `6` lokacji; zysk nie przekracza błędu szacunku; zwrot przekracza `0.5 × lata_zwrotu_kontroli` (przy oszczędzaniu); 1-roczna globalna lub 5-letnia lokalna przerwa; bunt `> 50%` i `≥ 10%` pop. |
| **Przenoszenie rynku** | Przełącznik na `Wyłączone` lub `Pokaż zalecenia`; rynek stolicy; rynek pominięty w `Według rynku → Przenoś`; 5-letnia blokada rynku lub 1-roczna przerwa globalna; pierwszeństwo ma nowy rynek osiągalny w 36 mies. oszczędzania |
| **Gabinet** | Zadanie ma 1-roczną przerwę po braku postępu (niepilne, bunt `< 75%`); miejsce na `Pominięte` lub `Tylko to zadanie`; `Obłaskawienie stanu` pominięte, bo stan osiąga `25%` przy min. podatku |
| **Patrole / budowa okrętów** | Wojna lub `Przygotowanie do wojny` WŁ.; flota nie ma `Powierz`; morze `Zbyt wzburzone` bez `Najpierw`; osiągnięty limit marynarzy (`50%` przyrostu / `50%` rezerwy); gracz ręcznie otworzył panel rekrutacji |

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
