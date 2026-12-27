# Automatyzacja gospodarki: specyfikacja

<div class="ea-glance"><span class="ea-badge is-on">Metody produkcji: WŁ.</span><span class="ea-badge is-cadence">Cotygodniowe sprawdzanie MP</span><span class="ea-badge is-cadence">Codzienna ocena (dni 1–20)</span><span class="ea-badge is-cadence">Pełny przegląd miesięczny</span></div>

<FlowChart kind="loop" />

### W skrócie: częstotliwość i metody produkcji

| System / zasada | Częstotliwość / próg | Uwagi |
| --- | --- | --- |
| **Pełny przegląd miesięczny** | 1. dnia każdego miesiąca | Uruchamia wszystkie włączone moduły; wyłącza odpowiednią automatyzację gry |
| **Codzienna dodatkowa ocena** | Dni 1–20 (`bp_api_cadence_mode = 1`) | Tylko zwykłe dochodowe budowle; wymaga `Skarbiec > rezerwa + typowy koszt` |
| **Sprawdzanie metod produkcji** | Co 7 dni + po włączeniu | Gniazdo po gnieździe; działa także podczas długu i wojny |
| **Próg zmiany metody** | `> max(0,02, 10% × max(|najlepsza|, |obecna|))` | Obejmuje budowle z zyskiem `0` i metody zablokowane w grze |
| **Kontrola niedoboru nakładu** | Niedobór `> 5%` ORAZ zapasy `< 12 mies.` | Stojąca budowla może obejść, wybierając niewyczerpany nakład |
| **Ograniczenie tempa (6 tabel)** | Brak w którejkolwiek z ostatnich 6 tabel mies. | Maks. 1 zmiana w pierwszym odstępie, potem do nadwyżki podaży |

<FlowChart kind="pm" />

