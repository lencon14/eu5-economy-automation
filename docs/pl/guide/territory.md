# Kontrola, rynki, miejsca i prawa

<div class="ea-glance"><span class="ea-badge is-on">Baliwowie: WŁ.</span><span class="ea-badge is-manual">Gubernatorzy: ręcznie</span><span class="ea-badge is-off">Rynki: WYŁ.</span><span class="ea-badge is-on">Prawa miejskie: WŁ.</span><span class="ea-badge is-off">Prawa rynkowe: WYŁ.</span></div>

<FlowChartOps kind="markets" />

### W skrócie: kontrola, rynki, lokacje priorytetowe i prawa miejskie

| Funkcja | Domyślnie | Główne warunki | Limit / przerwa |
| --- | --- | --- | --- |
| **Baliwowie (kontrola)** | WŁ. | `ΔPod.op. − utrzymanie`, utrzymanie `≤ 50%` nadwyżki, zwrot `≤ 20 l.` | Maks. `1/mies.` |
| **Gubernatorzy lokalni i morscy** | **Ręcznie** | Nigdy nie budowani przez mod; istniejący liczą się w obliczeniach | Decyduje gracz |
| **Nowe rynki** | WYŁ. (3-stan.) | `DR < 50%`, 8 miejsc, `≥ 6` lok., zwrot `0,5×` przy oszczędzaniu | `1/rok`, `5 l.` na miejsce, blok. buntu |
| **Przenoszenie rynków** | WYŁ. (3-stan.) | `800 × (1 + infl.)`, nigdy stolica, zostaje `≥ 6` lok. | `5 l.` blok., `1 r.` glob. |
| **Rozwijaj najpierw / do rozwoju** | Brak | Mnożnik kolejności `× 1,5`; wiejskie czeka na Miasteczko | Po `1` miejscu/mies. (nowe/kontr./publ.) |
| **Prawa miejskie** | WŁ. (Rynk. WYŁ.) | Prawa przemysłowe, `WP ≥ 95`, zachowuje rezerwę stolicy | Maks. `1/rok` |

