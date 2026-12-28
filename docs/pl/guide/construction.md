---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-construction"
chapterGroup: "Specyfikacja"
chapterCode: "03"
chapterLead: "Rozbudowa, nowe budowle, surowce, drogi, ulepszenia, urbanizacja, kanały i nabrzeża."
glanceKey: "construction"
---

# Budowle, budowa i Surowce

<FlowChart kind="buildings" />

### W skrócie: warunki budowy, drogi, urbanizacja i kanały

| Funkcja | Dokładny próg / wzór | Limit |
| --- | --- | --- |
| **Rozbudowa budowli** | Zysk, pełna obsada, zapisy `≥ 3 mies.`, zwrot z całego zysku `≥ cena` | `6/rynek`, `1/lok.`, `50/mies.` |
| **Pracownicy i awans** | `bezrobotni + awansowani(24 mies.) ≥ obsada` | `0` = tylko dzisiejsi bezrobotni |
| **Nasycenie kolejki** | `max(0,4, scale / (scale + kolejka))` (`scale ≥ 3`) | Miękka krzywa tylko do kolejności |
| **Nowe budowle (sprawdzone)** | Ten sam rynek, najpierw najwyższa kontrola (`waga kontr. > 0`) | Do `3` innych lokacji |
| **Pierwsza budowla na rynku** | Inny rynek z `0` własnych, brak produktu, wartość `0,5×` | `1/typ`, `3/mies.`, przerwa `3 mies.` |
| **Drogi** | `DR < 75%`, zysk `≥ 0,5`, koszt krawędzi `16 / 18,3 / 21,3 / 32`, zysk bliskości `≥ 1` | `1/mies.`, nigdy przez cieśninę |
| **Miasteczko / Miasto / Megalopolis** | Pop. `30 tys.` / `400 tys.`; próg gotówki `1200 / 4400 / 16 000 d` (10 l.) | Brak nowego miasteczka przy `< 30 tys.` |
| **Kanały / nabrzeża / mosty** | Kanał: miasto `rozw. ≥ 20`; nabrzeże: nadm. miasteczko; `kontrola ≥ 30%` | `1/mies.`; mosty domyślnie WYŁ. |

<FlowChart kind="urban" />

<ZoomShot src="/screenshots/buildings_polish.jpg" alt="Strona budowli" caption="Strona budowli" />

<ZoomShot src="/screenshots/rgo_polish.jpg" alt="Surowce" caption="Surowce" />