::: tip Dokumentacja techniczna
Dokładne warunki, wzory, progi i przypadki szczególne: [Częstotliwość i metody produkcji](/pl/reference/conditions-and-formulas#cadence) · [Diagnostyka i problemy](/pl/reference/troubleshooting) · [Zgodność i API (v5)](/pl/reference/api-and-compatibility)
:::

Co mod sprawdza i kiedy, jak decyduje i co robi. Co znaczy każda pozycja okna ustawień i co daje jej zmiana.

## 1. Kiedy działa i co robi

- Działa tylko gdy w oknie ustawień włączone jest „Buduj i ulepszaj automatycznie”: pełny przegląd raz w miesiącu i, domyślnie, przeglądy budowli między miesiącami (następny punkt). Wyłączony mod nic nie zaczyna, tylko kończy oddawanie tego, co przejął (sekcja 12).
- „Ocena budów” dodaje przeglądy między miesiącami; domyślnie Codziennie (Co miesiąc: brak; Po ukończeniu: po zakończeniu budowy; Codziennie: gdy poprzedni odczyt się zakończył). Te dodatkowe przeglądy ponownie rozważają tylko zwykłe rentowne budowle, do 20. dnia, w ramach tego samego budżetu miesiąca i limitów. Tylko gdy Skarbiec przekracza rezerwę plus typowy koszt budowy, a z budżetu miesiąca zostało co najmniej tyle, ile wynosi typowy koszt budowy. Pozyskiwanie surowców i projekty długoterminowe pozostają miesięczne; metody produkcji sprawdza co tydzień (sekcja 2). Działa od następnego miesiąca.
- Przy każdym miesięcznym przeglądzie wyłącza automatyzacje gry „Budowle” i „Automatyczny rozwój budowli”. Gdy włączona jest „Rozbudowa pozyskiwania surowców”, wyłącza też „Pozyskiwanie surowców” i „Automatyczny rozwój pozyskiwania surowców”, gdy włączone są metody produkcji samego moda, także „Metody produkcji”, a gdy włączone są kroki z sekcji 9, 15 i 16, odpowiednio „Zamykaj i otwieraj budowle”, „Subwencjonuj budowle”, „Saldo” (wraz z zautomatyzowanym mennictwem i automatyzacją stawek opodatkowania poszczególnych stanów), „Zarządzanie kredytami”, „Cła”, „Gabinet” (oraz „Członkowie gabinetu”, gdy włączone jest „Obsadzanie wolnych miejsc”) i „Budowa floty”; włączone ponownie wyłączy w następnym miesiącu. Zmiana ustawienia działa od razu: to, co mod teraz obsługuje, jest wyłączane, a to, czego już nie obsługuje, jest włączane z powrotem, tylko jeśli wyłączył to sam mod. Gdy „Co budować” jest ustawione na „Oznaczone”, wyłącza „Automatyczny rozwój pozyskiwania surowców” i „Pozyskiwanie surowców” niezależnie od ustawienia „Rozbudowa pozyskiwania surowców”.
- Wykonuje włączone kroki: metody produkcji, rozbudowę i nowe budowle, inwestycje w kontrolę, nowe rynki, przenoszenie rynków i włączone kroki dodatkowe (pierwsza budowla typu na rynku, pozyskiwanie surowców, budowle wzmacniające pozyskiwanie surowców, drogi, ulepszenia, budowle publiczne, klasztory, urbanizacja, kanały i nabrzeża, cła, zlecenia handlowe, handel twoich rynków, zamykanie i ponowne otwieranie, subwencje, niszczenie, finanse, kredyty, gabinet, obecność morska, prawa miejskie).
- Wszystkie budowy prowadzi własny system budowy gry; cena, czas i materiały budowlane według zasad gry.
- Przy pożyczkach i w czasie wojny ogranicza rozpoczęcia według zasad z sekcji 7. Metody produkcji zmienia nadal.

## 2. Metody produkcji

- Dla każdej twojej działającej budowli odczytuje własną funkcją gry zysk każdej dostępnej metody.
- Co tydzień, jeśli najbardziej dochodowa metoda zarabia więcej niż obecna o ponad 10% większego z obu zysków (co najmniej 0,02), budowla przełącza się na nią. Nie ma miesięcznego limitu na typ ani rynek. Sprawdzana jest też budowla, której obecna metoda daje zysk 0; przełącza się, jeśli inna metoda zarabia.
- Budowle z 2 lub więcej gniazdami metod są sprawdzane gniazdo po gnieździe; zmiana dotyczy tylko tego gniazda. Budowle z metodą zablokowaną w grze też są zmieniane; typ pominiesz przez „Metody” w „Według typu”, a lokację przez „Pominięte lokacje”. Zmieniane są też twoje budowle na ziemiach innych państw; można je wyłączyć tylko według typu.
- Oczekiwanie na nakłady: metoda używająca nakładu, którego brakuje na rynku (niedobór ponad 5%, a zapasy rynku poniżej 12 miesięcy) i którego obecna metoda nie używa, jest pomijana, a wybierana jest najlepsza z pozostałych metod. Tylko budowla, która stoi z braku nakładu i nie ma lepszej metody, może przejść także na metodę z nakładem, którego jest za mało, ale który nie wyczerpał się całkiem. Dopóki dla rynku nie ma jeszcze tabeli niedoborów (zaraz po wczytaniu), przełączenia czekają. Tabela powstaje raz w miesiącu.
- Tempo przełączania: spośród budowli przechodzących na nakład, którego brakowało w ostatnich 6 tabelach, na każdy rynek i towar przełącza się między dwiema tabelami najpierw 1, potem tyle, ile pokryje nadwyżka podaży. Dzięki temu wiele budowli naraz nie przechodzi na ten sam nakład i nie tworzy nowego niedoboru.

## 14. Czego nie robi

::: info
- Niszczenie budowli, z wyjątkiem sytuacji, gdy włączone jest „Niszczenie nadmiarowych poziomów” (sekcja 9).
- Zmiana obszarów patroli utworzonych przez ciebie i dowodzenie flotami, których nie powierzono modowi (sekcja 16).
- Handel na rynkach, na których nie masz wydajności handlowej (sekcja 9; zlecenia handlowe tylko importują materiały budowlane, a eksportują, jeśli tak wybierzesz).
- Uspokajanie rebelii (satysfakcja, integracja, nawrócenie), poza wybranymi przez ciebie zadaniami gabinetu (sekcja 15).
:::
