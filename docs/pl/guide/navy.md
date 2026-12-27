# Obecność morska

<div class="ea-glance"><span class="ea-badge is-off">Domyślnie WYŁ.</span><span class="ea-badge is-manual">Tylko powierzone floty</span><span class="ea-badge is-cadence">Planowanie miesięczne</span><span class="ea-badge is-off">Patrole i budowa okr.: WYŁ.</span></div>

::: warning Uwaga o automatycznych panelach
Tworzenie patroli i budowa okrętów otwierają i zamykają w grze panel „Cele” lub rekrutacji na kilka sekund. Zostaw patrole i budowę okrętów **WYŁ.**, jeśli przeszkadza ci to w grze.
:::

<FlowChartOps kind="navy" />

### W skrócie: domyślne ustawienia i limity obecności morskiej

| Ustawienie / zasada | Domyślnie | Uwagi |
| --- | --- | --- |
| **Cel obecności / horyzont** | `90` / `60 mies.` | Stały horyzont; ranking: podstawa opodatkowania → handel |
| **Próg odłączania uszkodzonych** | Okręt `< 50%` / śr. `< 90%` | `0%` wyłącza podział; spokojne = pełna naprawa, wzburzone = poł. mies. |
| **Zmiana admirała przy różnicy** | `0` (nie zmienia) | Zakres `10–50` (zalec. `20`); władca i dziedzic domyślnie pomijani |
| **Wagi klas okrętów** | Lekki `100` / Galera `0` / Ciężki `0` | Opcjonalnie galery zastępczo; transportowce nigdy nie budowane |
| **Limity marynarzy** | `50%` mies. uzup. / `50%` rezerwy | Liczone tylko dla powierzonych flot |
| **Min. utrzymanie floty (patrole)** | `100%` | W pokoju, gdy powierzone floty patrolują i mod ustala utrzymanie |
| **Wojna / przygotowanie** | Zawiesza wszystko | Wycofuje floty z patroli moda; wstrzymuje budowę, ulepszenia, admirałów |

<ZoomShot src="/screenshots/navy_polish.jpg" alt="Strona obecności morskiej" caption="Strona obecności morskiej" />

