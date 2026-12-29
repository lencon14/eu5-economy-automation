---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-ref-cond"
chapterGroup: "Dokumentacja techniczna"
chapterCode: "R1"
chapterLead: "Dokładne warunki, wzory, progi i przypadki szczególne"
refBadges: [{"cls": "is-cadence", "text": "Specyfikacja zweryfikowana w kodzie"}, {"cls": "is-on", "text": "Europa Universalis V 1.4"}, {"cls": "is-cadence", "text": "Obejmuje sekcje 1–16"}]
---

# Dokładne warunki, progi i wzory


Ta dokumentacja zawiera dokładne warunki, wzory, wartości domyślne, przerwy i wyjątki używane przez **Automatyzację gospodarki**, dzięki czemu możesz przewidzieć — lub sprawdzić — każdą decyzję moda.

::: tip Uwaga o wartościach zasad gry
Wartości takie jak utrzymanie wydajności handlowej, inflacja z mennictwa, współczynniki odległości dostępu do rynku czy skalowanie kosztu pozyskiwania surowców są odczytywane dynamicznie z aktywnych definicji gry podczas działania. Poniższe liczby dotyczą niezmienionego EU5 1.4; jeśli inny mod zmienia te definicje, Automatyzacja gospodarki dostosowuje się automatycznie.
:::

## 1. Częstotliwość, wyzwalacze i przejmowanie automatyzacji {#cadence}

<FlowChart kind="loop" />

### Harmonogram przeglądów

| Pętla | Częstotliwość | Co ocenia | Główny warunek |
| --- | --- | --- | --- |
| **Pełny przegląd miesięczny** | 1. dnia każdego miesiąca | Wszystkie włączone kroki (MP, budowle, pozyskiwanie surowców, kontrola, rynki, drogi, ulepszenia, urbanizacja, kanały/nabrzeża, budowle publiczne, cła, zlecenia handlowe, handel na rynkach, zamykanie/subwencje/niszczenie, finanse, kredyty, prawa miejskie, gabinet, flota) | Główny przełącznik `Buduj i ulepszaj automatycznie` jest **WŁ.** |
| **Przegląd budowy (dodatkowy)** | Codziennie (`bp_api_cadence_mode = 1`, dom.) / Po zakończeniu prac (`2`) / Tylko miesięcznie (`0`) | Tylko zwykłe zyskowne budowle (nigdy surowce/długoterminowe) | **Dni 2–20 (po 1.)**; `skarbiec ≥ rezerwa + typ._koszt` I `reszta_budżetu ≥ typ._koszt`. Również po anulowaniu. Od następnego miesiąca |
| **Metody produkcji** | Co tydzień (co 7 dni) + od razu po włączeniu | Działające własne budowle, gniazdo po gnieździe | Działa także w czasie długu i wojny |
| **Utrzymanie na starcie wojny** | Natychmiast (dzień wybuchu / dołączenia do wojny) | Mod zmienia koszty utrzymania wojsk tylko wtedy, gdy włączono „Całość finansów” i „Utrzymanie wojska”. Utrzymanie wojska skacze na ustawiony poziom **Wojna** | Podatki, mennictwo i koszt dworu nadal aktualizują się co miesiąc |

### Przejmowana automatyzacja gry

Każdy przegląd miesięczny (oraz natychmiast po przełączeniu opcji) wyłącza odpowiednią automatyzację gry, dopóki mod prowadzi dany krok:

| Ustawienie moda (WŁ.) | Wyłączana automatyzacja gry |
| --- | --- |
| Główny przełącznik (`Buduj i ulepszaj automatycznie`) | `Budowle`, `Automatyczny rozwój budowli` |
| `Rozbudowa pozyskiwania surowców` LUB `Co budować = Oznaczone` | `Pozyskiwanie surowców`, `Automatyczny rozwój pozyskiwania surowców` |
| `Metody produkcji` | `Metody produkcji` |
| `Zamykanie i otwieranie` | `Zamykaj i otwieraj budowle`, `Subwencjonuj budowle` |
| `Całość finansów` | `Saldo`, zautomatyzowane mennictwo, automatyzacja stawek opodatkowania stanów |
| `Zarządzanie kredytami` | `Zarządzanie kredytami` |
| `Cła eksportowe` | `Cła` |
| `Gabinet` (`Praca gabinetu` / `Obsadzanie wolnych miejsc`) | `Gabinet` (oraz `Członkowie gabinetu` przy obsadzaniu miejsc) |
| `Budowa okrętów` (w `Obecność morska`) | `Budowa floty` |
| `Admirałowie` (Obecność morska) | `Zastępowanie admirałów` i auto-szkolenie (wszystkie floty) |

### Tryb `Co budować = Oznaczone`

Ustawienie **Warunki budowy → Co budować** na `Oznaczone` (`bp_api_marked_only`) przełącza mod w ścisły tryb sterowany przez gracza:

| Aspekt | Zachowanie w trybie `Oznaczone` |
| --- | --- |
| **Co JEST budowane** | Tylko budowle i pozyskiwanie surowców oznaczone w grze jako **Automatyczny rozwój**. Oznaczenia są odczytywane podczas przeglądów; budowa rusza od następnego przeglądu |
| **Pomijane sprawdzenia** | Rentowność, okres zwrotu, niedobory nakładów i limit rozpoczęć na rynek są **ignorowane** |
| **Nadal wymagane** | `Złoto do zachowania`, pracownicy (+ okres awansu), budżet miesięczny oraz sprawdzenia budowy silnika gry |
| **Co jest ZATRZYMANE** | Nieoznaczone rozbudowy i nowe budowle, pierwsza budowla na rynku, kontrola (baliwowie), rynki, drogi, urbanizacja, ulepszenia, kanały/nabrzeża, budowle publiczne, niszczenie |
| **Konta celowe** | Przestają oszczędzać; odłożone wcześniej środki wracają do wolnych pieniędzy w Skarbcu |
| **Pozyskiwanie surowców** | Oznaczone pozyskiwanie surowców buduje mod nawet przy wyłączonej `Rozbudowa pozyskiwania surowców`; automatyzacje gry `Pozyskiwanie surowców` i `Automatyczny rozwój pozyskiwania surowców` pozostają WYŁ. |
| **Rozwijaj najpierw** | Wiejska lokacja priorytetowa **nie** czeka, aż stanie się miasteczkiem |
| **Systemy bez zmian** | Metody produkcji, handel, cła, zlecenia handlowe, zamykanie/otwieranie, finanse i automatyczne prawa miejskie działają zgodnie z ustawieniami |

### Zasady odwracalności

- Wyłączenie przełącznika lub całego moda przywraca **tylko** te automatyzacje gry, które wyłączył sam mod.
- **Cła eksportowe WYŁ.**: przywraca wartości sprzed zmiany moda (każda wartość inna niż `0` i limit ceł wraca do `0`).
- **Zamykanie i otwieranie WYŁ.**: natychmiast cofa subwencje moda i ponownie otwiera budowle zamknięte przez mod (ponawia co miesiąc, jeśli gra blokuje otwarcie).
- **Handel na rynkach WYŁ.**: oddaje rynki prowadzone przez mod automatyzacji gry z zachowaniem aktywnego handlu; rynki wyłączone ręcznie zostają wyłączone.
- **Skarbiec i dług**: gdy główny przełącznik jest WYŁ., mod niczego nie zaczyna i tylko kończy oddawanie przejętych elementów.

