---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-ref-api"
chapterGroup: "Technische Referenz"
chapterCode: "R3"
chapterLead: "Kompatibilität & API (v6)"
refBadges: [{"cls": "is-cadence", "text": "bp_api_version = 6"}, {"cls": "is-on", "text": "Dynamische Defines"}, {"cls": "is-on", "text": "Bereit für Hofautomatik"}]
---

# Mod-Kompatibilität & externe API (v6)


## 1. Dynamische Spielregeln & Overhaul-Kompatibilität

Die Wirtschafts-Automatisierung vermeidet fest einprogrammierte Balance-Werte, wann immer die Engine sie bereitstellt:

- **Live-Defines**: Unterhalt der Handelskapazität, Standeszufriedenheit für Abgaben, maximaler Seuchenwiderstand, Münzprägungsinflation, Kabinettsfähigkeits-Modifikator, Markt-Distanz- und Anziehungsregeln, RG-Kostenskalierung, Marine-Abnutzungs-/Reparaturschwellen und maximales Seeleutelager werden dynamisch über `define:`-Werte gelesen.
- **Dynamische Gebäudeeffekte**: Modifizierte Gebäudetypen und veränderte Vanille-Effekte werden zur Laufzeit analysiert (`bp_fx_*`, `bp_wt_*`), um Bildungs-, Nahrungs-, Lager-, Gesundheits-, Glaubens-, Festungs-, Marinepräsenz- und Kontrollgebäude automatisch einzuordnen.
- **Rangschwellen**: Senkt ein anderer Mod die für den Aufstieg von Stadt zu Großstadt nötige Bevölkerung unter `30.000`, übernimmt die Wirtschafts-Automatisierung den neuen Wert automatisch, sobald er erkannt wird.
- **Bekannte Einschränkung**: Nicht zusammen mit anderen **automatischen Bau-Mods** verwenden, die um dieselbe Staatskasse und Bauplätze konkurrieren. Mods, die das Fenster **Ziele** (Military Objectives) verändern, können mit der automatischen Patrouillenerstellung kollidieren (Sie können Patrouillen dann manuell anlegen; übergebene Flotten schließen sich weiterhin an).

## 2. Integration mit Hofautomatik

Ist der Begleit-Mod **Hofautomatik** (Court Automation) aktiv:

- Die Entscheidung öffnet ein gemeinsames Fenster (**Wirtschafts- und Hof-Automatisierung: Einstellungen**) mit einer zusätzlichen Seite **Hof**.
- Ein eigenes Konto **Hof** (Standard **`15 %`**, Bereich `0–30 %`) ergänzt Straßen, Märkte, Verstädterung, Kontrolle, Bildung, Nahrung, Gesundheit und Glaube und unterliegt der gemeinsamen `Obergrenze der Konten` (`60 %`).
- Das Hof-Konto spart nur, solange Hofautomatik Mittel anfordert (`cau_api_court_want`), und zahlt über `bp_api_court_budget` ausschließlich für jenen Mod.

## 3. Externe API-Referenz (`bp_api_version = 6`)

Veröffentlichte `bp_api_*`-Namen werden über Versionen hinweg nicht stillschweigend umbenannt oder entfernt. Nicht aufgeführte `bp_`-Symbole sind intern und können sich jederzeit ändern.

### Trigger

| Name | Scope | Bedeutung |
| --- | --- | --- |
| `bp_api_is_active` | `country` | Wahr, wenn die Wirtschafts-Automatisierung für ein menschliches Spielerland aktiv ist (`bp_api_enabled` gesetzt) |

### Schreibgeschützte Ausgabevariablen (`country`)

| Variable | Bedeutung |
| --- | --- |
| `bp_api_version` *(Script-Wert)* | Aktuelle API-Version (`6`) |
| `bp_api_base_sum` *(Script-Wert)* | Summe der Anteile für `Straßen`, `Märkte`, `Verstädterung` und `Kontrolle` |
| `bp_api_last_built` | Anzahl der in der letzten Prüfung begonnenen Bauten |
| `bp_api_last_spent` | In der letzten Prüfung ausgegebene Dukaten (inkl. Zweck- und öffentlicher Konten) |
| `bp_api_court_on` | `1`, wenn das Hof-Konto aktiv ist |
| `bp_api_court_bank` | Aktuell im Hof-Konto angesparter Betrag |
| `bp_api_court_budget` | Betrag, den Hofautomatik aktuell ausgeben darf (`0` bei Schulden/Knappheit) |

### Wichtige Konfigurationsvariablen (`country`)