::: tip Dokumentacja techniczna
Dokładne warunki, wzory, progi i przypadki szczególne: [Kontrola, rynki, przenoszenie i prawa miejskie](/pl/reference/conditions-and-formulas#territory) · [Diagnostyka i problemy](/pl/reference/troubleshooting) · [Zgodność i API (v5)](/pl/reference/api-and-compatibility)
:::

## 5. Inwestycje w kontrolę

- Buduje baliwów (podnoszą maksymalną kontrolę w lokacji wiejskiej), chyba że w „Według typu” są ustawieni na „Pominięte”. Gubernatorów lokalnych i morskich mod nigdy nie buduje, także w zapisie, w którym wcześniejsza wersja miała ich budować: ich miejsce to decyzja dotycząca całego państwa, więc podejmujesz ją i budujesz sam. Zbudowani gubernatorzy liczą się w obliczeniach kontroli, dróg i rynków.
- Wartość = podstawa opodatkowania dodana przez wyższą kontrolę − utrzymanie. Część, która nie trafia do kraju, liczy się według „Wartość Zysku poza Skarbcem” w kolejności; zwrot ocenia się z całej wartości. Utrzymanie musi też zmieścić się w połowie miesięcznej nadwyżki. Najwyżej jedna inwestycja miesięcznie.
- Pieniądze sprawdzane są na końcu: spośród budowli, którym brakuje tylko pieniędzy, ta o najwyższej wartości na koszt staje się celem konta kontroli (sekcja 7) i na nią się oszczędza. Gdy konto istnieje, wydaje tylko jego pieniądze; gdy go nie ma („Podstawy” w „Udziały poza zyskiem” wynosi 0), najwyżej połowę Skarbca ponad rezerwą.
- Buduje tylko tam, gdzie cena wraca w ciągu „Inwestycje w Kontrolę: zwrot (lata)”. Ustawiony okres jest okresem bazowym; automatyczne wydłużenie opisano w sekcji 7.

## 6. Nowe rynki i przenoszenie (domyślnie wyłączone)

- Kandydaci: twoje miasteczka i miasta oraz lokacje z dostępem do rynku poniżej 25%. Pomija miejsca, w których masz z właścicielem obecnego rynku traktat dotyczący atrakcyjności rynku (tak jak działanie w grze).
- Nowy rynek jest dla twoich lokacji, których żaden rynek nie obsługuje dobrze (dostęp do rynku poniżej 50%). Te obszary są sprawdzane po kolei, po kilka miesięcy każdy: do ośmiu możliwych miejsc, a dostęp do rynku z każdego liczony jest krok po kroku, jak przy przenoszeniu. Wartość miejsca = zysk tych lokacji w sumie podstawa opodatkowania × kontrola × dostęp do rynku, minus wszystko, co tracą twoje lokacje; zysk lokacji już dobrze obsługiwanych się nie liczy, a wybór w „Rozwijaj najpierw” nie ma tu znaczenia. Zysk musi być większy niż możliwy błąd szacunku, a do rynku musi wejść co najmniej sześć lokacji.
- Szacowany koszt: (250 + 5 × miesięczny przychód kraju) × (1 + inflacja) × dostęp do rynku (minimum 10%). Płacona jest rzeczywista cena gry.
- Powstaje w najlepszym miejscu obszaru, gdy dodatkowy dochód zwraca cenę w połowie czasu „Inwestycje w Kontrolę: zwrot (lata)” (w całym, gdy złoto już jest). Najwyżej jeden rocznie, jeden naraz. Płaci z konta rynków (sekcja 7). Gdy odkłada się na jeden, pozostałe obszary czekają. Pod opisem „Nowe rynki” widać dla każdego obszaru, gdzie powstanie rynek albo dlaczego jeszcze nie.
- Po opłaceniu rozpoczęcia budowy rynku ten sam kraj zwykle czeka 5 lat przed kolejną próbą w tej samej lokacji. Spadek dostępu z co najmniej 25% poniżej 25% może ponownie otworzyć kandydaturę; inne kraje nie są objęte ograniczeniem.
- Nie powstaje tam, gdzie zwolennicy rebelii o postępie ponad 50% stanowią 10% populacji lub więcej, ani na froncie wojny: przy niskiej kontroli rynek podnosi podatek, którego kraj nie może ściągnąć, a to przyspiesza rebelię.
- <strong>Przenoszenie rynków</strong> (wył.; osobny przełącznik): przenosi ośrodek handlowy rynku do tego miasteczka (lub większego) na nim, z którego dostęp do rynku daje twojemu krajowi najwięcej: sumę podstawa opodatkowania × kontrola × dostęp do rynku ze wszystkich twoich lokacji, łącznie z tymi, które rynek zyskałby od sąsiadów albo im oddał. Mod sprawdza twoje rynki po kolei, każdy przez dwa do czterech miesięcy, i liczy dostęp do rynku krok po kroku (teren, drogi, rzeki, wybrzeża, porty). Przenosi, gdy zysk jest większy niż możliwy błąd szacunku, dodatkowy dochód zwraca cenę i utracone budowle rynku w czasie „Inwestycje w Kontrolę: zwrot (lata)”, na rynku zostaje co najmniej sześć lokacji, a na koncie rynków jest cena z gry (gdy „Podstawy” wynosi 0, konta nie ma: złoto ponad rezerwą musi wynosić co najmniej dwukrotność ceny). Rynku stolicy nigdy nie przenosi; świeżo założony lub przeniesiony zostaje na pięć lat, a miejsce, które rynek opuścił, przez pięć lat nie dostaje nowego. Żaden koniec nie może być na froncie ani w pominiętej lokacji; przez rok po założeniu lub przeniesieniu rynku nie robi ani jednego, ani drugiego. „Według rynku” mówi o każdym rynku, czemu zostaje albo dokąd trafi; rynek pominięty tam przez „Przenoś” nie jest przenoszony (jest to zapisywane w miejscach własnych ustawień, ale nie poza zapisem gry). Koszt wlicza się do wydatków tego miesiąca. Konto rynków oszczędza, gdy włączony jest choć jeden z obu przełączników. Gdy włączone są oba, pierwszeństwo ma następny nowy rynek: na przeniesienie odkłada się w miesiącach, w których nie odkłada się na nowy rynek. Nowy rynek, którego ceny konto nie osiągnęłoby w 36 miesięcy, albo który bez konta czeka na złoto, nie wstrzymuje przeniesienia. Po nowym rynku kolej na już znalezione przeniesienie; a tam, gdzie przeniesienie obsłuży obszar, ma ono pierwszeństwo przed nowym rynkiem.
- Każde z dwojga jest ustawione na „Wyłączone” (na początku), „Pokaż zalecenia” lub „Automatycznie” (co ta sekcja nazywa włączonym). Przy „Pokaż zalecenia” mod liczy tak samo i podaje miejsce, dodatkowy dochód, cenę i liczbę lat do jej zwrotu; niczego nie odkłada i nie płaci, a samo zalecenie niczego innego nie wstrzymuje. Gdy zrobisz to samodzielnie, liczy od nowa na nowej mapie.

## 10. Priorytetowa lokacja i lokacje do rozwoju

### Priorytetowa lokacja

*(„Rozwijaj najpierw” na stronie „Lokacje”)*

„Wybierz na mapie” wskazuje jedną z twoich lokacji. Ma potem pierwszeństwo przy podnoszeniu do miasteczka i miasta oraz nowych budowlach, a awansuje oraz dostaje nabrzeża i kanały nawet przy wyłączonym „Awans na miasteczko i miasto” lub „Kanały i nabrzeża” (mosty tylko, gdy są włączone; sekcja 8). Lokacja wiejska nie buduje nic innego, dopóki nie zostanie miasteczkiem (jeśli gra pozwala na ten krok, konto urbanizacji może go opłacić i nie ma długu), a awans na miasteczko idzie przed baliwami. „Usuń” cofa wybór. Stolicy nigdy nie przenosi.

### Lokacje do rozwoju

*(„Lokacje do rozwoju”)*

„Wybierz na mapie” wskazuje dowolnie wiele twoich lokacji; ponowny wybór usuwa lokację, a „Wyczyść wszystko” opróżnia listę. Przy „Rozwój według warunków” na początku każdego miesiąca dochodzą twoje lokacje spełniające wszystkie ustawione warunki: Integracja, Osada lub Miasteczko / Miasto, Kontrola poniżej, Dostęp do rynku poniżej, populacja poniżej lub co najmniej oraz ta sama Prowincja, Obszar, Region lub Rynek co wybrana lokacja (na początku wszystko wyłączone; zdobyte ziemie, które je spełniają, dochodzą same). Mod nigdy nie wybiera ich sam. Od następnego miesiąca nowe budowle, baliwowie i budowle publiczne zachowują po jednym miejscu miesięcznie dla tych lokacji, a w kolejności liczą się one 1,5 raza bardziej; budowla nadal musi się zwrócić w tym samym czasie. Lokacje na froncie i pominięte na razie nic nie zaczynają. Tam, gdzie buntownicy z ponad połową postępu skupiają jedną dziesiątą populacji, wstrzymane są to pierwszeństwo i prace gabinetu nad rozwojem, ale zwykła budowa może trwać (oznaczenie zostaje). Lista pokazuje dla każdej lokacji Kontrolę i Dostęp do rynku, stan („W budowie”, „Czeka”, „Front”, „Buntownicy”, „Nie twoja”), co mod zaczął tam w tym miesiącu i ile zapłacił oraz dokąd doszli jej kandydaci budowli; pod nią suma miesiąca. „Pokaż na mapie” przełącza na tryb mapy „Lokacje do rozwoju”.

## 11. Prawa miejskie

- <strong>Prawa miejskie</strong> (wł.): za wpływ polityczny nadaje prawa przemysłowe, najwyżej jedno rocznie, w ramach istniejących praw miejskich, miejsc, praw państwa i rezerwacji stolicy. Istniejących praw nigdy nie odbiera. Wyłączenie anuluje nadania, które jeszcze nie nastąpiły.
- <strong>Prawa rynkowe</strong> (wył.; tylko przy włączonym powyższym): dodaje prawa rynkowe tam, gdzie zmierzony dostęp do rynku jest za mały, w osobnym rankingu niż przemysł.
- <strong>Zalecane prawa miejskie</strong>: „Poleć prawa miejskie” pokazuje, tylko do odczytu, najlepsze miejsca dla praw przemysłu, rynku, pozyskiwania surowców, żywności, edukacji i portu oraz ulepszenia istniejących praw. Niczego nie nadaje i nic nie wydaje; „Otwórz prawa miejskie” otwiera zwykły panel gry, gdzie obowiązuje potwierdzenie i cena gry.
