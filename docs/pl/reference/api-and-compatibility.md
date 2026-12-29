---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-ref-api"
chapterGroup: "Dokumentacja techniczna"
chapterCode: "R3"
chapterLead: "Zgodność i API (v6)"
refBadges: [{"cls": "is-cadence", "text": "bp_api_version = 6"}, {"cls": "is-on", "text": "Dynamiczny odczyt definicji"}, {"cls": "is-on", "text": "Gotowe dla Automatyzacji dworu"}]
---

# Zgodność modów i zewnętrzne API (v6)


## 1. Dynamiczne zasady gry i zgodność z modami przebudowującymi

Automatyzacja gospodarki unika wpisywania na sztywno liczb balansu wszędzie tam, gdzie udostępnia je silnik gry:

- **Żywe definicje**: utrzymanie wydajności handlowej, próg satysfakcji poboru, maksymalna wrodzona odporność na choroby, współczynnik inflacji z mennictwa, modyfikator umiejętności gabinetu, zasady odległości i atrakcyjności rynku, skalowanie kosztów pozyskiwania surowców, progi zużycia/napraw floty oraz maksymalny zapas marynarzy są odczytywane dynamicznie przez wartości `define:`.
- **Dynamiczne efekty budowli**: typy budowli z modów i zmienione efekty z gry podstawowej są sprawdzane w czasie działania (`bp_fx_*`, `bp_wt_*`), aby automatycznie rozpoznawać budowle edukacyjne, żywnościowe, magazynowe, zdrowotne, religijne, fortyfikacje, obecność morską i kontrolę.
- **Progi rang**: jeśli inny mod obniży populację wymaganą do awansu miasteczka na miasto poniżej `30 000`, mod automatycznie dostosuje się po zaobserwowaniu zmiany.
- **Znane ograniczenie**: unikaj łączenia z innymi modami do **automatycznego budowania**, które rywalizują o ten sam Skarbiec i miejsca budowy. Mody zmieniające panel **Cele** (Cele wojskowe) mogą kolidować z automatycznym tworzeniem patroli (możesz tworzyć patrole ręcznie, a powierzone floty same do nich dołączą).

## 2. Integracja z modem Automatyzacja dworu

Gdy aktywny jest towarzyszący mod **Automatyzacja dworu**:

- Decyzja otwiera połączone okno (**Automatyzacja gospodarki i dworu: ustawienia**) z dodatkową stroną **Dwór**.
- Obok kont Podstawy, Edukacja, Żywność, Zdrowie i Wiara dodawane jest osobne konto **Dwór** (domyślnie **`15%`**, zakres `0–30%`), objęte wspólnym `Limit kont` (`60%`).
- Konto Dwór odkłada środki tylko wtedy, gdy Automatyzacja dworu o nie prosi (`cau_api_court_want`), i płaci wyłącznie za tamten mod przez `bp_api_court_budget`.

## 3. Dokumentacja zewnętrznego API (`bp_api_version = 6`)

Opublikowane nazwy `bp_api_*` gwarantują brak cichej zmiany nazw lub usunięcia między wydaniami. Niewymienione symbole `bp_` są wewnętrzne i mogą się zmieniać bez uprzedzenia.

### Wyzwalacz (Trigger)

| Nazwa | Zakres | Znaczenie |
| --- | --- | --- |
| `bp_api_is_active` | `country` | Prawda, gdy Automatyzacja gospodarki działa dla kraju gracza (`bp_api_enabled` ustawione) |

### Zmienne wyjściowe tylko do odczytu (`country`)

| Zmienna | Znaczenie |
| --- | --- |
| `bp_api_version` *(script value)* | Bieżąca wersja API (`6`) |
| `bp_api_base_sum` *(script value)* | Suma udziałów `dróg`, `rynków`, `urbanizacji` i `kontroli` |
| `bp_api_last_built` | Budowy rozpoczęte podczas ostatniego przeglądu |
| `bp_api_last_spent` | Dukaty wydane podczas ostatniego przeglądu (w tym konta celowe i publiczne) |
| `bp_api_court_on` | `1`, gdy konto Dwór jest aktywne |
| `bp_api_court_bank` | Bieżące saldo odłożone na koncie Dwór |
| `bp_api_court_budget` | Kwota, którą Automatyzacja dworu może teraz wydać (`0` przy długu/niedoborze) |

### Główne zmienne konfiguracyjne (`country`)

