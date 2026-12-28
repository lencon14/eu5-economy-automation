---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-cabinet"
chapterGroup: "Opcjonalne systemy"
chapterCode: "07"
chapterLead: "Do 20 uporządkowanych działań dla delegowanych miejsc i obsadzanie wakatów."
glanceKey: "cabinet"
---

# Gabinet

<FlowChartOps kind="cabinet" />

### W skrócie: domyślna kolejność 17 działań gabinetu

| Nr | Działanie | Start | Stop | Pilne / limit |
| --- | --- | --- | --- | --- |
| 1 | Wzmocnienie rządu | `< 52` *(plem. `< 36`)* | `56` *(plem. `44`)* | Pilne `30` *(plem. `20`)* |
| 2 | Stabilizacja kraju | `< 0` | `2` | Pilne `-25` |
| 3 | Wsparcie w odbudowie | Dobrobyt `≤ -10%` | `0%` | Limit `2` miejsca |
| 4 | Obława na buntowników | Postęp `≥ 50%` | `40%` | Bez przerwy `≥ 75%` |
| 5 | Obłaskawienie stanu | Satysfakcja `< 45%` | `50%` | `< 25%` przy min. podatku |
| 6 | Integracja prowincji | Podbita | Zintegrowana | Limit `10` miejsc |
| 7 | Zwiększenie kontroli prowincji | `maks. − kontr. ≥ 10%` | Osiąga maks. | Limit `1` *(kraj)* |
| 8 | Plemienni – zasiedlenie | `≥ 1000` | `< 500` | Pomijane dla koczowników |
| 9 | Zasymiluj społeczności | Niegłówna | Główna / `95%` | Limit `1` miejsce |
| 10 | Nawrócenie prowincji | Poniżej celu | `95%` | Limit `2` miejsca |
| 11 | Zmniejsz wyczerpanie wojenne | `3` wojna / `6` pokój | `< 2` | Pilne `8` |
| 12 | Zmniejszenie inflacji | `≥ 2%` | `1%` | 1 r. przerwy bez postępu |
| 13–17 | Obawy / Instytucje / Urban. / Dypl. / Rozwój | Dostępne | — | Rozwój limit `10` |

<ZoomShot src="/screenshots/cabinet_polish.jpg" alt="Gabinet" caption="Gabinet" />