---

## 2. Metody produkcji {#production-methods}

<FlowChart kind="pm" />

Oceniane co tydzień dla każdej własnej działającej budowli (w tym na terytorium obcych krajów — można je wykluczyć tylko według typu). Zablokowane w grze metody **nie** są pomijane; typy wyklucza się w **Według typu → Metody**, a lokacje w **Pominięte lokacje**.

### Wzór progu przełączenia

Budowla z wieloma gniazdami metod jest oceniana gniazdo po gnieździe. Gniazdo przełącza się na `najlepsza_metoda` wtedy i tylko wtedy, gdy:

```text
najlepszy_zysk > obecny_zysk + max(0.02, 0.10 × max(|najlepszy_zysk|, |obecny_zysk|))
```

Budowle przynoszące obecnie `0` zysku też są sprawdzane i przełączają się, jeśli istnieje dochodowa metoda.

### Kontrola niedoboru nakładów

Nakład traktuje się jako **brakujący**, gdy na rynku spełnione są OBA warunki:

- Niedobór rynkowy **`> 5%`**
- Zapasy rynkowe **`< 12 miesięcy`** popytu (`bp_api_stock_months = 12`)

| Przypadek | Zasada |
| --- | --- |
| **Zwykła budowla** | Metody używające brakującego nakładu, którego obecna metoda jeszcze **nie** używa, są pomijane |
| **Wyjątek dla stojącej budowli** | Budowla stojąca z braku nakładów bez lepszej metody bez niedoboru może przejść na metodę z brakującym nakładem, o ile nie jest on **całkowicie wyczerpany** |
| **Brak tabeli niedoborów** | Zaraz po wczytaniu zapisu przełączenia czekają na utworzenie miesięcznej tabeli niedoborów |

### Ograniczenie tempa (pamięć 6 tabel)

Aby dziesiątki budowli nie przeszły naraz na ten sam rzadki nakład:

- Każdy nakład, którego brakowało w **którejkolwiek z ostatnich 6 miesięcznych tabel niedoborów**, jest ograniczany osobno dla `(rynek, towar)`.
- Między dwiema pierwszymi tabelami przełącza się najwyżej **1 budowla**.
- W kolejnych tabelach liczba przełączeń jest ograniczona do tylu, ile pokryje **nadwyżka podaży**.

---

## 3. Rozbudowa, nowe budowle i wzór rankingu {#buildings}

<FlowChart kind="buildings" />

### Kwalifikacja i warunki bezpieczeństwa rozbudowy

**Kandydat bazowy**: własna budowla produkcyjna, rentowna, z pełną obsadą, poniżej maksymalnego poziomu, bez budowy w toku, z **co najmniej 3 miesiącami** zapisów zysku.

**Oczekiwana wartość miesięczna**: obecny zysk na poziom pomniejszony o spadek zysku z ostatnich 3 miesięcy. (Podczas aktywnego długoterminowego wydłużenia zwrotu trend spadku zatrzymuje się po **8 kwartałach**.)

Aby rozpocząć 1 poziom, muszą być spełnione wszystkie poniższe warunki:

| Warunek | Dokładna reguła |
| --- | --- |
| **Zgoda silnika gry** | Gra pozwala budować; lokacja ma wolne miejsce na poziom, licząc budowy w toku |
| **Limit budowli** *(opcja, domyślnie WYŁ.)* | Łączne poziomy budowli z budowami w toku `≤ Wspierane poziomy budowli`. Nadmiarowe budowle nigdy nie są usuwane; ulepszenia zastępujące poziom, rynki, drogi i pozyskiwanie surowców działają bez zmian |
| **Zwrot** | Suma wartości przez `bazowe_miesiące_zwrotu + miesiące_wydłużenia` **`≥ cena`**. Zawsze używa **całego zysku** (bez obniżania przez `Wartość Zysku poza Skarbcem`) |
| **Nakłady** *(pomijane w trybie `Oznaczone`)* | Co najmniej jedna MP ma dość nakładów na rynku ORAZ żadna własna działająca budowla tego typu na tym rynku nie ma zerowego/ujemnego zysku z braku nakładów |
| **Materiały budowlane** | Czeka **tylko**, gdy materiału budowlanego brakuje na rynku **oraz** nie da się odczytać jego zapasów. Gdy zapasy są czytelne, budowa rusza (korzysta z zapasów) |
| **Pracownicy** | `bezrobotni + awansowani_w(miesiące_na_awans)` **`≥ obsada_nowego_poziomu`** (domyślnie `24` mies.; `0` sprawdza tylko dzisiejszych bezrobotnych) |
| **Budżet** | `cena ≤ Skarbiec - złoto_do_zachowania` ORAZ `cena ≤ pozostały_budżet_miesiąca` |
| **Limity rozpoczęć** | `≤ rozpoczęcia_na_rynek` (domyślnie `6`, zakres `1–20`), **1 na lokację**, **50 łącznie / mies.** |
| **Bezpieczeństwo lokacji** | Nadal własna i **nie leży na froncie wojny** (sekcja 5) |

### Wzór mnożników rankingu

Kandydaci, którzy przeszli warunki, ruszają w kolejności malejącej według wzoru:

```text
Rank = (Wartość / Cena)
     × CzynnikSkarbca
     × CzynnikKontroli
     × (1 + PremiaNiedoboru + PremiaZatrudnienia)
     × RozwijajNajpierw
     × TowaryWojenne
     × NasycenieKolejki
     × RzadkaKadra
     × RównowagaMateriałów
```

| Czynnik | Dokładna definicja i wartość domyślna |
| --- | --- |
| **CzynnikSkarbca** | `udział_skarbca + (1 - udział_skarbca) × waga_poza_skarbcem`, gdzie `udział_skarbca = (zysk × kontrola × stawka_lokacji) / zysk`. Domyślnie `waga_poza_skarbcem = 100%` (Wzrost), `70%` (Zrównoważony), `30%` (Ostrożny) |
| **CzynnikKontroli** | Ważony przez `Wartość kontroli` (domyślnie `70%`): przy `100%` mnoży przez `kontrolę`; przy `0%` ją pomija |
| **PremiaNiedoboru + PremiaZatrudnienia** | `1 + waga_niedoboru × udział_niedoboru_produktu + waga_zatrudnienia × (uprawnieni_bezrobotni / maks_uprawnieni_w_miesiącu)` (domyślnie po `0%`; sumowane) |
| **Rozwijaj najpierw / Lokacje do rozwoju** | `× 1.5` |
| **Towary wojenne** | `× 1.5` w czasie wojny **lub** przy włączonym `Przygotowanie do wojny`, dla budowli wytwarzających towary używane przez jednostki, których brakuje na rynku |
| **Nasycenie kolejki** | Miękka krzywa w tym samym rynku (`bp_diversity_effects.txt`, tylko kolejność): `scale = max(3, floor(liczba_lokacji_rynku × 0.02) + 1)`; `factor = max(0.4, scale / (scale + zakolejkowane_poziomy))`. Pierwszy projekt bez kolejki zachowuje `1.0` |
| **Rzadka kadra** | Obniża pozycję, gdy budowla zabrałaby rzadkich pracowników (tylko kolejność; warunki bezpieczeństwa bez zmian) |
| **Równowaga materiałów i zapasów** *(domyślnie WYŁ.)* | Podnosi rangę rentownych projektów dostarczających materiały budowlane pod presją; obniża dla nadmiernych zapasów i drogich rzadkich nakładów (tylko kolejność) |
| **Nadpisania ręczne** | Typy ustawione na **Najpierw** zawsze idą przed zwykłymi kandydatami. **Pominięte** typy, budowle i lokacje są usuwane przed rankingiem |