| Zmienna | Domyślnie | Znaczenie |
| --- | --- | --- |
| `bp_api_enabled` | Nieustawione (WYŁ.) | Główny przełącznik (ustawienie włącza mod) |
| `bp_api_marked_only` | Nieustawione (WYŁ.) | Tryb `Oznaczone` (tylko znaczniki automatycznej rozbudowy) |
| `bp_api_cadence_mode` | `1` (Codziennie) | `0` miesięcznie, `1` codziennie dni 1–20, `2` po zakończeniu prac |
| `bp_api_max_payback_months` | `60` | Bazowy limit zwrotu w miesiącach (`12–240`) |
| `bp_api_reserve_months` | `1` | Miesiące przychodu zachowywane w Skarbcu (`0–24`) |
| `bp_api_reserve_min` | `50` | Minimalna rezerwa złota w dukatach |
| `bp_api_non_treasury_weight` | `1` | Waga zysku poza Skarbcem (`0–1`, tylko kolejność) |
| `bp_api_road_share` | `0.06` | Udział konta Drogi (`0–0.5`, domyślnie Wzrost) |
| `bp_api_market_share` | `0.1` | Udział konta Rynki (`0–0.5`, domyślnie Wzrost) |
| `bp_api_urban_share` | `0.1` | Udział konta Urbanizacja (`0–0.5`, domyślnie Wzrost) |
| `bp_api_control_share` | `0.04` | Udział konta Kontrola (`0–0.5`, domyślnie Wzrost) |
| `bp_api_base_share` | `0.2` | Starszy udział łączny, synchronizowany dla zgodności |
| `bp_api_edu_share` / `_food_` / `_health_` / `_faith_` | `0.05` | Udziały kont publicznych (`0–0.3`) |
| `bp_api_frame_cap` | `0.6` | Łączny limit wszystkich kont niedochodowych (`0.3–0.9`) |
| `bp_api_stock_months` | `12` | Miesiące zapasu zwalniające z blokady niedoboru |
| `bp_api_debt_build` | Nieustawione (WYŁ.) | Buduje normalnie także przy długach |
| `bp_api_war_prep` | Nieustawione (WYŁ.) | Priorytet towarów wojennych + utrzymanie wojenne + ulepszenia zamków. Mod zmienia koszty utrzymania wojsk tylko wtedy, gdy włączono „Całość finansów” i „Utrzymanie wojska”. |
| `bp_api_respect_building_limit` | Nieustawione (WYŁ.) | Przestrzegaj Wspieranych poziomów budowli |
| `bp_api_market_enabled` / `bp_api_market_move_enabled` | Nieustawione (WYŁ.) | `2` = tylko zalecenia, inna wartość = automatycznie |
| `bp_api_cab_enabled` | Nieustawione (WYŁ.) | Włącz automatyzację gabinetu |
| `bp_api_navy_enabled` | Nieustawione (WYŁ.) | Włącz moduł obecności morskiej |
| `bp_api_road_mode` | `1` (Standard) | `1` Standard, `2` Najlepsze trasy, `3` Pełna siatka |
| `bp_api_road_max` | `5` | Miesięczny limit dróg dla Najlepszych tras / Pełnej siatki (`1–50`) |
| `bp_api_road_upgrade` | `1` | Zastępuj starsze drogi (`0` = tylko nowe odcinki) |
| `bp_api_tr_turns` | `1` | Wspólny roczny limit automatycznych praw miejskich (`1–4`) |
| `bp_api_tr_ind_off` / `_mkt_off` / `_port_off` | Nieustawione | Wyłącz / przełącz Przemysł, Rynki lub Porty |
| `bp_api_tr_rgo_enabled` / `_off`, `_food_enabled` / `_off`, `_edu_enabled` / `_off` | Nieustawione (Zalec.) | Włącz auto lub wyłącz Surowce, Żywność lub Edukację |
| `bp_nv_direct` | Nieustawione (Patrol) | Tryb Bezpośrednio z własnych portów zamiast patroli |
| `bp_nv_all_seas` | Nieustawione (Z zyskiem) | Podnoś i utrzymuj wszystkie morza w zasięgu do celu |
| `bp_rf_army` | Nieustawione (WYŁ.) | Buduj budynki siły ludzkiej dla armii regularnej |
| `bp_rf_target` | `0` (Auto) | Docelowa liczebność armii (`0–5,000,000`) |
| `bp_rf_factor` | `1` | Mnożnik automatycznych inwestycji (`0–3×`) |
| `bp_rf_sea_share` | `1` | Udział brakującej floty planowany w portach/marynarzach (`0–1`) |

### Listy dynamicznej klasyfikacji efektów (`bp_fx_*`)

Wypełniane po ustawieniu `bp_fx_have = 1`: `bp_fx_read`, `bp_fx_differs`, `bp_fx_unknown`, `bp_fx_edu`, `bp_fx_food`, `bp_fx_store`, `bp_fx_health`, `bp_fx_life`, `bp_fx_pest`, `bp_fx_faith`, `bp_fx_fort`, `bp_fx_shore`, `bp_fx_lifts`, `bp_fx_control`, `bp_fx_boost`, `bp_fx_hand`, oraz `bp_fx_idle`.