| Variable | Standard | Bedeutung |
| --- | --- | --- |
| `bp_api_enabled` | Nicht gesetzt (AUS) | Hauptschalter (Präsenz aktiviert den Mod) |
| `bp_api_marked_only` | Nicht gesetzt (AUS) | Auto-Erweitern-Modus `Markierte` |
| `bp_api_cadence_mode` | `1` (Täglich) | `0` monatlich, `1` täglich Tage 1–20, `2` bei Bauende |
| `bp_api_max_payback_months` | `60` | Basis-Amortisationsgrenze in Monaten (`12–240`) |
| `bp_api_reserve_months` | `1` | Behaltene Monatseinnahmen in der Staatskasse (`0–24`) |
| `bp_api_reserve_min` | `50` | Untere Reservegrenze in Dukaten |
| `bp_api_non_treasury_weight` | `1` | Gewicht für Gewinn außerhalb der Staatskasse (`0–1`, nur Rang) |
| `bp_api_road_share` | `0.06` | Anteil des Straßenkontos (`0–0.5`, Standard Wachstum) |
| `bp_api_market_share` | `0.1` | Anteil des Marktkontos (`0–0.5`, Standard Wachstum) |
| `bp_api_urban_share` | `0.1` | Anteil des Verstädterungskontos (`0–0.5`, Standard Wachstum) |
| `bp_api_control_share` | `0.04` | Anteil des Kontrollkontos (`0–0.5`, Standard Wachstum) |
| `bp_api_base_share` | `0.2` | Bisheriger Gesamtanteil, aus Kompatibilität synchron gehalten |
| `bp_api_edu_share` / `_food_` / `_health_` / `_faith_` | `0.05` | Anteile der öffentlichen Konten (`0–0.3`) |
| `bp_api_frame_cap` | `0.6` | Gemeinsame Obergrenze aller Konten (`0.3–0.9`) |
| `bp_api_stock_months` | `12` | Monatsbestand, ab dem eine Knappheit ausgesetzt wird |
| `bp_api_debt_build` | Nicht gesetzt (AUS) | Auch bei Schulden normal weiterbauen |
| `bp_api_war_prep` | Nicht gesetzt (AUS) | Kriegsgüter-Priorität + Kriegsunterhalt + Burg-Aufwertung. Die Mod passt den Militärunterhalt nur an, wenn „Gesamte Finanzen“ und „Militärunterhalt“ aktiv sind. |
| `bp_api_respect_building_limit` | Nicht gesetzt (AUS) | Unterstützte Gebäudestufen beachten |
| `bp_api_market_enabled` / `bp_api_market_move_enabled` | Nicht gesetzt (AUS) | `2` = nur Empfehlung, anderer Wert = automatisch |
| `bp_api_cab_enabled` | Nicht gesetzt (AUS) | Kabinettsautomatisierung aktivieren |
| `bp_api_navy_enabled` | Nicht gesetzt (AUS) | Modul Marinepräsenz aktivieren |
| `bp_api_road_mode` | `1` (Standard) | `1` Standard, `2` Beste Routen, `3` Ganzes Netz |
| `bp_api_road_max` | `5` | Monatslimit für Beste Routen / Ganzes Netz (`1–50`) |
| `bp_api_road_upgrade` | `1` | Ältere Straßen ersetzen (`0` = nur neue Abschnitte) |
| `bp_api_tr_turns` | `1` | Gemeinsames Jahreslimit automatischer Stadtrechte (`1–4`) |
| `bp_api_tr_ind_off` / `_mkt_off` / `_port_off` | Nicht gesetzt | Industrie, Märkte oder Häfen umschalten/ausschalten |
| `bp_api_tr_rgo_enabled` / `_off`, `_food_enabled` / `_off`, `_edu_enabled` / `_off` | Nicht gesetzt (Empf.) | Automatisch oder AUS für RG, Nahrung oder Bildung |
| `bp_nv_direct` | Nicht gesetzt (Patrouille) | Direkte Präsenz aus eigenen Häfen statt Seepatrouillen |
| `bp_nv_all_seas` | Nicht gesetzt (Mit Gewinn) | Alle erreichbaren Meere bis zum Ziel heben und halten |
| `bp_rf_army` | Nicht gesetzt (AUS) | Gebäude für Mannstärke der regulären Armee planen |
| `bp_rf_target` | `0` (Auto) | Feste Ziel-Truppenstärke (`0–5,000,000`) |
| `bp_rf_factor` | `1` | Automatischer Investitionsfaktor (`0–3×`) |
| `bp_rf_sea_share` | `1` | Anteil fehlender Schiffe in Hafen-/Matrosenplanung (`0–1`) |

### Dynamische Effekt-Klassifizierungslisten (`bp_fx_*`)

Gefüllt, sobald `bp_fx_have = 1`: `bp_fx_read`, `bp_fx_differs`, `bp_fx_unknown`, `bp_fx_edu`, `bp_fx_food`, `bp_fx_store`, `bp_fx_health`, `bp_fx_life`, `bp_fx_pest`, `bp_fx_faith`, `bp_fx_fort`, `bp_fx_shore`, `bp_fx_lifts`, `bp_fx_control`, `bp_fx_boost`, `bp_fx_hand` und `bp_fx_idle`.