### Nowe budowle i pierwsza budowla na rynku

| Typ | Domyślnie | Reguła kandydata | Wzór wartości | Limit / przerwa |
| --- | --- | --- | --- | --- |
| **Sprawdzone typy (nowe budowle)** | WŁ. | Każda rentowna budowla z pełną obsadą i 3 mies. zapisów na rynku (nawet na maks. poziomie lub z wył. rozbudową) odblokowuje inne własne lokacje na **tym samym rynku** (najwyższa kontrola najpierw, gdy waga kontroli `> 0`) | `min(sprawdzony_zysk_na_poziom, oczekiwany_zysk_gry)` | Do **3 innych lokacji** na typ i rynek |
| **Pierwsza budowla na rynku** | WŁ. | Sprawdzony typ staje się kandydatem na **innym rynku**, gdzie masz **0** budowli tego typu (obce są dozwolone), tylko gdy brakuje produktu i wystarcza nakładów przy sprawdzonej MP | `0.5 × min(sprawdzony_zysk_na_poziom, oczekiwany_zysk_gry)` | **1 miejsce/typ**, **3/mies.** łącznie; **przerwa 3 mies.** po ukończeniu dla `(rynek, typ)` |

---

## 4. Surowce, drogi, ulepszenia, urbanizacja, kanały i konta publiczne {#extra-construction}

<FlowChart kind="urban" />

### Rozbudowa pozyskiwania surowców i budowle wzmacniające

- **Rozbudowa pozyskiwania surowców** (domyślnie WŁ., tryb `Tylko zaopatrzenie`; opcjonalnie `Rozwój i żywność`):
  - `Tylko zaopatrzenie`: rozbudowuje własne pozyskiwanie surowców dające nakład, którego brakuje budowlom na rynku, przy pełnej obsadzie i bezrobotnych włościanach.
  - `Rozwój i żywność`: uwzględnia też rentowne pozyskiwanie surowców i niedobory żywności.
  - Konkuruje o ten sam **budżet miesięczny, pracowników i limity rozpoczęć** co budowle. Koszt jest szacowany na podstawie żywych definicji (`GOODS_RGO_BASE_COST`, `GOODS_RGO_PRICE_SCALE`) z marginesem bezpieczeństwa.
- **Wzmacnianie pozyskiwania** (domyślnie WYŁ.): osobne inwestycje (np. tartaki) oceniane niezależnie od `Rozbudowa pozyskiwania surowców` według rzeczywistej produkcji pozyskiwania, pełnej obsady, utrzymania, podaży i czasu budowy.

### Drogi (domyślnie WŁ.)

Trzy tryby (`bp_api_road_mode`) oraz opcjonalna wymiana starszych dróg (`bp_api_road_upgrade`, domyślnie WŁ.):

- **Standard (`1`, domyślnie)**: jedna droga naraz; gdy droga moda się buduje, kolejna jest wybierana i odkładana.
  - Warunki: `market_access < 75%`, zysk własny `≥ 0.5`, sąsiad lądowy (bez cieśniny) z wyższym dostępem.
  - Czyta teren, typ drogi i prędkości propagacji wprost z aktywnych zasad gry (`bp_road_edge_cost`).
  - Zysk i kolejność: przyrost bliskości **`≥ 1`**, sortowane po `gain × lower_tax_base / distance`.
  - Zwrot i materiały: w ramach `Zwrot kontroli (lata)` (z przedłużeniem). Czeka gdy brakuje drewna/kamienia/piasku (`bp_api_road_goods_months = 0`). Bez stali obniża kolej.
  - Finansowanie: konto **Drogi** (przy `0`: `≥ 100` dukatów ponad rezerwę).
- **Najlepsze trasy (`2`)**: wszystkie drogi na najlepszych trasach Bliskości i Dostępu do rynku, bez badania zwrotu.
- **Pełna siatka (`3`)**: najpierw Najlepsze trasy, potem wszystkie pozostałe pary sąsiadów, bez badania zwrotu.
- **Limit miesięczny** (`bp_api_road_max`): dla Najlepszych tras / Pełnej siatki (dom. **`5`**, zakres **`1–50`**).

### Ulepszenia (domyślnie WŁ., maks. 1/miesiąc)

Najpierw najwyższy poziom; **bez oceny zysku**. Rusza tylko, gdy cena mieści się ponad `złotem_do_zachowania`, w udziale budżetu budowlanego i pozostałym budżecie miesiąca, a materiałów następnego typu nie brakuje. **Budowle obronne** (od Palisady do Zamku i dalej) ulepszane są **tylko przy włączonym `Przygotowanie do wojny`**.

### Urbanizacja — Miasteczko / Miasto / Megalopolis (dom. WŁ.)

Start maks. **1 lokacja / mies.**; równocześnie **`1 + floor(lokacje / 100)`** (maks. **`4`**, **`1`/prowincję**). Zatrzymana budowa (**6 mies.** lub **2×** czasu) nie zajmuje limitu. Kolejna lokacja wstrzymuje nowe budowle do **`24 mies.`**.

| Krok | Populacja | Uwagi |
| --- | --- | --- |
| Wieś → **Miasteczko** | **`5,000`** *(`5,000–50,000`; `Rozwijaj najpierw` zwolnione)* | Miasteczka+Miasta `< ceil(lokacje / 5)` (podwójnie przy śr. `≥ 40k`; `0` poniżej `10k`) |
| Miasteczko → **Miasto** | **`30,000`** *(dynamicznie jeśli inny mod obniży)* | Wg dostępu do rynku (`< 65%` później) |
| Miasto → **Megalopolis** | **`400,000`** | Tylko stolica jako Miasto w centrum rynku; czeka gdy żadne Miasteczko nie może awansować lub **1 rok** |

- **Kolejność Miasteczek**: wolne poziomy budowli minus tracone dukaty/mies. (`1` dukat = `1` poziom, waga surowców `1`) + rzeka (`0.5`) + Naturalny port (`1`); prowincje z deficytem żywności później. Domyślnie: `min_control = 0%`, `Blisko limitu` (`≥ 60%`) = `Jak inne`, `Chroń brakujące surowce` = WŁ.
- **Wykluczenia** *(`Rozwijaj najpierw` zwolnione)*: `złoto, srebro, konie, żelazo`; wójt; `< 1` poziom miejsca; strata netto; brakujący surowiec (zapas `< 12m`).
- **Żywność i materiały**: średnia **12 mies.** pokrywa stratę, zapas **`24 mies.`** Rynki ze szkłem, kamieniem i drewnem najpierw (po 1 przy braku).
- **Osobne konta Miasteczko i Miasto** (`wolny_skarbiec + konto`):

