---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-settings"
chapterGroup: "Przewodnik"
chapterCode: "06"
chapterLead: "Strona przeglądu"
---

# Okno ustawień i listy

<ShotShowcase spec-lang="polish" :tabs='[{"id": "overview", "label": "Przegląd", "caption": "Przegląd", "file": "overview_polish.jpg"}, {"id": "buildings", "label": "Budowle", "caption": "Budowle", "file": "buildings_polish.jpg"}, {"id": "rgo", "label": "Surowce", "caption": "Surowce", "file": "rgo_polish.jpg"}, {"id": "urban", "label": "Urbanizacja", "caption": "Urbanizacja", "file": "urban_polish.jpg"}, {"id": "balance", "label": "Finanse", "caption": "Finanse", "file": "balance_polish.jpg"}, {"id": "trade", "label": "Handel", "caption": "Handel", "file": "trade_polish.jpg"}, {"id": "cabinet", "label": "Gabinet", "caption": "Gabinet", "file": "cabinet_polish.jpg"}, {"id": "navy", "label": "Obecność morska", "caption": "Obecność morska", "file": "navy_polish.jpg"}, {"id": "places", "label": "Lokacje", "caption": "Lokacje", "file": "places_polish.jpg"}]' />

<TemplateCards />

### W skrócie: domyślne wartości i zakresy

| Ustawienie | Domyślne (Wzrost) | Zakres | Szablon: Zrównoważony / Ostrożny |
| --- | --- | --- | --- |
| **Najdłuższy zwrot (miesiące)** | `60` | `12–240` (co `12`) | `48` / `36` |
| **Dukaty do zachowania (mies.)** | `1` | `0–24` | `2` / `3` |
| **Minimum Dukatów do zachowania** | `50` | `50–10 000` | `50` / `50` |
| **Udział budżetu budowlanego** | `10%` | `5–50%` (co `5%`) | `10%` / `5%` |
| **Udział podstaw** | `6% / 10% / 10% / 4%` | `0–50%` (co `5%`) | `5/7/7/3%` / `3/5/5/2%` |
| **Wartość Zysku poza Skarbcem** | `100%` | `0–100%` (co `10%`) | `70%` / `30%` |
| **Edukacja / Żywność / Zdrowie / Wiara** | po `5%` | `0–30%` (co `5%`) | Eduk. `10%` / `5%` (reszta `5%`) |
| **Limit kont** | `60%` | `30–90%` (co `5%`) | `60%` / `60%` |
| **Rozpoczęcia na rynek i mies.** | `6` | `1–20` | `6` / `6` |
| **Miesiące na awans** | `24` | `0–120` (co `6`) | `24` / `24` |
| **Zwrot kontroli (lata)** | `20` | `5–100` (co `5`) | `20` / `20` |
| **Budowle publiczne / mies.** | `1` | `0–10` | `1` / `1` |

