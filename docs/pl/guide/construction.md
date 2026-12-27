# Budowle, budowa i RGO

<div class="ea-glance"><span class="ea-badge is-on">Rozbudowa i nowe: WŁ.</span><span class="ea-badge is-on">Pozyskiwanie surowców: WŁ.</span><span class="ea-badge is-off">Wzmacnianie pozyskiwania: WYŁ.</span><span class="ea-badge is-off">Mosty: WYŁ.</span><span class="ea-badge is-cadence">Do 50 rozpoczęć / mies.</span></div>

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

::: tip Dokumentacja techniczna
Dokładne warunki, wzory, progi i przypadki szczególne: [Warunki budowy, wzór rankingu i dodatkowe kroki](/pl/reference/conditions-and-formulas#buildings) · [Diagnostyka i problemy](/pl/reference/troubleshooting) · [Zgodność i API (v5)](/pl/reference/api-and-compatibility)
:::

## 3. Rozbudowa budowli

### Kandydaci

twoje budowle produkcyjne, które są rentowne, mają pełną obsadę, nie osiągnęły maksymalnego poziomu, nie mają trwającej budowy i mają trzy miesiące zapisów zysku. Ustawiony w grze znacznik automatycznej rozbudowy niczego tu nie zmienia, chyba że wybrano „Oznaczone” z następnego akapitu.

### Tylko oznaczone

gdy „Co budować” jest ustawione na „Oznaczone” (strona „Budowle”, „Warunki budowy”; na początku „Wszystko”), mod rozpoczyna tylko budowle i pozyskiwanie surowców ustawione w grze na automatyczną rozbudowę, w granicach rezerwy, pracowników i budżetu miesiąca. Nie muszą przynosić zysku; zwrot i liczba rozpoczęć na rynek nie są sprawdzane. Oznaczenia są odczytywane tylko podczas przeglądów, dopóki wybrane jest „Oznaczone”, a budowa rusza od następnego przeglądu. Nic innego nie jest budowane: żadnych nieoznaczonych rozbudów i nowych budowli, kontroli, rynków, dróg, urbanizacji, ulepszeń, kanałów i nabrzeży, budowli publicznych ani niszczenia. Konta z sekcji 7 nic nie odkładają, a to, co miały, wraca do wolnych pieniędzy. Oznaczone pozyskiwanie surowców buduje wtedy mod, nawet gdy „Rozbudowa pozyskiwania surowców” jest wyłączona, a wiejska priorytetowa lokacja nie czeka, aż stanie się miasteczkiem. Metody produkcji, handel, cła, zlecenia, zamykanie i otwieranie, kroki Skarbca oraz automatyczne prawa miejskie działają według ustawień. Gra może ostrzec, że jej własny automatyczny rozwój jest wyłączony: zostaw go wyłączonym. Powrót do „Wszystko” przywraca każdemu krokowi jego własne ustawienie, a oznaczenia przestają się liczyć.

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
- <strong>Drogi</strong>: jedna droga miesięcznie i żadna, gdy któraś rozpoczęta przez mod jest w budowie. Kandydaci: lokacje z dostępem do rynku poniżej 75%, z zyskiem twoich budowli co najmniej 0,5 i z sąsiednią twoją lokacją o wyższym dostępie do rynku (nigdy przez cieśninę). Kolejność: o ile droga do tego sąsiada poprawi niższą z dwóch bliskości (wyższa − 16 − niższa; na wzgórzach, mokradłach, płaskowyżach i w górach odejmuje więcej niż 16; poniżej 1 nie buduje) × podstawa opodatkowania lokacji o niższej bliskości ÷ odległość. Buduje drogę i odkłada na nią tylko wtedy, gdy oczekiwana cena wraca w ciągu „Inwestycje w Kontrolę: zwrot (lata)”, liczone jak u baliwów (sekcja 5). Droga czeka, dopóki na jej rynku brakuje drewna, ociosanych kamieni lub piasku, a tam, gdzie stali nie ma lub brakuje, zamiast torów kolejowych powstaje droga o jeden rodzaj niższa. Płaci z konta dróg (sekcja 7), a szacunki poprawia według faktycznie zapłaconych kwot. Bez konta tylko przy 100 dukatach lub więcej ponad rezerwę.
- <strong>Ulepszenia</strong>: jedno ulepszenie miesięcznie do następnego typu, najpierw najwyższy poziom, jeśli cena mieści się ponad rezerwą, w udziale budżetu budowlanego i w reszcie budżetu miesiąca, a materiałów następnego typu nie brakuje. Bez oceny zysku. Typów ustawionych na „Pominięte” nie ulepsza. Budowle obronne (od Palisady do Zamku i dalej) są ulepszane tylko, gdy włączone jest „Przygotowanie do wojny”: nie przynoszą zysku i kosztują utrzymanie.
- <strong>Budowle publiczne</strong> (budowle bez zysku): tylko typy ustawione w „Według typu” na „Dozwolone” lub „Priorytet”, nowe lub rozbudowane tam, gdzie gra pozwala, do „Na miesiąc” (1; 0–10). Typy z „Priorytet” są rozpatrywane przed rentownymi budowlami; „Dozwolone” wykorzystują pozostałe środki. Dzielą ogólny limit budów i budżet, a żadna nie rusza, gdy saldo miesięczne jest ujemne lub są pożyczki. Utrzymanie rozpoczętych budowli publicznych jest do ich ukończenia odliczane od miesięcznej nadwyżki. Ratusze ustawione na „Dozwolone” lub „Priorytet” są oceniane jak inwestycje w kontrolę (sekcja 5) i wliczają się do tego limitu. Bez oceny zysku.
- <strong>Klasztory</strong>: buduje klasztory prawosławne i klasztory miafizyckie (koszt w wpływie religijnym, nie w złocie), jeden naraz. Tylko gdy wpływu religijnego jest co najmniej tyle, ile koszt plus „Wpływ religijny do zachowania”. Wliczają się do „Na miesiąc” w „Budowle publiczne”.
- <strong>Awans na miasteczko i miasto</strong>: jedna lokacja naraz, o jeden stopień (osada → miasteczko → miasto; stolica jako miasto w ośrodku handlowym → megalopolis). Punkty za dostęp do rynku, bliskość, rzekę, naturalny port, równinę i miasteczko, które może zostać miastem; utracony zysk pozyskiwania surowców liczy się na minus. Żywność prowincji liczy się w punktach; nigdy nie urbanizuje, gdy żywność rynku wpadłaby w deficyt. Nowe miasteczko powstaje tylko wtedy, gdy żadne z twoich miasteczek nie ma populacji poniżej 30 tysięcy, i tylko dopóki jego prowincja ma mniej niż jedno miasteczko lub miasto na pięć lokacji (z zaokrągleniem w górę; dwa razy więcej, jeśli jej lokacje mają średnio co najmniej 40 tysięcy mieszkańców, żadnego, jeśli średnio mają poniżej 10 tysięcy). Miasteczko staje się miastem przy 30 tysiącach mieszkańców, a miasto staje się megalopolis przy 400 tysiącach. Nie urbanizuje lokacji ze złotem, srebrem, żelazem, drewnem, wełną, przyprawami lub rtęcią, z górami, niską kontrolą ani ze spożywczym pozyskiwaniem surowców nad rzeką, ani (poza lokacją priorytetową) osad z baliwem lub z rentowną budowlą, którą miasteczko by straciło. Płaci z konta urbanizacji (sekcja 7). Skarbiec bez rezerwy i kont razem z kontem urbanizacji musi też mieć 1200 na miasteczko, 4400 na miasto lub 16 000 na megalopolis, jeśli za ten stopień nie zapłacono w ostatnich 10 latach (lub dwukrotność ostatniego kosztu, jeśli to więcej), a w przeciwnym razie 1,5-krotność ostatniego kosztu (brakującą kwotę odkłada konto), aby koszt większy niż konto nie naruszył rezerwy.
- <strong>Kanały i nabrzeża</strong>: jedno miesięcznie. Kanał ze śluzą wodną w mieście o rozwoju 20 lub więcej nad rzeką, jeziorem lub morzem, nabrzeże w nadmorskim miasteczku, najpierw najbliżej stolicy i z najlepszym dostępem do rynku (nabrzeża także według jakości portu). Tylko przy kontroli lokalnej 30% lub więcej i cenie mieszczącej się w udziale budżetu budowlanego. Mosty są domyślnie wyłączone; gdy wybrano „Mosty” (strona „Budowle”, „Kanały i nabrzeża”), powstają także one, w lokacjach nad rzeką z drogą.