| Ranga | Próg oszczędności | Łączny próg gotówki |
| --- | --- | --- |
| Miasteczko | `max(700, 1.1 × last_cost)` *(mniej jeśli gra pozwala)* | `max(1,200, 1.1 × last_cost)` |
| Miasto | `max(2,500, 1.1 × last_cost)` | `max(4,400, 1.1 × last_cost)` |
| Megalopolis | `max(8,800, 1.1 × last_cost)` | `max(16,000, 1.1 × last_cost)` |

### Kanały, nabrzeża i mosty (kanały/nabrzeża WŁ., mosty WYŁ.; 1/miesiąc)

- **Kanał ze śluzą wodną**: miasto o `rozwoju ≥ 20` nad rzeką, jeziorem lub morzem.
- **Nabrzeże**: nadmorskie miasteczko (ranking według odległości do stolicy, dostępu do rynku i jakości portu).
- **Mosty** (dom. WYŁ.): na rzekach z drogą po włączeniu.
- **Priorytet i kadra**: pierwszeństwo gdy pracownicy i krótsze trasy pokryją koszt oraz utrzymanie. Bez perspektyw na załogę najpierw idzie obsadzony projekt.

### Konta budowli publicznych i ręczne budowle publiczne

Dokładne wzory oceny lokacji (`bp_np_stage_order`):

| Konto (domyślny udział) | Wzór celu |
| --- | --- |
| **Edukacja** (`5%`; Zrównoważony `10%`) | `populacja × clamp((100 - piśmienność) / 100, 0.1, 1.0) × wielkość_efektu` |
| **Produkcja żywności** (`5%`) | `populacja × (1 + clamp((|konsumpcja| - produkcja) / max(|konsumpcja|, 0.001), 0, 1)) × wielkość_efektu` |
| **Magazynowanie żywności** (`5%`) | `populacja × (1.5 jeśli procent_żywności_prowincji ≥ 80%, inaczej 1.0)` |
| **Zdrowie** (`5%`) | `populacja × wielkość_efektu × (2.0 jeśli panuje_choroba, inaczej 1.0)` |
| **Wiara** (`5%`) | `populacja × waga_innowierców × wielkość_efektu`, gdzie wagi to `0.875` (`<25%` państwowej), `0.625` (`<50%`), `0.375` (`<75%`), `0.17` (`<90%`), `0.05` (`<99%`), `0.01` (`≥99%`). Wymaga `has_any_convertable_pops` |

- Budowle opłacane z kont **nie** liczą się do limitu `Budowle publiczne: Na miesiąc` (domyślnie `1`, zakres `0–10`) i działają nawet przy `Na miesiąc = 0`.
- Ustawienie typu na `Pominięte` blokuje zarówno budowle ręczne, jak i finansowane z kont.
- **Klasztory** (prawosławne / miafizyckie): opłacane wpływem religijnym przy zachowaniu `≥ wpływ_do_zachowania`, 1 naraz, wliczają się do `Na miesiąc`.
- **Buduj pod siłę ludzką** (`bp_rf_army`, dom. WYŁ.): tryb auto liczy z bazy podatkowej i kosztów nawet przy `0` wojsk regularnych. **Mnożnik** (`bp_rf_factor`, `0–3×`, dom. `1×`; `0×` = obecna armia). Jawna **liczba wojsk** (`bp_rf_target`, `0–5,000,000`) zastępuje auto. Rozważane po **2 mies.** niedoboru; rekrutacja pozostaje ręczna.
---

## 5. Skarbiec, budżet miesięczny, konta celowe, długi i wojna {#finances}

<FlowChart kind="budget" />

<FlowChartOps kind="debt-war" />

### Złoto do zachowania i budżet miesięczny

```text
złoto_do_zachowania = max(
  reserve_min [domyślnie 50],
  przychód_miesięczny × reserve_months [domyślnie 1],
  50 + deficyt_poprzedniego_miesiąca (jeśli był ujemny)
)

budżet_miesięczny = nowe_wpływy_do_skarbca (bez jednorazowych > 2× zwykłe)
                  + 0.10 × stare_wolne_środki (ponad rezerwę i konta)
                  - wpłaty_na_konta_podstaw
```

Niewykorzystany budżet miesięczny przechodzi na kolejny miesiąc maksymalnie do wysokości **1 typowego kosztu budowy**.

### Konta celowe

Każdy cel odkłada na własne konto bez pożyczek między kontami. Niewykorzystane udziały zostają w zwykłym budżecie. Środki wracają do skarbca po wyłączeniu lub po **`24 mies.`** bez celu. Pauza przy deficycie, spadku skarbca, bankructwie, dużym długu lub wojnie poniżej rezerwy (połowa przy nadwyżce `< 5%`).

| Konto | Wzrost / Zrównoważony / Ostrożny (`0–50%`) | Limit | Uwagi |
| --- | --- | --- | --- |
| **Drogi** | `6%` / `5%` / `3%` | `1.05 ×` następna | Niezależne konto |
| **Rynki** | `10%` / `7%` / `5%` | `1.05 ×` następny | Nowe rynki i Przenosiny |
| **Urbanizacja** | `10%` / `7%` / `5%` | `1.05 ×` następny | Podział **`3 : 1`** (Miasteczko : Miasto) |
| **Kontrola** | `4%` / `3%` / `2%` | `1.05 ×` wójt | Niezależne konto |
| **Edukacja / Żywność / Zdrowie / Wiara** | po `5%` (`0–30%`; Eduk. Zrów. `10%`) | `1.05 ×` kolejny | Mniej przy napięciu; `0` w kryzysie |
| **Dwór** *(z Court Automation)* | `15%` (`0–30%`) | `1.05 × cau_api_court_want + 1` | Tylko gdy mod prosi o środki |

- **Łączny limit (`bp_api_frame_cap`)**: dom. **`60%`** (`30–90%`). Liczą się tylko konta oszczędzające w tym miesiącu; powyżej redukcja `cap / sum`.
- **Bez limitu czasu**: każde konto oszczędza do `1.05×` celu.

### Wydłużenie inwestycji długoterminowych

Wydłuża miesiące zwrotu budowli o `+ext` (a lata zwrotu kontroli i rynków o `+ext / 12`), maksymalnie do **`+180 miesięcy`** (`+15 lat`):

| Warunek | Wpływ na wydłużenie |
| --- | --- |
| `rok < 1800` ORAZ `brak pożyczek` ORAZ `saldo ≥ 0` ORAZ `śr. 3 mies. ≥ 0` ORAZ `typowy_koszt ≤ 1 mies. przychodu` ORAZ `Skarbiec > rezerwa + typowy_koszt` | **`+12 mies. / miesiąc`** (maks. `180`) |
| Istnieje jakakolwiek pożyczka | **Reset do `0`** |
| Dokładnie jedno z sald (bieżące / średnia 3 mies.) jest ujemne | **Bez zmian** |
| Oba salda (bieżące i średnia 3 mies.) są ujemne | **Spadek o `-12` do `-36 mies.`** |
| `rok ≥ 1800` LUB za mało pieniędzy w Skarbcu | **Zmniejszenie o połowę** |

