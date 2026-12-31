---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-research"
chapterGroup: "Opcjonalne systemy"
chapterCode: "09"
chapterLead: "Otwórz listę postępów, aby sprawdzić sugestię lub zlecić modowi aktualizację kolejki."
---

# Badania

[Okno ustawień i listy](./settings) → **Badania**

Początkowo funkcja jest wyłączona. Włącz przełącznik główny i wybierz tryb badań. Funkcja badań nigdy nie otwiera okna samodzielnie.

| Tryb badań | Kolejka badań |
| --- | --- |
| **Wył.** | Ukrywa sugestie i zachowuje kolejkę. |
| **Tylko sugestie** | <span class="ea-control-label">Otwórz listę postępów</span><br>Otwórz panel „Postępy”, aby zobaczyć sugestie. Samodzielnie zarządzasz kolejką. |
| **Dodaj na żądanie** | <span class="ea-control-label">Otwórz listę i dodaj</span><br>Ten przycisk w ustawieniach otwiera listę i dodaje grupę postępów na podstawie bieżących możliwości. |
| **Dodaj po otwarciu** | <span class="ea-control-label">Otwórz i odśwież kolejkę</span><br>Po otwarciu panelu „Postępy” bieżące i chronione badania zachowają kolejność. MOD ponownie wybierze pozostałe. |

Oba tryby dodawania grupowego wstrzymują automatyczne badania w grze. Po zakończeniu delegowania mod włącza je ponownie tylko wtedy, gdy sam je wyłączył. Jeśli podczas delegowania ponownie włączysz badania automatyczne, mod znów je wstrzyma przy kolejnej kontroli.

## Docelowa długość kolejki {#batch}

Domyślny cel to łącznie 3 postępy. Przy jednym badaniu w toku i jednym dodanym ręcznie pozostaje jedno miejsce. Jeśli masz już cztery wpisy, wszystkie pozostaną w kolejce.

::: tip Propozycja po obecnej kolejce
Nawet przy pełnej kolejce tryb sugestii podpowiada jeden kolejny postęp. Kolejka pozostaje bez zmian.
:::

Obejmuje badania bieżące i ręczne. Zmniejszenie limitu zachowuje chronione wpisy.

## Kolejka badań {#queue}

Chronione są wszystkie przejęte wpisy, bieżące badania i wymagania wpisów ręcznych.

<span class="ea-control-label">Usuń</span> → <span class="ea-control-label">Otwórz listę i usuń</span>

Usunięcie wymagania usuwa też zależne wpisy. Kolejne obliczenie może wybrać je ponownie.

## Cele priorytetowe {#priority}

Wybierz epokę na drzewie, zamknij je i wróć do ustawień. Wybierz nazwę, aby zobaczyć wymagania i szacowany czas. Potwierdź tym przyciskiem.

<span class="ea-control-label">Otwórz drzewo postępów</span> → <span class="ea-control-label">Badania</span> → <span class="ea-control-label">Szukaj</span> → <span class="ea-control-label">Dodaj priorytet</span>

::: warning Otwórz drzewo postępów
Kliknięcie postępu w drzewie gry dodaje go do kolejki. Priorytety ustawiaj tutaj.
:::

Cele i ich wymagania mają pierwszeństwo w tej kolejności. Zablokowane cele zostają na liście, a sprawdzany jest następny.

<span class="ea-control-label">Odepnij</span> · Usuń priorytet i zachowaj obecną kolejkę.

## Zakres epok {#age-range}

Najpierw ukończ epokę · Do 1 epoki naprzód · Do 2 epok naprzód · Do obecnej epoki

Początkiem jest najstarsza epoka z dostępnymi lub zaplanowanymi postępami. Blokady, m.in. brak instytucji, są pomijane do spełnienia wymagań.

**Tylko wybrane cele i ich wymagania mogą przekroczyć limit epok.** Po przyjęciu instytucji warunki zostaną ponownie sprawdzone przy następnym otwarciu listy lub dodawaniu grupowym.

## Priorytety badań {#fields}

Gospodarka · Armia · Obecność morska · Sprawy wewnętrzne · Dyplomacja · Nauka

Na pierwszym miejscu jest początkowo gospodarka. Możesz zmienić mnożniki dziedzin i wybrać, które warunki w kraju uwzględnić. Wybierz pozycję i dziedzinę. Wagi to ×4, ×2 i ×1, a dla pozostałych ×0,5. Pusta lista daje równe wagi.

## Starsze postępy {#earlier}

Według wartości · Starsze co 3. wybór · Preferuj starsze · Od najstarszych

Domyślnie dostępne są epoki aż do bieżącej. Każda epoka opóźnienia mnoży wartość przez 1,5. Co trzeci zwykły wybór daje pierwszeństwo najstarszej dostępnej epoce odległej o co najmniej dwie epoki.

Odstęp liczy się od obecnej epoki. Do częstotliwości wlicza się tylko ukończone zwykłe wybory MOD-u.

::: info Otwórz listę postępów
Nie udało się sprawdzić listy. Wyczyść wyszukiwanie i filtry, potem otwórz ją ponownie.
:::