::: tip Dokumentacja techniczna
Dokładne warunki, wzory, progi i przypadki szczególne: [Dokładne progi, domyślne wartości i diagnostyka](/pl/reference/conditions-and-formulas#cadence) · [Diagnostyka i problemy](/pl/reference/troubleshooting) · [Zgodność i API (v6)](/pl/reference/api-and-compatibility)
:::

## 12. Okno ustawień

Otwierane z panelu kraju: karta Zawartość (ikona księgi) → „Decyzje” → „Automatyzacja gospodarki: ustawienia”. Gdy w grze jest osobny mod Automatyzacja dworu, otwiera się je przez „Automatyzacja gospodarki i dworu: ustawienia”, a to samo okno ma też stronę „Dwór”. Okno znika, gdy otwarte jest menu gry, i wraca po jego zamknięciu.

- Koło zębate w lewym górnym rogu, „Buduj i ulepszaj automatycznie” (wył.), włącza i wyłącza cały mod. Wiersz mówi, czy mod działa i czy dług wstrzymuje budowę; gdy budowane jest tylko to, co oznaczono, podaje też, ile oznaczeń ostatnio odczytano.
- Każda strona ma pozycje po lewej, a „Opis” po prawej. Złote koło zębate oznacza, że pozycją zajmuje się mod; naciśnij je, aby ją włączyć lub wyłączyć. Napis obok mówi, kto robi to teraz (mod czy gra). Naciśnij pozycję, a po prawej zobaczysz jej opis, ustawienia i to, co jest w niej pominięte. Koło zębate przy nazwie strony jest złote, gdy mod wykonuje jakąś pracę z tej strony.
- „Użyj zalecanych ustawień” przywraca zalecane wartości przełączników i liczb oraz kończy powierzenie wszystkich flot. Pozostają ustawienia typów, pojedynczych budowli i towarów, to, kto decyduje o każdym miejscu w gabinecie, oraz miejsca (lokacje do rozwoju i ich warunki, pominięte lokacje i rynki, prowincje morskie oznaczone „Najpierw” lub „Pominięte”). Automatyzacja gry jest wyłączana dla zadań, które przejmuje mod, i przywracana dla tych, których już nie wykonuje. „Przywróć automatyzację gry” pojawia się tylko wtedy, gdy wciąż wyłączona jest jakaś automatyzacja gry, którą wyłączyła poprzednia wersja.
- Wyłączenie moda oddaje to, co przejął: wyłączoną przez niego automatyzację gry, rynki, cła eksportowe, zamknięte budowle i jego subwencje. „Powierz” pozostaje przy każdej flocie, a po ponownym włączeniu mod dalej się nimi zajmuje.
- Ustawienia zapisów, które używały już wcześniejszej wersji, się nie zmieniają, z wyjątkiem tych: „Pożyczaj, gdy Skarbiec spada poniżej” przechodzi z 50 na „Automatycznie”, twoje własne zlecenia handlowe też są powierzane modowi tam, gdzie włączone są „Zlecenia handlowe”, a gubernatorzy nie są już budowani. „Przenoszenie rynków” zaczyna z wartością, którą miało „Nowe rynki”. Udział „Podstawy” zmienia się w „Drogi”, „Rynki”, „Urbanizacja” i „Kontrola”; jeśli był przez ciebie zmieniony, strona „Finanse” raz pokazuje, jak go podzielono.

Poniżej w nawiasach: wartość zalecana i zakres, który można ustawić przyciskami −/+.

### Przegląd

- „Stan obecny”: po jednym wierszu na pozycję, z tym, kto ją teraz prowadzi i co rozpoczęto w tym miesiącu; naciśnij wiersz, aby otworzyć jej stronę. „Budowa teraz”: gdy dług wstrzymuje lub ogranicza budowę, powód i termin powrotu do normy.
- „Szablon”: Wzrost (zwrot 60 miesięcy, zachowaj 1 miesiąc, udział budżetu budowlanego 10%, drogi 6%, rynki 10%, urbanizacja 10%, kontrola 4%, Wartość Zysku poza Skarbcem 100%), Zrównoważony (48, 2, 10%, 5%, 7%, 7%, 3%, 70%), Ostrożny (36, 3, 5%, 3%, 5%, 5%, 2%, 30%). Kliknięcie wpisuje te 8 liczb oraz udziały edukacji (5%, 10%, 5%), żywności, zdrowia i wiary (po 5%), razem 12 liczb; karta zgodna we wszystkich ma oznaczenie „W użyciu”. Gdy żaden szablon się nie zgadza, widać „Własny”. Zalecane wartości są takie jak Wzrost.
- „Własny 1”–„Własny 3”: „Zapisz” zapisuje bieżące ustawienia w slocie, „Wczytaj” je przywraca (przechowywane w zapisie gry). Zapisywane są przełączniki i liczby, priorytetowa lokacja, lokacje do rozwoju i ich warunki, pominięte lokacje i rynki, prowincje morskie oznaczone „Najpierw” lub „Pominięte” oraz listy typów i towarów (starsze sloty nadal się wczytują i nie zmieniają ustawień, których nie zawierają). Nie są zapisywane budowle pominięte pojedynczo, to, kto decyduje o każdym miejscu w gabinecie, kultura i religia wybrane dla gabinetu ani to, które floty są powierzone.
- „Eksportuj” zapisuje slot poza zapisem gry (w pliku gry pin_collections.txt), a „Importuj” wczytuje go do slotu, także w innym zapisie. Eksportowane są liczby, przełączniki oraz listy typów i towarów. Nie są eksportowane miejsca (priorytetowa lokacja, lokacje do rozwoju, lokacja i rodzaj warunku zasięgu, pominięte lokacje i rynki, prowincje morskie oznaczone „Najpierw” lub „Pominięte”) ani nazwa slotu; wczytanie zachowuje twoje bieżące miejsca. Slot oznaczony „(bez list)” (z poprzedniej wersji) zachowuje twoje bieżące listy; „(bez list typów)” (zapisany przy innych typach budowli) wczytuje tylko listy towarów. To, co wyeksportowano, zostaje tam także po usunięciu moda; nie szkodzi.
- „Wyniki”: budowy rozpoczęte w tym miesiącu i dotąd wydane dukaty (w tym rozbudowy pozyskiwania surowców i drogi). Pod tym rozpoczęcia według zadań (projekty publiczne, kontrola, ulepszenia, urbanizacje, rynki, kanały, nabrzeża i mosty). Następnie dukaty wydane na budowę w ostatnich 12 miesiącach, z podziałem na dochodowe budowle i resztę, oraz ile te dochodowe budowle miały według szacunku z chwili rozpoczęcia dodawać miesięcznie do zysku i do Podstawy opodatkowania (szacunki, nie faktyczny zarobek; wyłączenie moda zaczyna liczenie od nowa).

### Budowle

*(wyłączenie zatrzymuje tylko daną pozycję; listy po prawej opisuje sekcja 13)*

- „Rozbudowa” działa zawsze (sekcja 3). „Nowe budowle” i „Pierwsza budowla na rynku” (wł.): sekcja 4. „Ulepszenia” (wł.): sekcja 8.
- „Inwestycje w kontrolę” (wł.) z ustawieniem „Inwestycje w Kontrolę: zwrot (lata)” (20; 5–100, co 5): sekcja 5. Czas zwrotu dotyczy kontroli, zwykłych dróg i przenoszenia rynków. Dla nowych rynków obowiązuje cały okres przy gotowych środkach lub połowa przy oszczędzaniu. Inne tryby dróg go pomijają.
- „Kanały i nabrzeża” (wł.) z „Mosty” (wył.), „Klasztory” (wł.) z „Wpływ religijny do zachowania” (0; 0–1000, co 10) oraz „Na miesiąc” w „Budowle publiczne” (1; 0–10): sekcja 8.
- „Metody produkcji” (wł.): sekcja 2. „Zamykanie i otwieranie”, „Subwencje” i „Niszczenie nadmiarowych poziomów” (wł.): sekcja 9.
- „Warunki budowy”: „Co budować” (Wszystko; Oznaczone): sekcja 3. „Ocena budów” (Codziennie; Co miesiąc, Po zakończeniu): sekcja 1. Sprawdza też po zakończeniu lub anulowaniu budowy budowli.
- „Najdłuższy zwrot (miesiące)” (60; 12–240, co 12): dłuższy buduje też budowle o dłuższym zwrocie. Automatyczne wydłużenie: sekcja 7.
- „Rozpoczęcia na rynek i miesiąc” (6; 1–20): liczą się rozbudowy, nowe budowle, budowle publiczne, pozyskiwanie surowców i ulepszenia.
- „Miesiące na awans” (24; 0–120, co 6): więcej: buduje też tam, gdzie bezrobotnych jeszcze brak. 0 liczy tylko dzisiejszych bezrobotnych.
- „Przestrzegaj limitu budowli” (wył.): sekcja 3.
- „Kolejność kandydatów”: wagi poniżej decydują, który z kandydatów, którzy przeszli, idzie pierwszy; dla zwykłych budowli zwrot i sprawdzenia bezpieczeństwa się nie zmieniają.
- „Wartość Zysku poza Skarbcem” (100%; 0–100%): 100%: kolejność według całego zysku budowli, 0%: tylko według dochodu trafiającego do Skarbca. Dla zwykłych budowli, pozyskiwania surowców i inwestycji w kontrolę wpływa tylko na kolejność; zwrot liczy się z całej wartości (sekcja 3). Dla budowli wzmacniających pozyskiwanie surowców dotyczy samej wartości.
- „Wartość kontroli” (70%; 0–100%): 100%: kolejność według wartości × kontroli, 0%: pomija kontrolę.
- „Wartość zmniejszania niedoborów” (0%; 0–100%), „Wartość zatrudnienia” (0%; 0–100%), „Równowaga materiałów i zapasów” (wył.): sekcja 3.

### Surowce

- „Co rozbudowywać” w „Rozbudowa pozyskiwania surowców” (wł.) (Tylko zaopatrzenie; Rozwój i żywność) oraz „Wzmacnianie pozyskiwania” (wył.): sekcja 8.
- „Według surowca”: gdy koło zębate surowca jest wyłączone, mod nie rozbudowuje jego pozyskiwania.

### Urbanizacja

- Awanse i trzy tryby dróg opisano w części 8, a sześć grup praw miejskich w części 11.
- Ustawienia „Awans na miasteczko i miasto”: „Urbanizuj od populacji” (5; 5–50, w tysiącach), „Urbanizuj od kontroli” (0%; 0–100%; przy 0% nie jest brana pod uwagę), „Wartość rzeki” (0,5; 0–3), „Wartość portu” (1; 0–4), „Zachowaj wartość surowców” (1; 0–3), „Blisko maksymalnej populacji” („Jak inne”; także „Później” i „Najpierw”), „Zachowaj surowce, których brakuje” (włączone), „Przywróć zalecane wartości” (przywraca tylko te wartości).

### Finanse

- Całość finansów (WYŁ.) · Zarządzanie kredytami (WŁ.) · Koszt dyplomacji / Pozostałe utrzymanie / Utrzymanie wojska  ·  „Przygotowanie do wojny” (wył.): gdy jest włączone, budowle wytwarzające towary, których używają twoje jednostki i których brakuje na rynku, mają wyższą pozycję (× 1,5), tak jak w czasie wojny, a utrzymanie wojska pozostaje na poziomach wojennych, także w czasie pokoju.
- „Dukaty do zachowania (miesiące przychodu)” (1; 0–24): sekcja 7. Więcej: zostaje więcej pieniędzy, mniej do wydania. „Minimum Dukatów do zachowania” (50; 50–10000): złoto do zachowania nigdy nie spada poniżej tej wartości.
- „Udział budżetu budowlanego” (10%; 5–50%, co 5%): limit ceny ulepszeń, kanałów i nabrzeży oraz miejsce na budowle publiczne i urbanizację (sekcja 7).
- „Wydawaj wcześnie przy deficycie (miesiące)” (0 = nigdy; 0–240, co 12): sekcja 7. Więcej budowli, ale dług przychodzi wcześniej i jest większy.
- „Buduj także przy długach” (wył.): włączone: nie stosuje zasad długu z sekcji 7 i buduje normalnie mimo pożyczek.
- „Udziały poza zyskiem”: „Drogi” (6%), „Rynki” (10%), „Urbanizacja” (10%), „Kontrola” (4%; każdy 0–50%, do 10% co 1%, wyżej co 5%), „Edukacja”, „Żywność”, „Zdrowie”, „Wiara” (po 5%; 0–30%) i „Limit kont” (60%; 30–90%), pozostałe co 5%: konta z sekcji 7. 0: nic nie odkłada. Gdy w grze jest Automatyzacja dworu, jest tu też „Dwór” (15%; 0–30%). Pod pierwszymi czterema widać odłożoną kwotę i cel, na co to jest (przycisk obok pokazuje lokację na mapie), ile to jeszcze potrwa i dlaczego nic nie jest odkładane lub zaczynane; miasteczka i miasta mają po jednym wierszu. Pod limitem jest suma udziałów odkładanych w tym miesiącu.

### Handel

- „Nowe rynki” i „Przenoszenie rynków” (Wyłączone; Pokaż zalecenia, Automatycznie): sekcja 6. „Handel na rynkach”, „Zlecenia handlowe” i „Cła eksportowe” (wł.): sekcja 9.
- Ustawienia „Zlecenia handlowe”: „Powierz temu modowi także moje własne zlecenia handlowe” (wł.): sekcja 9. „Importuj przed budowami moda” (wł.): zamawia materiały dla właśnie rozpoczętej budowli, zanim jej popyt dotrze na rynek. „Blokuj import brakujący budowom” (wył.): dopóki ich brakuje, inny handel nie wypiera tego importu.
- „Twórz też zlecenia handlowe eksportu” (wył.): tworzy też zlecenia eksportu towarów, których nadwyżka nie pochodzi z importu, a zapas pokrywa co najmniej 3 miesiące miejscowego popytu. Dotyczą ich „Najniższy zysk eksportu” (0,25; od −0,5 do 1), „Udział żywności do jej eksportu” (50%; 0–100%) i „Miesiące zapasu towarów wojennych” (6; 0–24).
- „Według towaru”: dla każdego towaru wybierasz „Cel cła” (każde kliknięcie go zmienia) i to, czy działa „Zlecenie” (tylko materiały budowlane). Kolumnę można zmieniać tylko wtedy, gdy włączona jest pozycja, która jej używa. Towary z wyłączonym „Eksport” nie wychodzą z twoich własnych rynków przez handel moda (między twoimi rynkami nadal się przemieszczają), a mod nie składa dla nich zleceń eksportu. „Import” działa tak samo dla towarów wchodzących na twoje własne rynki z innych rynków i dla zleceń importu.
- „Według rynku”: dla każdego rynku „Prowadzi” (kto prowadzi jego handel) oraz koła zębate „Handel” i „Przenoś”. Rynek z wyłączonym kołem jest pomijany w tej pozycji.

### Gabinet

[sekcja 15.](./cabinet)

### Obecność morska

[sekcja 16.](./navy)

### Lokacje

- „Rozwijaj najpierw”, „Lokacje do rozwoju” i „Rozwój według warunków”: sekcja 10.
- „Pominięte lokacje”: mod nie działa w lokacjach, które wybierzesz na mapie (budowa, pozyskiwanie surowców, drogi, rynki, urbanizacja, prawa miejskie, metody produkcji, zamykanie, praca gabinetu). Przy następnym miesięcznym przeglądzie otwiera tam zamknięte przez siebie budowle i kończy własne subwencje.

## 13. Ustawienia według typu i budowli oraz ostatni kandydaci

Trzy listy po prawej stronie strony „Budowle”.

- „Według typu”: typy budowli, które posiadasz. Filtr po nazwie, przyciskiem kategorii (tylko ta kategoria) i przez „Zmienione”. Koła zębate „Rozbud.”, „Nowe”, „Ulepsz.”, „Metody” i „Zamknij” pomijają typ w jednej pozycji naraz (kolumna jest widoczna, gdy jej pozycja jest włączona).
- „Budowa”, typy produkcyjne: „Automatycznie” → „Najpierw” → „Pominięte”. „Najpierw” rozbudowuje ten typ przed innymi kandydatami, którzy przeszli; „Pominięte” wyłącza ten typ z całej automatycznej budowy (rozbudowa, ulepszenia, nowe budowle). „Grupa” nadaje wszystkim typom tej samej kategorii ustawienia tego typu.
- Typy kontroli i infrastruktury (baliwowie i podobne): „Automatycznie” ⇔ „Pominięte”. Przy gubernatorach lokalnych i morskich zamiast przycisku jest „Ręcznie”: mod nigdy ich nie buduje.
- Typy publiczne (nieprodukcyjne): „Niedozwolone” → „Dozwolone” → „Priorytet” → „Pominięte” (domyślnie wszystkie Niedozwolone). Przy „Niedozwolone” konta edukacji, żywności, zdrowia i wiary (sekcja 7) nadal budują swoje typy; przy „Pominięte” one też nie. Sekcja 8. Ustawienia uzupełnień armii lub portów zezwalają też na pasujące budowle. Wykluczenia nadal obowiązują.
- „Zamykanie, subwencje i niszczenie” w „Według budowli” (gdy włączone jest „Zamykanie i otwieranie” lub „Niszczenie nadmiarowych poziomów”): twoje budowle ze stanem „Zamknięta”, „Subwencjonowana” lub „Nierentowna”. Z przyciskiem na „Pominięte” ten typ budowli w tej lokacji nie jest zamykany, otwierany, subwencjonowany ani niszczony. Mod otwiera ponownie zamkniętą przez siebie i cofa własną subwencję.
- „Pominięte budowle”: budowle pojedynczo wyłączone z automatycznej budowy. „Usuń” usuwa budowlę z tej listy i mod znów ją uwzględnia. „Pominięte typy tam, gdzie nie ma już budowli”: typy pominięte w lokacji, gdzie tej budowli już nie ma (nic tego typu się tam nie buduje); kliknij typ, aby znów był uwzględniany.
- „Ostatni kandydaci”: budowle z ostatniej decyzji i ich wynik. Są też budowle w trakcie budowy. Nowych typów w lokacji, pozyskiwania surowców, dróg, kanałów i innych prac tu nie ma. Przycisk w wierszu, „Automatycznie” ⇔ „Pominięte”, dotyczy tylko tego typu budowli w tej lokacji.
- Wyniki: Nie można budować (sprawdzenie gry) / Oczekiwanie na zapisy / Brak oczekiwanej wartości (wartość 0 lub mniej) / Zbyt długi zwrot / Brak towarów / Brak pracowników / Odłożone w tym miesiącu (przeszło, ale budżet, limit na rynek lub równoległe budowy nie zostawiły miejsca) / Rozpoczęto / W budowie / Limit budowli („Przestrzegaj limitu budowli” jest włączone lub lokacja jest na froncie).

## [Badania](./research)

Otwórz listę postępów, aby sprawdzić sugestię lub zlecić modowi aktualizację kolejki.