### Wydawaj wcześnie przy deficycie *(domyślnie `0` = wył.)*

Gdy wartość jest `> 0`, `saldo < 0`, a Skarbiec osiągnie `0` w ciągu tylu miesięcy: `złoto_do_zachowania` spada do **1 miesiąca wydatków**, a zwrot rośnie do **co najmniej `120 miesięcy`**.

### Progi długu *(gdy `Buduj także przy długach` jest WYŁ.)*

| Stan | Zachowanie |
| --- | --- |
| `saldo > 0` ORAZ `dług ≤ 12 × nadwyżka_miesięczna` | Kwota długu jest doliczana do `złota_do_zachowania` (pożyczone złoto nie jest wydawane). Zwrot ograniczony do **`36 miesięcy`**. Ruszają tylko zwykłe budowle i pozyskiwanie surowców |
| `dług > 12 × nadwyżka_miesięczna` LUB `(dług > 0 ORAZ saldo ≤ 0)` | **Wszystkie nowe budowy wstrzymane**. Metody produkcji przełączają się nadal |
| **Zarządzanie kredytami WŁ.** | Obligacje państwowe **nie** liczą się do wstrzymania długu; zamiast tego ich kwota trafia do `złota_do_zachowania` |

### Zasady wojenne

- **Minimalna rezerwa wojenna**: `1.5 × (utrzymanie armii + floty + fortów + najemników) + 6 × deficyt_miesięczny`. Jeśli nie da się jeszcze odczytać utrzymania, żadna budowa nie rusza.
- **Front**: własne lokacje w odległości **do 50** od granicy wroga LUB własne lokacje oblegane/okupowane i ich bezpośredni sąsiedzi. Na froncie nie powstają budowle, pozyskiwanie surowców, ulepszenia, urbanizacja, rynki, kontrola ani drogi.

---

## 6. Handel, cła eksportowe, działanie budowli, finanse i kredyty {#trade-and-balance}

<FlowChartOps kind="trade-ops" />

<FlowChartOps kind="balance" />

### Cła eksportowe (WŁ., co miesiąc)

Ustawia cło eksportowe każdego towaru na `0` lub krajowy limit ceł (`max_tariff`):

| Cel cła | Kiedy nakładany jest limit | Przypisanie domyślne |
| --- | --- | --- |
| `Budowa` | Niedobór na własnym rynku LUB używany do budowy przy zapasach `< 3` mies. popytu | Materiały budowlane |
| `Dochód z ceł` | Popyt eksportowy ≥ `1` na co najmniej jednym własnym rynku | Pozostałe towary |
| `Dochód z ceł` | Towar eksportowany z własnego rynku | Pozostałe towary |
| `Pominięte` | Nigdy nieruszany przez mod | Tylko ręczny wybór |

### Zlecenia handlowe (WŁ., co miesiąc)

- **Zlecenia importu**: materiał budowlany, którego brakuje bez importu, zapasy `< 1` mies. popytu. Maks. **2 nowe zlecenia/przebieg**. Wydajność zmienia się o **±1/miesiąc**. Anulowane po **2 kolejnych przebiegach** bez niedoboru lub bez handlu (przerwa **180 dni** po braku handlu).
- **Importuj przed budowami moda** (domyślnie WŁ.): rozpoczęte budowle oznaczają swoje materiały na **60 dni**; traktowane jako brakujące przy `zapas < max(5, 3 × popyt)` i `podaż_lokalna < 1.1 × popyt + 1`.
- **Domyślny min. zysk**: przy samym tym modzie `bp_defines.txt` ustawia **`0`** (gra `0.25`) dla nowych zleceń; inny mod może to zmienić.
- **Zlecenia eksportu** (domyślnie WYŁ.): nadwyżka `> max(1, 0.1 × popyt)`, zapasy `≥ 3` mies., wolna wydajność kupiecka `≥ 1`, maks. **2/miesiąc**. Minimalny zysk `0.25` (2 kolejne braki → zmniejsz o `1` lub anuluj + przerwa `180 dni`). Próg żywności: zapasy `≥ 50%` i nieujemne saldo (anuluje przy `< 25%`). Próg towarów wojennych w wojnie: zapasy `≥ 6` mies.

### Handel na rynkach (WŁ., co miesiąc)

Obejmuje własne rynki, rynek stolicy i każdy rynek, gdzie masz **`≥ 0.1` wydajności handlowej** (także rynki z ośrodkiem handlowym w innych krajach):

- Do **3 importów niedoborowych/mies./rynek** (budowa, budowle, społeczności).
- Reszta wydajności realizuje zyskowny arbitraż; stratny handel jest anulowany.
- Własne zlecenia handlowe gracza nie są ruszane.
- Brak nowego/rosnącego handlu z rynkami, których ośrodek należy do kraju w wojnie z tobą, nakładającego embargo lub izolowanego (wyjątek: rynek stolicy).

### Zamykanie/otwieranie, subwencje i niszczenie (WŁ., co miesiąc)

| Krok | Dokładny warunek | Limit |
| --- | --- | --- |
| **Zamykanie** | 3 kolejne miesiące strat, brak niedoboru produktu, nie jest nakładem 1 stopień przed brakującym towarem, brak aktywnej subwencji, brak niezbędnego efektu lokalnego | Do **3 budowli / mies.** |
| **Otwieranie** | Zamknięta `≥ 3` mies. ORAZ (niedobór produktu lub towaru 1 stopień dalej, ALBO budowla nie produkuje towaru) | Dotyczy też zamkniętych przez gracza |
| **Subwencje** *(wymagają włączonego `Zamykanie i otwieranie`)* | Stale stratna, niedobór produktu (lub 1 stopień dalej), nakłady wystarczające. Nowe subwencje tylko do łącznego limitu `≤ 25%` nadwyżki miesięcznej (brak w miesiącu deficytu). Kończą się po zaniku niedoboru, osiągnięciu zysku przy pełnej obsadzie lub w miesiącu deficytu | Sprawdzane globalnie (w tym subwencje gracza) |
| **Niszczenie** | Powyżej obecnego limitu lokacji ORAZ (3 mies. strat LUB `≥ 3 mies.` zamknięta). **Nigdy podczas wojny** | **1 poziom / mies.** |

### Całość finansów (WYŁ.) · Zarządzanie kredytami (WŁ.)

Włącz, aby powierzyć modowi podatki, bicie monet i utrzymanie. Dotychczasowe zapisy zachowają swoje ustawienia. Zaciąganie i spłata pożyczek mają osobne ustawienie. Wyłączenie koła zębatego przywraca automatyzację gry, którą wyłączył mod. Możesz też wybrać sterowanie ręczne. Otwarcie ustawień we wcześniejszej wersji mogło już zapisać wybór. Wybierz pozycje przed włączeniem opcji „Całość finansów”. Przy przekazaniu kontroli wybrane pozycje mogą zmienić się natychmiast. Wyłączenie wiersza pozostawia ostatnią wartość.