::: tip Dokumentacja techniczna
Dokładne warunki, wzory, progi i przypadki szczególne: [Warunki budowy, wzór rankingu i dodatkowe kroki](/pl/reference/conditions-and-formulas#buildings) · [Diagnostyka i problemy](/pl/reference/troubleshooting) · [Zgodność i API (v6)](/pl/reference/api-and-compatibility)
:::

## 3. Rozbudowa budowli

### Kandydaci

twoje budowle produkcyjne, które są rentowne, mają pełną obsadę, nie osiągnęły maksymalnego poziomu, nie mają trwającej budowy i mają trzy miesiące zapisów zysku. Ustawiony w grze znacznik automatycznej rozbudowy niczego tu nie zmienia, chyba że wybrano „Oznaczone” z następnego akapitu.

### Tylko oznaczone

gdy „Co budować” jest ustawione na „Oznaczone” (strona „Budowle”, „Warunki budowy”; na początku „Wszystko”), mod rozpoczyna tylko budowle i pozyskiwanie surowców ustawione w grze na automatyczną rozbudowę, w granicach rezerwy, pracowników i budżetu miesiąca. Nie muszą przynosić zysku; zwrot i liczba rozpoczęć na rynek nie są sprawdzane. Oznaczenia są odczytywane tylko podczas przeglądów, dopóki wybrane jest „Oznaczone”, a budowa rusza od następnego przeglądu. Nic innego nie jest budowane: żadnych nieoznaczonych rozbudów i nowych budowli, kontroli, rynków, dróg, urbanizacji, ulepszeń, kanałów i nabrzeży, budowli publicznych ani niszczenia. Konta z sekcji 7 poza kontem dworu przestają odkładać i zwalniają zgromadzone środki. Oznaczone pozyskiwanie surowców buduje wtedy mod, nawet gdy „Rozbudowa pozyskiwania surowców” jest wyłączona, a wiejska priorytetowa lokacja nie czeka, aż stanie się miasteczkiem. Metody produkcji, handel, cła, zlecenia, zamykanie i otwieranie, kroki Skarbca oraz automatyczne prawa miejskie działają według ustawień. Gra może ostrzec, że jej własny automatyczny rozwój jest wyłączony: zostaw go wyłączonym. Powrót do „Wszystko” przywraca każdemu krokowi jego własne ustawienie, a oznaczenia przestają się liczyć.

### Wartość

*(oczekiwany zysk miesięcznie)*

zysk budowli. Jeśli zysk spadł w ostatnich trzech miesiącach, wartość maleje o ten spadek.

<strong>1 poziom rozpoczyna tylko, gdy spełnione jest wszystko</strong>:

- Gra pozwala budować (maksymalny poziom, Skarbiec i inne sprawdzenia gry). Maksymalny poziom tego typu w lokacji ma jeszcze wolne miejsce, licząc budowy w toku.
- „Przestrzegaj limitu budowli” (domyślnie wyłączone): nie dodaje nowych poziomów ponad wspierane poziomy budowli w lokacji, licząc budowy w toku. Istniejących nadmiarowych budowli nie usuwa; ulepszenia zastępujące poziom i inwestycje niebędące budowlami działają jak dotąd.
- Zwrot: wartość zsumowana przez „Najdłuższy zwrot (miesiące)” osiąga cenę. Wartość to cały zysk, nieobniżany przez „Wartość Zysku poza Skarbcem”. Ustawiony okres jest okresem bazowym; automatyczne wydłużenie opisano w sekcji 7.
- Nakłady: dla co najmniej jednej metody produkcji budowli wszystkich nakładów jest na rynku dość, a żadna z twoich działających budowli tego typu na tym samym rynku nie pozostaje bez zysku z braku nakładów. Budowle rozpoczynane przy „Oznaczone” nie są pod tym względem sprawdzane.
- Materiały budowlane: budowla czeka tylko wtedy, gdy materiału brakuje na rynku, a jego zapasów nie udało się odczytać. Z odczytem zapasów budowa rusza (korzysta z zapasów).
- Pracownicy: bezrobotni lokacji plus awansowani w ciągu „Miesiące na awans” wypełniają nowy poziom.
- Budżet: cena mieści się ponad rezerwą i w pozostałym budżecie tego miesiąca (sekcja 7).
- Liczba: na jednym rynku do ustawionej liczby rozpoczęć, 1 rozpoczęcie na 1 lokację i łącznie do 50 miesięcznie.
- Miejsce: lokacja nadal należy do ciebie i nie leży na froncie wojny (sekcja 7).

### Kolejność

kandydatów, którzy przeszli, rozpoczyna według wartości na 1 dukata ceny, pomnożonej przez:

- Część trafiająca do Skarbca: pozycja × (udział trafiający do Skarbca + udział reszty × „Wartość Zysku poza Skarbcem”). Część trafiająca do Skarbca = zysk × kontrola × stawka lokacji.
- Kontrola: pozycja × kontrola, ważona przez „Wartość kontroli”.
- Niedobór: pozycja × (1 + „Wartość zmniejszania niedoborów” × udział niedoboru towaru wytwarzanego przez budowlę).
- Zatrudnienie: pozycja × (1 + „Wartość zatrudnienia” × udział bezrobotnych zdolnych tam pracować; najwyższy wśród kandydatów miesiąca liczy się jako pełny).
- „Równowaga materiałów i zapasów” (domyślnie wyłączona): preferuje rentowne projekty dostarczające materiały budowlane pod presją, a obniża rangę towarów już nadmiernie zgromadzonych i budowli wymagających drogich, rzadkich nakładów. Sprawdzenia zwrotu, pracowników i budżetu się nie zmieniają.
- Priorytetowa lokacja (sekcja 10): pozycja × 1,5.
- W czasie wojny lub gdy włączone jest „Przygotowanie do wojny”: pozycja × 1,5 dla budowli wytwarzających towary, których używają twoje jednostki i których brakuje na rynku.
- Projekty już zakolejkowane na tym samym rynku obniżają pozycję podobnych (nigdy poniżej 40%), a budowle, które zabrałyby rzadkich pracowników, mają niższą pozycję. Sprawdzenia się nie zmieniają.
- Typy ustawione na „Najpierw” idą przed innymi. Typy ustawione na „Pominięte” i budowle pominięte pojedynczo nie są kandydatami.

## 4. Nowe budowle

### Sprawdzone typy

*(„Nowe budowle”, domyślnie włączone)*

rentowna budowla z pełną obsadą i trzema miesiącami zapisów na rynku dowodzi, że jej typ się na tym rynku opłaca, także gdy nie da się jej rozbudować (maksymalny poziom albo rozbudowa wyłączona dla typu lub tej budowli). Ten sam typ staje się kandydatem w najwyżej trzech innych twoich lokacjach tego rynku z pracownikami. Wartość to rzeczywisty zysk tej budowli na 1 poziom, najwyżej tyle, ile gra oczekuje w nowej lokacji. Sprawdzenia i kolejność jak przy rozbudowie. Gdy „Wartość kontroli” nie wynosi 0%, najpierw szuka w lokacjach z wyższą kontrolą.

### Pierwsza budowla

*(„Pierwsza budowla na rynku”, domyślnie włączona)*

typ sprawdzony na jednym rynku staje się kandydatem na pierwszą budowlę na innym rynku, na którym nie masz jeszcze budowli tego typu (budowle innych krajów mogą tam być). Tylko gdy przy metodzie produkcji sprawdzonej budowli na tym rynku brakuje jej produktu, a nakładów jest dość. 1 miejsce na typ, do 3 miesięcznie. Wartość to połowa zysku sprawdzonej budowli na 1 poziom (najwyżej tyle, ile gra oczekuje w nowej lokacji); sprawdzenia jak przy rozbudowie. Na tym rynku kolejna pierwsza budowla tego samego typu powstaje dopiero 3 miesiące po ukończeniu tej; inne typy nie czekają.

## 8. Dodatkowe kroki budowy (domyślnie włączone, oprócz budowli wzmacniających pozyskiwanie surowców, mostów i zezwoleń na budowle publiczne)

- <strong>Rozbudowa pozyskiwania surowców</strong> (wł.; „Co rozbudowywać” to „Tylko zaopatrzenie” lub „Rozwój i żywność”): Tylko zaopatrzenie rozbudowuje twoje pozyskiwanie surowców dające nakład, którego brakuje twoim budowlom na rynku, tam gdzie jest pełna obsada i są bezrobotni włościanie. Rozwój i żywność uwzględnia też rentowne pozyskiwanie surowców i niedobory żywności. Kwalifikujące się rozbudowy konkurują z budowlami o ten sam budżet miesiąca, pracowników i miejsca budowy. Część trafiająca do Skarbca to przychód na poziom pokazywany przez grę, a resztę zysku liczy się według „Wartość Zysku poza Skarbcem” w kolejności; zwrot ocenia się z całego zysku. Gdy jest wyłączona, mod nie rozpoczyna żadnego pozyskiwania surowców i zostawia oba ustawienia automatyzacji pozyskiwania surowców w grze tak, jak je ustawiono; gra rozbudowuje je wtedy, jeśli są włączone. Gdy „Co budować” jest ustawione na „Oznaczone”, zob. sekcję 3.
- <strong>Wzmacnianie pozyskiwania</strong> (wył.): osobne inwestycje, np. tartaki, oceniane według rzeczywistej produkcji pozyskiwania surowców, pełnej obsady, utrzymania, podaży i opóźnienia budowy. Ten sam budżet i kolejność co inne budowle; niezależne od „Rozbudowa pozyskiwania surowców”.
- <strong>Drogi · Standard</strong>: jedna droga naraz; gdy droga rozpoczęta przez mod jest w budowie, wybierana jest następna i odkłada się na nią. Kandydaci: lokacje z dostępem do rynku poniżej 75%, z zyskiem twoich budowli co najmniej 0,5 i z sąsiednią twoją lokacją o wyższym dostępie do rynku (nigdy przez cieśninę). Kolejność: o ile droga do tego sąsiada poprawi niższą z dwóch bliskości (według terenu, rodzaju drogi i aktualnej prędkości rozchodzenia się, wzrost co najmniej 1) × podstawa opodatkowania lokacji o niższej bliskości ÷ odległość. Buduje drogę i odkłada na nią tylko wtedy, gdy oczekiwana cena wraca w ciągu „Inwestycje w Kontrolę: zwrot (lata)”, liczone jak u baliwów (sekcja 5). Droga czeka, dopóki na jej rynku brakuje drewna, ociosanych kamieni lub piasku, a tam, gdzie stali nie ma lub brakuje, zamiast torów kolejowych powstaje droga o jeden rodzaj niższa. Płaci z konta dróg (sekcja 7), a szacunki poprawia według faktycznie zapłaconych kwot. Bez konta tylko przy 100 dukatach lub więcej ponad rezerwę. <strong>Najlepsze trasy</strong> Buduje wszystkie drogi na trasach dających najlepszą Bliskość od stolicy, gubernatorów i innych źródeł oraz najlepszy dostęp do rynku od ośrodków handlowych, nawet gdy nie są warte swojego kosztu. <strong>Pełna siatka</strong> Najpierw buduje „Najlepsze trasy”, a potem drogę między każdą pozostałą parą twoich sąsiednich lokacji. Dwa ostatnie tryby nie wymagają zwrotu. Limit miesięczny od 1 do 50 odcinków, domyślnie 5. Wymianę starych dróg można wyłączyć.
- <strong>Ulepszenia</strong>: jedno ulepszenie miesięcznie do następnego typu, najpierw najwyższy poziom, jeśli cena mieści się ponad rezerwą, w udziale budżetu budowlanego i w reszcie budżetu miesiąca, a materiałów następnego typu nie brakuje. Bez oceny zysku. Typów ustawionych na „Pominięte” nie ulepsza. Budowle obronne (od Palisady do Zamku i dalej) są ulepszane tylko, gdy włączone jest „Przygotowanie do wojny”: nie przynoszą zysku i kosztują utrzymanie.
- <strong>Budowle publiczne</strong> Dozwolone i priorytetowe typy mają wspólny miesięczny limit 0–10 rozpoczętych budów (domyślnie 1), w tym rady opłacane z konta kontroli. Priorytetowe wyprzedzają dochodowe, inne korzystają z reszty. Konta edukacji, żywności, zdrowia i wiary finansują swe typy bez osobnej zgody nawet przy 0. Wykluczenia nadal działają. Limit ogólny, pracownicy i środki są wspólne. Uwzględnia się utrzymanie trwających budów. <strong>Buduj dla siły żywej</strong> (domyślnie wyłączone) Tryb automatyczny uwzględnia podstawę opodatkowania i zużycie siły żywej nawet bez oddziałów regularnych. 1× odpowiada wartości odniesienia gry, a 0× obecnej armii. Można zamiast tego podać liczbę żołnierzy. Po dwóch miesiącach niedoboru mod sprawdza pracowników, towary, koszty, wykluczenia i limity. Gracz decyduje o rekrutacji.
- <strong>Klasztory</strong>: buduje klasztory prawosławne i klasztory miafizyckie (koszt w wpływie religijnym, nie w złocie), jeden naraz. Tylko gdy wpływu religijnego jest co najmniej tyle, ile koszt plus „Wpływ religijny do zachowania”. Wliczają się do „Na miesiąc” w „Budowle publiczne”.
- <strong>Awans na miasteczko i miasto</strong>: podnosi lokację o jeden stopień (osada → miasteczko → miasto; stolica jako miasto w ośrodku handlowym → megalopolis). W miesiącu zaczyna najwyżej jeden awans; w toku może być jeden, po jednym więcej na każde 100 twoich lokacji (najwyżej cztery) i jeden na prowincję. Miasteczko staje się miastem przy 30 tysiącach mieszkańców, a miasto megalopolis przy 400 tysiącach, lecz dopiero, gdy żadne miasteczko nie może zostać miastem albo przez rok żadne nie mogło zacząć. Kolejność miasteczek: liczba poziomów budowli, na które lokacja ma miejsce (mieszkańcy, rozwój, dostęp do rynku), minus złoto tracone miesięcznie (poziomy pozyskiwania surowców, na które miasteczko nie ma miejsca, i budowle tylko wiejskie; 1 dukat liczy się jak 1 poziom), plus rzeka i naturalny port; lokacje, których prowincji zabrakłoby potem żywności, idą po pozostałych. Kolejność miast: dostęp do rynku, lokacje poniżej 65% po pozostałych. Prowincja ma najwyżej jedno miasteczko lub miasto na pięć lokacji (z zaokrągleniem w górę; dwa razy więcej, jeśli jej lokacje mają średnio co najmniej 40 tysięcy mieszkańców, żadnego, jeśli średnio mają poniżej 10 tysięcy). Żywność rynku musi pokryć stratę według średniej z ostatnich 12 miesięcy, a zapasy wystarczyć na 24 miesiące. Najpierw idą lokacje, których rynek ma szkło, ociosane kamienie i drewno; potem te, które mają co najmniej połowę, a potem pozostałe. Na rynku, któremu ich brakuje, trwa tylko jeden awans naraz. Awans, który stoi od 6 miesięcy lub trwa ponad dwa razy dłużej niż powinien, nie liczy się już do trwających. Poza lokacją priorytetową wiejskie pozostają: osady ze złotem, srebrem, końmi lub żelazem; osady z baliwem; te, gdzie miasteczko miałoby miejsce na mniej niż jeden poziom budowli; te, które straciłyby co najmniej tyle, ile przynoszą; oraz te, których surowca brakuje na rynku lub zabrakłoby po awansie (tylko towary potrzebne budowom, budowlom, drogom lub jednostkom; wystarczą zapasy na 12 miesięcy). Strona „Urbanizacja” podaje dla każdej lokacji, na co czeka lub dlaczego zostaje. Lokacja, której kolej jest blisko, nie dostaje do tego czasu nowych budowli (najwyżej przez 24 miesiące). Lokacja priorytetowa idzie przed wszystkimi i może przekroczyć limit o jeden. Płaci z kont miasteczek i miast (sekcja 7); gdy zostaje jedno miejsce, dostaje je konto, które nie zaczęło ostatniego awansu. Zaczyna, mając 700 na miasteczko, 2500 na miasto i 8800 na megalopolis albo 1,1 ostatniego kosztu tego stopnia; mniej tam, gdzie gra już pozwala na awans po niższej cenie. Skarbiec bez rezerwy i pozostałych kont musi też mieć 1200, 4400 lub 16 000 (albo 1,1 ostatniego kosztu; brakującą kwotę odkłada konto), aby koszt większy niż konto nie naruszył rezerwy.
- <strong>Kanały i nabrzeża</strong>: jedno miesięcznie. Kanał ze śluzą wodną w mieście o rozwoju 20 lub więcej nad rzeką, jeziorem lub morzem, nabrzeże w nadmorskim miasteczku, najpierw najbliżej stolicy i z najlepszym dostępem do rynku (nabrzeża także według jakości portu). Tylko przy kontroli lokalnej 30% lub więcej i cenie mieszczącej się w udziale budżetu budowlanego. Mosty są domyślnie wyłączone; gdy wybrano „Mosty” (strona „Budowle”, „Kanały i nabrzeża”), powstają także one, w lokacjach nad rzeką z drogą. To podstawowa kolejność. Pierwszeństwo mają projekty, w których poprawa tras przy przewidywanym zatrudnieniu zwiększy podstawę opodatkowania na tyle, by pokryć budowę i utrzymanie. Gdy brakuje wszystkich pracowników, pierwszeństwo ma inne miejsce z dostępną siłą roboczą. Twoje priorytety pozostają w mocy.