::: tip Dokumentacja techniczna
Dokładne warunki, wzory, progi i przypadki szczególne: [Domyślna tabela 17 działań gabinetu i przerwy](/pl/reference/conditions-and-formulas#optional-systems) · [Diagnostyka i problemy](/pl/reference/troubleshooting) · [Zgodność i API (v6)](/pl/reference/api-and-compatibility)
:::

## 15. Gabinet (domyślnie wył.)

Gdy na stronie „Gabinet” włączysz „Praca gabinetu” (wył.), zadania gabinetowi przydziela mod. Gdy jest wyłączone, „Kto decyduje, gdy nie robi tego mod” daje wybór: „Gra” (jej automatyzacja „Gabinet”) albo „Ręcznie”.

- Gdy robi to mod, na tej stronie ustalasz miejsca i priorytety. Dla każdego miejsca wybierasz „Mod” (według priorytetów), „Tylko to zadanie” (jedno wybrane zadanie) albo „Pominięte” (nietykane). Jeśli zmienisz zadanie miejsca ustawionego na „Mod”, mod na początku następnego miesiąca zdecyduje o nim od nowa według priorytetów. Zadanie spoza priorytetów zostaje przerwane, także takie o stałym czasie trwania; aby trwało dalej, ustaw miejsce na „Pominięte”. Członkowie nigdy nie są wymieniani. Można powierzyć pierwsze 12 miejsc. Dalsze pozostają ręczne.
- Priorytety: do 20 z 81 działań gabinetu dostępnych w grze, w twojej kolejności. Raz w miesiącu zadania są obsadzane od góry; to, które nie jest teraz potrzebne, oddaje miejsce następnemu. Działania jeszcze niedostępne można wybrać z góry. W wielu można zmienić początek i koniec, liczbę miejsc oraz „Miejsca” (które lokacje najpierw); można też wybrać kulturę docelową asymilacji i szerzoną religię. Zachęta do migracji kieruje ludzi albo do Miasteczka, któremu najmniej brakuje do 30 tysięcy wymaganych dla Miasta, po jednym Miasteczku naraz („Miasteczka bliskie rangi Miasta”; Miasteczko, które to osiągnęło, w ciągu roku prawie nie urosło albo nie może już zostać Miastem, odpoczywa 5 lat), albo tam, gdzie zapas populacji maksymalnej i kontroli jest największy („Najpierw najwięcej miejsca”).
- Zalecana kolejność oraz początek i koniec. Krótkie zadania, które bez miejsca się nie poprawią: Wzmocnienie rządu (kompetencje rządu poniżej 52, do 56; plemiona 36 i 44); Stabilizacja kraju (stabilność poniżej 0, do 2); Wsparcie w odbudowie (lokacja z dobrobytem −10% lub niższym, do 0); Obława na buntowników (buntownicy od 50%, do 40%); Obłaskawienie stanu (satysfakcja poniżej 45%, do 50%). Długie zadania, które bez miejsca stoją: Integracja prowincji (podbite prowincje); Zwiększenie kontroli prowincji; Plemienni – zasiedlenie (od 1000 plemiennych w prowincji, do mniej niż 500); Zasymiluj społeczności do naszej kultury; Nawrócenie prowincji. To, co z czasem przychodzi samo: Zmniejsz wyczerpanie wojenne (od 3 w czasie wojny lub 6 w czasie pokoju, do poniżej 2); Zmniejszenie inflacji (od 2%, do 1%); Rozwianie obaw; Promocja instytucji. Na końcu: Zachęta do urbanizacji; Przedsięwzięcia dyplomatyczne; Rozwój prowincji (najpierw lokacje do rozwoju, potem najlepsze prowincje).
- Podział miejsc: każde zadanie, które ma co robić, dostaje po kolei jedno miejsce, zanim któreś dostanie drugie („Najpierw po jednym miejscu”, wł.). Pierwszego dnia każdego miesiąca wszystkie zadania są sprawdzane od nowa. Gdy wyższe ma coś do zrobienia, bierze najpierw wolnego członka, potem drugie miejsce, a potem miejsce najniższego zadania. To, co osiągnięto, zostaje, ale nawracania nie można zacząć od nowa powyżej 95%. Od wartości „Pilne od” (kompetencje rządu 30, plemiona 20; wyczerpanie wojenne 8; stabilność −25) zadanie dostaje miejsce poza kolejnością.
- Wzmocnienie rządu, Stabilizacja kraju, Obława na buntowników, Zmniejsz wyczerpanie wojenne i Zmniejszenie inflacji odpoczywają rok, gdy rok z miejscem nic nie poprawił. Nie odpoczywają od wartości pilnej ani dopóki buntownicy mają 75% lub więcej.
- Zwiększenie kontroli prowincji: miejsce dostaje prowincja, której kontrola jest co najmniej 10 punktów („Zapas do wzrostu”) poniżej jej własnego maksimum i która sama nie dojdzie tam w ciągu roku. Przy maksimum miejsce jest zwalniane; „Zatrzymaj miejsce” je tam zostawia.
- Obłaskawienie stanu: dopóki stawki opodatkowania ustala mod, miejsce dostaje tylko stan, którego nawet najniższy podatek nie doprowadza do 25% satysfakcji. „Tylko to zadanie” nie podlega tej zasadzie.
- „Jak daleko”: asymilacja trwa, aż lokacja stanie się lokacją główną, albo do wybranego udziału, a nawracanie do udziału (95%). Oba można ustawić od 50% do 100%.
- Zadanie dostaje członek najlepszy w zdolności, której ono wymaga; liczy się też osobista efektywność gabinetu.
- Asymilacja i nawracanie pomijają prowincje z pominiętą lokacją i kończą się, gdy pominiesz jakąś później. Inna praca kończy się, gdy lokacje pozostawione modowi w tej prowincji lub obszarze już jej nie potrzebują (praca na określony czas trwa do końca). Prowincja, w której udział przez rok prawie się nie zmienia, odpoczywa 5 lat. Z prowincji z lokacją do rozwoju lub pominiętą nikt nie jest wysyłany.
- „Obsadzanie wolnych miejsc” (wł.): miejsce bez członka dostaje najlepszą dostępną postać (liczą się też cechy; generałowie i admirałowie zachowują stanowiska). Gdy nikt się nie nadaje, zatrudniany jest dworzanin, najwyżej jeden na miesiąc, dopóki masz co najmniej 30 wpływu politycznego. „Preferuj postacie Korony” (wył.) najpierw porównuje odpowiednie postacie Korony.
- Starsze zapisy: nigdy niezmieniana kolejność gabinetu staje się nową zalecaną; zmieniona pozostaje i zyskuje 10 pozycji.