| Dźwignia | Dokładna zasada |
| --- | --- |
| **Podatki stanów** | Początkowe cele zadowolenia to 50% zwykle i 40% przy oszczędzaniu. Można je ustawić dla każdego stanu. Z ochroną działa początkowe minimum 25%, nawet przy dużym długu. Krok wynosi 5% maksimum. Cel przy cięciach nie przekracza zwykłego celu. Zaznacz stan, aby ustawić jego cele. Reszta używa wspólnych wartości. Przy oszczędzaniu działa niższa z nich. Margines odbudowy 2% Podczas odbudowy dodaj ten margines do obecnego poziomu aż do celu. Minimum ma pierwszeństwo. Cel przy dużym długu 0% Wspólny dla wszystkich stanów, gdy dług przekracza 10-krotność podstawy opodatkowania. Nadal działa chronione minimum. Limit podwyżki przy dużym długu 100% |
| **Mennictwo** | `+1%`, dopóki inflacja z mennictwa `≤ dozwolony_limit` (domyślnie **`0%` / mies.**, zakres `0–0.5%`). Przy przekroczeniu: natychmiastowy spadek o nadmiar (`≥ 1%`) i blokada **1 rok** |
| **Koszt dworu** | Comiesięczna korekta dąży do 60 pkt siły rządu. Uwzględnia zmianę bez kosztu dworu i pokrywa 50% różnicy. Nadal dostępne są progi 55–65. Przy trwałym deficycie cel domyślnie spada o 5 punktów. Minimum wynosi domyślnie 50, z wyjątkiem spójności plemienia. W krajach z wyłączonym opodatkowaniem wydatki dworskie nie działają. |
| **Utrzymanie wojska** | Pokój 50% · Gotowość 75% · Wojna 100% · Zaznaczone pozycje stosują stawki na czas pokoju, alarmu lub wojny. Przy przygotowaniach obowiązują stawki wojenne. Warunki alarmu · Sąsiedni rywal, Wrogi sąsiad, Wróg lub rywal za jednym akwenem Zagrożenie lądowe dotyczy armii i fortów, morskie floty. Po wyłączeniu oba dotyczą wszystkich trzech. Gdy rywal lub wrogi sąsiad wywoła alarm lądowy, zaalarmuj także flotę, jeśli oba kraje mają porty, nawet nad różnymi morzami. W przeciwnym razie obowiązują stawki armii, nawet przy ręcznym sterowaniu. Aby zachować ręcznie ustawioną stawkę po przystąpieniu do wojny, odznacz wydatek w modzie. Gdy automatyzacja budżetu w grze jest wyłączona, otwórz okno gospodarki i wyłącz też automatyczną podwyżkę po przystąpieniu do wojny dla każdej wybranej pozycji (Utrzymanie armii, Utrzymanie floty, Utrzymanie fortów). W pokoju minimum obejmuje patrole, naprawy na potrzeby patroli i dostępne siły w trybie bezpośrednim. Mod musi zarządzać stawką floty. Wyższa stawka ma pierwszeństwo. Podczas przygotowań i wojny stawka wojenna zastępuje minimum patrolu, nawet gdy jest niższa. |
| **Koszt dyplomacji** | Mod wybiera najwyższą stawkę wymaganą przez wybrane cele. Cel 0 wyłącza daną ochronę. Aby ustalać stawkę ręcznie, wyłącz to koło zębate. Obniżka może zmniejszyć zapas dyplomatów przy następnym odnowieniu. Przy celu 0% wysyłane jest 0,1%. Sprawdza każdego bezpośredniego poddanego. Poniżej 50 wpłaty mogą spaść. Cel oszczędnościowy nie przekracza zwykłego. Lojalność poddanego 55 / 50 · Rezerwa dyplomatów 1 · Miesięczni dyplomaci 0.10 · Przyrost miesięczny przy niedoborze 0.20 · Minimum podczas aneksji 50% · Obniżka do 20 pkt |
| **Pozostałe utrzymanie** | Kultura 0%, żywność i utrzymanie budynków 100%, kolonizacja i eksploracja 100% (50% przy oszczędzaniu). |
| **Zarządzanie kredytami** | Tryb automatyczny pożycza, gdy **OBA** (ostatni miesiąc i średnia 12 mies.) są ujemne ORAZ `Skarbiec < 2 × min(|ost|, |śr|)` (wyjątek: pojedynczy deficyt, jeśli drugi przekroczyłby limit pożyczek od stanów). Bierze pożyczkę od stanów, jeśli wystarczy 1, inaczej obligacje (maks. **`3 / mies.`**). Spłaca **1 najdroższą dostępną obligację/mies.** w miesiącach bez deficytu |

Aby ręcznie ustalać „Koszt dyplomacji”, wyłącz koło zębate tej pozycji przed włączeniem opcji „Całość finansów”. Następnie ustaw suwak w grze. Opcja „Pozostałe utrzymanie” osobno reguluje pięć pozostałych wydatków.

**Koszt dyplomacji** · Próg środków × baza podatkowa 1.5 · Oszczędzaj poniżej tej wielokrotności bazy podatkowej. W czasie wojny próg jest podwójny. · Oszczędzaj także przy pożyczkach, katastrofach, ujemnej stabilności, sile rządu poniżej 0,55 lub niskich środkach. Mod nadal sprawdza rezerwę i deficyt. · Limit na lojalność przy cięciach 50% · Zwiększaj na lojalność przy niedoborze · Domyślnie wyłączone. Przy dużym długu, stałym deficycie lub spadku poniżej rezerwy moda włącz tę opcję, aby sama lojalność mogła zwiększyć wydatki. · Gdy pełne wydatki wystarczą, ale limit nie, płać do limitu. Po wyłączeniu pomija cel, jeśli nie można osiągnąć nawet 50. Ochrona wpłat nadal może działać. · Po spadku poniżej progu przed powrotem wymagaj dodatkowo tej wielokrotności bazy podatkowej. Domyślnie 1,50 na wejściu i 1,75 na wyjściu, w wojnie dwa razy więcej. Zero oznacza jeden próg. · Miesiące rezerwy przy powrocie 24 · Po niedoborze utrzymuj oszczędności, aż wystarczy środków na podwyżkę przez tyle miesięcy bez przekroczenia progów rezerwy i trwałego deficytu. Zero wyłącza sprawdzanie.

Jeśli podstawowy limit wynosi 4 dyplomatów, a pełne finansowanie dodaje 3, utrzymanie 5 wymaga 34% (limit 5,02). Inne cele mogą wymagać więcej. Wyższy limit nie daje od razu nowych dyplomatów.

---

## 7. Kontrola, nowe rynki, przenoszenie, lokacje priorytetowe i prawa miejskie {#territory}

<FlowChartOps kind="markets" />

### Kontrola — baliwowie (WŁ., maks. 1/miesiąc)

```text
dodana_podstawa = min(1 - maks_kontrola, max(0, bliskość_źródła - bliskość) × 0.0075 + bonus_kontroli) × potencjalna_podstawa
wartość         = dodana_podstawa - utrzymanie
```

- Utrzymanie musi wynosić **`≤ 50%`** miesięcznej nadwyżki.
- Zwrot musi mieścić się w `Inwestycje w Kontrolę: zwrot (lata)` (domyślnie **`20`**, zakres `5–100`, plus `wydłużenie / 12`).
- **Gubernatorzy lokalni i morscy** są **zawsze ręczni** (nigdy nie planowani ani nie budowani przez mod; istniejący liczą się w obliczeniach kontroli, dróg i rynków).