::: tip Dokumentacja techniczna
Dokładne warunki, wzory, progi i przypadki szczególne: [Cele obecności morskiej, zużycie i limity](/pl/reference/conditions-and-formulas#optional-systems) · [Diagnostyka i problemy](/pl/reference/troubleshooting) · [Zgodność i API (v5)](/pl/reference/api-and-compatibility)
:::

## 16. Obecność morska (domyślnie wył.)

Strona „Obecność morska”; włącza ją „Comiesięczny przegląd”. Sama propozycja nie wydaje rozkazów i nic nie kosztuje.

- <strong>Gdzie</strong>: co miesiąc prowincje morskie osiągalne z twoich portów są porządkowane według podstawy opodatkowania, którą dałaby lepsza kontrola, a potem według handlu twoich rynków (rynki innych krajów tylko na życzenie). Każdy wiersz pokazuje najniższą wartość, liczbę okrętów potrzebną do osiągnięcia i utrzymania celu (90) oraz propozycję. Na otwartym oceanie okręty się zużywają, a te naprawiane w porcie trzeba zastąpić, dlatego potrzeba ich więcej. Nowe okręty powstają tylko dla mórz, których spodziewany dochód przewyższa koszt budowy i utrzymania, oraz dla oznaczonych „Najpierw”; „Obecna flota” oznacza morza korzystające tylko z okrętów, które już masz. „Najpierw” i „Pominięte” ustawiasz sam. Dla prowincji, w której okręty zużywają się szybciej, niż porty je naprawiają („Zbyt wzburzone”), nie buduje się okrętów, chyba że oznaczysz ją „Najpierw”; gdzie zostają spokojne strefy, utrzymywane są tylko one („Tylko spokojne”). Gdy pojawi się lepszy port, prowincja wraca do planu. Jeśli inny mod zmienia zasady obecności morskiej lub zużycia okrętów, mod liczy ze zmienionymi wartościami.
- <strong>Które floty</strong>: tylko te ustawione na „Powierz”. Floty, które tworzysz, zostają twoje, dopóki ich nie powierzysz; floty z transportowcami nie można powierzyć, jeśli nie była już powierzona. Gdy przesuniesz powierzoną flotę, zdejmiesz ją z patrolu, dasz jej inną misję, podzielisz ją lub połączysz, mod najpóźniej w następnym miesiącu wróci z nią do swoich zasad. Wydzielone floty i flota, z którą ją połączono, też należą do moda. Aby używać floty samodzielnie, wyłącz „Powierz”. „Wydziel lekkie” przenosi lekkie okręty powierzonej floty w twoim porcie do nowej floty prowadzonej przez mod. Powierzenie dotyczy tylko tego zapisu gry i kończy się po wyłączeniu „Comiesięczny przegląd” (po wyłączeniu moda pozostaje). Mod nigdy nie odsyła flot do rezerwy ani ich z niej nie wycofuje.
- <strong>Patrole</strong>: po włączeniu „Patrole” (wył.) bezczynne powierzone floty patrolują w czasie pokoju proponowane morza. Jeśli morze nie ma patrolu, mod go tworzy. Gdy morze osiągnie cel, nadmiarowe okręty przechodzą na następne; pojedyncza flota jest dzielona na pół. Flota na morzu, które przynosi zysk tylko z handlu lub za mały jak na jej okręty, odchodzi przed osiągnięciem celu, jeśli wyższe morze w planie potrzebuje okrętów. Uszkodzona flota, która została na morzu bez patrolu, płynie do portu na naprawę. Flota naprawiona w porcie wypływa na spokojne morza, gdy jest w pełni sprawna; na wzburzone wypływa w połowie miesiąca, gdy jest na tyle sprawna, by na początku następnego być na morzu (o obecności morskiej decydują floty będące wtedy na morzu). Wyłączenie wycofuje tylko floty wysłane przez mod.
- <strong>Uszkodzone okręty</strong>: gdy powierzona flota ma okręt w stanie niższym niż „Odłączaj okręty w stanie poniżej” (50%) albo jej średnia spada poniżej 90%, tylko uszkodzone okręty trafiają do osobnej floty. Naprawia się ona w porcie i wraca do patrolu na tym samym morzu, a sprawne okręty zostają na morzu. Przy 0% nic nie jest odłączane.
- <strong>Panele, które otwierają się same</strong>: aby tworzyć patrole i przygotować zamówienia okrętów, mod otwiera na kilka sekund „Cele” lub panel rekrutacji, na chwilę zmienia tryb mapy i zamyka panel. Nie porusza myszą i nie używa klawiatury. Robi to tylko w razie potrzeby: po wznowieniu gry po wczytaniu, po włączeniu opcji i zamknięciu wszystkich paneli oraz przy regularnym odświeżaniu (co rok albo co miesiąc). Gdy gra trwa, otwarty panel może się zamknąć, a zaznaczone jednostki zostają odznaczone. Podczas pauzy mod czeka. Jeśli sam otworzysz panel rekrutacji, zamówienia moda wstrzymają się, aż mod następnym razem sam otworzy panel. Jeśli to przeszkadza, nie włączaj patroli ani budowy okrętów. Jeśli inny mod zmienia ekran „Cele”, działa tylko jeden z nich; wtedy utwórz patrole ręcznie, a powierzone floty do nich dołączą. Jeśli panel zamknięto przed końcem albo flota potrzebuje nowego celu, może otworzyć się ponownie w następnym miesiącu, niezależnie od odstępu.
- <strong>Admirałowie</strong>: „Admirałowie” (wył.) obsadza w czasie pokoju wolne dowództwa: najpierw według zdolności dyplomatycznych, potem zdolności i cech pomocnych przy szybkości, utrzymaniu i naprawach na morzu. Władca i dziedzic są pomijani, chyba że ustawisz dla nich „Dopuść” lub „Preferuj”. Flota w naprawie nie dostaje admirała, dopóki nie jest gotowa. Po ustawieniu wartości w „Zmieniaj admirała przy różnicy” (Nigdy) raz w roku admirał jest zmieniany, jeśli najlepszy kandydat jest lepszy co najmniej o tyle (bez względu na to, kto go wybrał); 20 to dobry początek.
- <strong>Ulepszenia i porty</strong>: „Ulepszanie okrętów” (wył.) ulepsza w czasie pokoju po jednym okręcie w twoim porcie. Jeśli żadna bezczynna flota nie ma okrętu do ulepszenia, floty z patroli są wzywane do portu po jednej, a potem wracają na patrol. „Priorytet portów i marynarzy” (wył.) zaczyna najwyżej jedną budowlę portową na miesiąc; gdy patrolom brakuje marynarzy, pierwsze są te, które ich dodają.
- <strong>Nowe okręty</strong>: po włączeniu „Budowa okrętów” (wył.) w czasie pokoju zamawiane są okręty, których brakuje patrolom, na wolnych miejscach w stoczniach, w granicach rezerwy i limitów marynarzy. Dołączają do powierzonej floty na patrolu, której brakuje najwięcej. Gdy jest włączone, automatyzacja gry „Budowa floty” jest wyłączona i wraca po wyłączeniu; strona pokazuje jej stan. Okręty bojowe i transportowce rekrutuj samodzielnie. „Proponowane okręty patrolowe” ustala wagi klas: Lekki okręt 100, Galera 0, Ciężki okręt 0; „Zezwól na galery, gdy nie można budować lekkich okrętów” (wył.). Transportowce nigdy nie są zamawiane.
- <strong>Limity</strong>: „Miesięczny limit marynarzy” (50% miesięcznego uzupełnienia, liczone tylko dla powierzonych flot), „Odsetek marynarzy w rezerwie” (50% po budowie lub ulepszeniu), „Minimalne utrzymanie floty na patrolu” (100%; tylko w czasie pokoju, gdy powierzona flota patroluje, a utrzymanie wojska ustala mod).
- <strong>Wojna</strong>: w czasie wojny lub gdy włączone jest „Przygotowanie do wojny”, floty dodane przez mod opuszczają te patrole, okręty nie są zamawiane ani ulepszane, a admirałowie nie są mianowani.