### Nowe rynki i przenoszenie rynków (domyślnie oba WYŁ.)

Oba mają przełącznik 3-stanowy: `Wyłączone` / `Pokaż zalecenia` / `Automatycznie`.

| Funkcja | Kandydat i kwalifikacja | Koszt i zwrot | Przerwy i bezpieczeństwo |
| --- | --- | --- | --- |
| **Nowy rynek** | Obsługuje regiony z `DR < 50%`. Ocenia do **8 miejsc** (miasteczko/miasto lub `DR < 25%`, bez traktatu atrakcyjności rynku). Zyskuje **`≥ 6` lokacji** i pokonuje błąd szacunku | Szac. `(250 + 5 × przychód_mies.) × (1 + inflacja) × max(0.10, DR)`. Przy oszczędzaniu: zwrot w **`0.5 × lata_zwrotu_kontroli`** (pełne lata, gdy gotówka już jest) | Maks. **1/rok**. **5-letnia** przerwa na miejsce (uchylana przy spadku DR z `≥25%` na `<25%`). Blokada przy rebelii `> 50%` i `≥ 10%` pop. lub na froncie |
| **Przenoszenie rynku** | Ocenia własne rynki po kolei (2–4 mies. każdy). Przenosi ośrodek do najlepszego własnego miasteczka/miasta maksymalizującego podstawa × kontrola × DR, zostawiając **`≥ 6` lokacji** | `800 × (1 + inflacja)` odkładane na koncie rynków (`2×` koszt ponad rezerwę przy udziale podstaw = `0`). Musi spłacić cenę + utracone budowle w `lata_zwrotu_kontroli` | Rynek stolicy **nigdy** nie przenoszony. **5-letnia** blokada po utworzeniu/przeniesieniu. **1-roczna** globalna przerwa między dowolnym założeniem a przeniesieniem |

Gdy oba są na `Automatycznie`, oszczędza najpierw opcja o wyższym przychodzie do ceny (bez limitu 36 mies.), także w roku oczekiwania. Oszczędzając na nowy rynek, mod dalej bada inne obszary. Przeniesienie obejmujące obszar ma pierwszeństwo.

### Rozwijaj najpierw i lokacje do rozwoju

- Rezerwują po **1 miejscu/miesiąc** dla nowych budowli, baliwów i budowli publicznych oraz dają mnożnik **`× 1.5`** do rankingu (progi zwrotu bez zmian).
- Wiejska lokacja `Rozwijaj najpierw` nie buduje nic innego, dopóki nie zostanie miasteczkiem (chyba że tryb `Oznaczone` lub dług).
- Wstrzymywane (oznaczenia zostają), gdy rebelia powyżej **`50%` postępu** ma poparcie **`≥ 10%`** lokalnej populacji.

### Prawa miejskie (6 niezależnych grup)

**Przemysł**, **Rynki**, **Surowce**, **Żywność** i **Edukacja** mają `Auto` / `Propozycje` / `Wył.`; **Porty** ma `Propozycje` / `Wył.`. Na start tylko **Przemysł** jest `Auto`. Przestrzegają wpływów (`≥ 95`), praw, miejsc i rezerwy stolicy, nigdy nie cofają praw i dzielą roczny limit **`1–4`** (dom. **`1`**). Ręczne nadania nie zużywają limitu.

---

## 8. Gabinet i obecność morska {#optional-systems}

<FlowChartOps kind="cabinet" />

### Gabinet *(dom. WYŁ., do 20 z 81 działań, maks. 12 delegowanych miejsc)*

Delegować można tylko **12 pierwszych miejsc** (13+ pozostają ręczne).

Domyślna kolejność 17 działań (`bp_cab_s1`–`bp_cab_s17`, koczownicy bez 67):

| Nr | Działanie | Start | Stop | Pilne od | Domyślne miejsca |
| --- | --- | --- | --- | --- | --- |
| 1 | Wzmocnienie rządu | `< 52` *(plem. `< 36`)* | `56` *(plem. `44`)* | `30` *(plem. `20`)* | — |
| 2 | Stabilizacja kraju | `< 0` | `2` | `-25` | — |
| 3 | Wsparcie w odbudowie | Dobrobyt `≤ -10%` | `0%` | — | `2` |
| 4 | Obława na buntowników | Postęp `≥ 50%` | `40%` | `≥ 75%` *(bez przerwy)* | — |
| 5 | Obłaskawienie stanu | Satysfakcja `< 45%` | `50%` | — | — |
| 6 | Integracja prowincji | Podbita prowincja | Zintegrowana | — | `10` |
| 7 | Zwiększenie kontroli prowincji | `maks - kontrola ≥ 10%` | Osiąga maks. | — | `1` *(kraj)* |
| 8 | Plemienni – zasiedlenie | `≥ 1000` plemiennych | `< 500` | — | — |
| 9 | Zasymiluj społeczności do naszej kultury | Prowincja niegłówna | Główna *(lub `95%`)* | — | `1` |
| 10 | Nawrócenie prowincji | Poniżej celu | `95%` | — | `2` |
| 11 | Zmniejsz wyczerpanie wojenne | `3` wojna / `6` pokój | `< 2` | `8` | — |
| 12 | Zmniejszenie inflacji | `≥ 2%` | `1%` | — | — |
| 13 | Rozwianie obaw | Dostępne | — | — | — |
| 14 | Promocja instytucji | Prowincja wymaga instytucji | — | — | — |
| 15 | Zachęta do urbanizacji | Uprawnione miasteczko/prowincja | — | — | — |
| 16 | Przedsięwzięcia dyplomatyczne | Dostępne | — | — | — |
| 17 | Rozwój prowincji | Priorytetowe / najcenniejsze | — | — | `10` |

- **Przydział**: najpierw przypisuje po 1 miejscu na każde aktywne zadanie od góry, zanim przyzna drugie. Progi pilne wyprzedzają kolejność.
- **Przerwa po braku postępu**: `Wzmocnienie rządu`, `Stabilizacja kraju`, `Obława na buntowników`, `Zmniejsz wyczerpanie wojenne` i `Zmniejszenie inflacji` odpoczywają **1 rok**, jeśli po roku nie było poprawy (uchylane przy progu pilnym lub buncie `≥ 75%`).
- **Zasada podatkowa dla `Obłaskawienie stanu`**: gdy podatki ustala mod, obłaskawia tylko stany, które pozostają `< 25%` satysfakcji nawet przy najniższym podatku.
- **Zachęta do migracji (`by_32`)**: domyślnie przyciąga do miasteczka najbliższego `30 tys.` dla miasta (5 lat przerwy przy zastoju lub braku kwalifikacji); tryb opcjonalny przyciąga tam, gdzie jest najwięcej wolnego miejsca.
- **Obsadzanie wolnych miejsc (WŁ.)**: wybiera najlepszą dostępną postać według odpowiedniej zdolności + efektywności gabinetu + cech. Zatrudnia dworzanina przy WP `≥ 30` (maks. 1/miesiąc). Opcjonalnie **Preferuj postacie Korony** (WYŁ.).

### Obecność morska *(dom. WYŁ., tylko powierzone floty)*

<FlowChartOps kind="navy" />

- **Tryb patrolu**: **Patrol floty** (dom.) wysyła floty na morze. **Bezpośrednio** (`bp_nv_direct`) trzyma je we własnych portach — co miesiąc naprawione okręty dodają obecność bez ruchu i dzielenia.
- **Patrolowane morza**: **Tylko morza z zyskiem** (dom.) porównuje zysk z kosztem. **Wszystkie morza w zasięgu** (`bp_nv_all_seas`) podnosi każde niewykluczone morze do celu (próg wyjścia ~`90` dla patrolu; wybrany cel dla trybu Bezpośrednio).
- **Cel**: `90` w horyzoncie **60 miesięcy**.
- **Wzburzone morza**: pomijane bez `Priorytetu` (`Tylko spokojne`).
- **Podział uszkodzonych (Patrol floty)**: oddziela przy okręcie `< 50%` LUB średniej `< 90%` (`0%` wyłącza). Na wzburzone wypływa w połowie miesiąca.
- **Automatyczne okna**: Patrol floty i Budowa okrętów otwierają na chwilę Cele lub rekrutację. Odświeżanie okresowe czeka w pauzie (Miesięcznie / Rocznie / Wył.); po zmianie ustawień może ruszyć po zamknięciu paneli. Ręczne otwarcie rekrutacji wstrzymuje zamówienia do następnej konfiguracji auto.
- **Admirałowie**: Dyplomacja + szybkość, koszt i naprawa. Władca i następca wykluczeni domyślnie. Opcjonalna coroczna wymiana (`20`, `10–50`). Wstrzymuje **Zastępowanie admirałów** i auto-szkolenie gry.
- **Ulepszenia i porty**: `Ulepszenia` (WYŁ.) pojedynczo w pokoju. **`Priorytet portów i marynarzy`** (WYŁ.) maks. 1 port/mies.; **`Planowane okręty`** (`bp_rf_sea_share`, dom. `100%`; `0%` = tylko następny).
- **Budowa i limity**: **`Lekkie 100 / Galery 0 / Ciężkie 0`** (galery opcjonalnie; bez transportowców). **`50%`** przyrostu, **`50%`** rezerwy, **`100%`** min. utrzymania floty. Wojna lub `Przygotowania` wstrzymują wszystko. Mod zmienia koszty utrzymania wojsk tylko wtedy, gdy włączono „Całość finansów” i „Utrzymanie wojska”.

---

## Aktywne stałe kodu i wagi oceny {#live-constants}

Wyodrębniono bezpośrednio z aktywnego kodu MOD-a.

| Parametr | Wartość | Źródło |
| --- | --- | --- |
| `bp_api_version` — API | **`6`** | `bp_api_values.txt:4` |
| `bp_api_road_share` — Urbanizacja | **`6%`** | `bp_share_effects.txt:17` |
| `bp_api_market_share` — Rynek | **`10%`** | `bp_share_effects.txt:17` |
| `bp_api_urban_share` — Urbanizacja | **`10%`** | `bp_share_effects.txt:17` |
| `bp_api_control_share` — Kontrola | **`4%`** | `bp_share_effects.txt:17` |
| `bp_urb_min_pop` — Urbanizacja (min.) | **`5`** | `bp_cycle_effects.txt:540` |
| `bp_urb_w_river` — Urbanizacja (rzeka) | **`0.5`** | `bp_cycle_effects.txt:543` |
| `bp_urb_w_harbor` — Urbanizacja (port) | **`1`** | `bp_cycle_effects.txt:544` |
| `bp_urb_w_rgo` — Pozyskiwanie surowców | **`1`** | `bp_cycle_effects.txt:542` |
| `bp_urb_min_control` — Kontrola (min.) | **`0%`** | `bp_cycle_effects.txt:541` |
| `bp_urb_town_part` — Urbanizacja (Miasteczko → Miasto) | **`75%`** | `bp_urban_values.txt:4` |
| `bp_urb_city_access` — Dostęp do rynku | **`65%`** | `bp_urban_values.txt:60` |
| `bp_urb_rest_months` — Urbanizacja | **`36`** | `bp_urban_values.txt:126` |
| `bp_api_road_max` — Bliskość (maks. drogi) | **`5`** | `bp_cycle_effects.txt:574` |
| `bp_road_access_max` — Dostęp do rynku (maks. drogi) | **`75%`** | `bp_cycle_effects.txt:526` |
| `bp_road_gain_min` — Bliskość (min. zysk drogi) | **`1`** | `bp_cycle_effects.txt:534` |
| `bp_road_budget_min` — Skarbiec (min. drogi bez konta) | **`100`** | `bp_cycle_effects.txt:537` |
| `div_scale_coeff` — Budowle (wsp. nasycenia) | **`0.02`** | `bp_diversity_effects.txt:82` |
| `div_scale_min` — Budowle (min. skala nasycenia) | **`3`** | `bp_diversity_effects.txt:83` |
| `div_factor_min` — Budowle (dolny próg nasycenia) | **`0.4`** | `bp_diversity_effects.txt:101` |
| `ctl_prox_coeff` — Kontrola / Bliskość | **`0.0075`** | `bp_control_values.txt:14` |
| `bp_bs_margin` — Skarbiec (margines celu konta) | **`5%`** | `bp_cycle_effects.txt:356` |
| `bp_bs_far_months` — Skarbiec (horyzont daleki, mies.) | **`36`** | `bp_cycle_effects.txt:353` |
| `bp_phase_thin` — Skarbiec (niewielka nadwyżka) | **`5%`** | `bp_cycle_effects.txt:385` |
| `bp_phase_long_startup` — Skarbiec (wsp. konta przy niskiej nadw.) | **`50%`** | `bp_cycle_effects.txt:388` |
| `bp_fn_reads` — Budowle (niezap. odczyty/mies.) | **`24`** | `bp_cycle_effects.txt:516` |
| `bp_fn_work` — Budowle (niezap. pary/mies.) | **`600`** | `bp_cycle_effects.txt:517` |
| `bp_fn_max` — Budowle (niezap. starty/mies.) | **`1`** | `bp_cycle_effects.txt:518` |
| `bp_fn_every` — Budowle (cykl niezap., mies.) | **`6`** | `bp_cycle_effects.txt:519` |
| `order_min_profit` — Handel (min. zysk zlecenia) | **`0`** | `bp_defines.txt:8` |
| `bp_api_order_xfloor` — Handel (próg zysku eksportu) | **`0.25`** | `bp_cycle_effects.txt:345` |
| `bp_api_order_xfood` — Handel (zapas eksportu żywności) | **`50%`** | `bp_cycle_effects.txt:347` |
| `bp_api_order_xwar` — Handel (zapas eksportu woj., mies.) | **`6`** | `bp_cycle_effects.txt:348` |
| `bp_pm_short_min` — Metoda produkcji (min. niedobór) | **`5%`** | `bp_cycle_effects.txt:84` |
| `bp_api_stock_months` — Rynek (zapas zwolniony, mies.) | **`12`** | `bp_cycle_effects.txt:76` |
