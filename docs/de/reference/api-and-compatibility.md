---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-ref-api"
chapterGroup: "Technische Referenz"
chapterCode: "R3"
chapterLead: "Kompatibilität & API (v5)"
---

# Mod-Kompatibilität & externe API (v5)

<div class="ea-glance">
  <span class="ea-badge is-cadence">bp_api_version = 5</span>
  <span class="ea-badge is-on">Dynamische Defines</span>
  <span class="ea-badge is-on">Bereit für Hofautomatik</span>
</div>

## 1. Dynamische Spielregeln & Overhaul-Kompatibilität

Die Wirtschafts-Automatisierung vermeidet fest einprogrammierte Balance-Werte, wann immer die Engine sie bereitstellt:

- **Live-Defines**: Unterhalt der Handelskapazität, Standeszufriedenheit für Abgaben, maximaler Seuchenwiderstand, Münzprägungsinflation, Kabinettsfähigkeits-Modifikator, Markt-Distanz- und Anziehungsregeln, RG-Kostenskalierung, Marine-Abnutzungs-/Reparaturschwellen und maximales Seeleutelager werden dynamisch über `define:`-Werte gelesen.
- **Dynamische Gebäudeeffekte**: Modifizierte Gebäudetypen und veränderte Vanille-Effekte werden zur Laufzeit analysiert (`bp_fx_*`, `bp_wt_*`), um Bildungs-, Nahrungs-, Lager-, Gesundheits-, Glaubens-, Festungs-, Marinepräsenz- und Kontrollgebäude automatisch einzuordnen.
- **Rangschwellen**: Senkt ein anderer Mod die für den Aufstieg von Stadt zu Großstadt nötige Bevölkerung unter `30.000`, übernimmt die Wirtschafts-Automatisierung den neuen Wert automatisch, sobald er erkannt wird.
- **Bekannte Einschränkung**: Nicht zusammen mit anderen **automatischen Bau-Mods** verwenden, die um dieselbe Staatskasse und Bauplätze konkurrieren. Mods, die das Fenster **Ziele** (Military Objectives) verändern, können mit der automatischen Patrouillenerstellung kollidieren (Sie können Patrouillen dann manuell anlegen; übergebene Flotten schließen sich weiterhin an).

## 2. Integration mit Hofautomatik

Ist der Begleit-Mod **Hofautomatik** (Court Automation) aktiv:

- Die Entscheidung öffnet ein gemeinsames Fenster (**Wirtschafts- und Hof-Automatisierung: Einstellungen**) mit einer zusätzlichen Seite **Hof**.
- Ein eigenes Konto **Hof** (Standard **`15 %`**, Bereich `0–30 %`) ergänzt Grundlagen, Bildung, Nahrung, Gesundheit und Glaube und unterliegt der gemeinsamen `Obergrenze der Konten` (`60 %`).
- Das Hof-Konto spart nur, solange Hofautomatik Mittel anfordert (`cau_api_court_want`), und zahlt über `bp_api_court_budget` ausschließlich für jenen Mod.

## 3. Externe API-Referenz (`bp_api_version = 5`)

Veröffentlichte `bp_api_*`-Namen werden über Versionen hinweg nicht stillschweigend umbenannt oder entfernt. Nicht aufgeführte `bp_`-Symbole sind intern und können sich jederzeit ändern.

### Trigger

| Name | Scope | Bedeutung |
| --- | --- | --- |
| `bp_api_is_active` | `country` | Wahr, wenn die Wirtschafts-Automatisierung für ein menschliches Spielerland aktiv ist (`bp_api_enabled` gesetzt) |

### Schreibgeschützte Ausgabevariablen (`country`)

| Variable | Bedeutung |
| --- | --- |
| `bp_api_version` *(Script-Wert)* | Aktuelle API-Version (`5`) |
| `bp_api_last_built` | Anzahl der in der letzten Prüfung begonnenen Bauten |
| `bp_api_last_spent` | In der letzten Prüfung ausgegebene Dukaten (inkl. Grundlagen- und öffentlicher Konten) |
| `bp_api_court_on` | `1`, wenn das Hof-Konto aktiv ist |
| `bp_api_court_bank` | Aktuell im Hof-Konto angesparter Betrag |
| `bp_api_court_budget` | Betrag, den Hofautomatik aktuell ausgeben darf (`0` bei Schulden/Knappheit) |

### Wichtige Konfigurationsvariablen (`country`)

| Variable | Standard | Bedeutung |
| --- | --- | --- |
| `bp_api_enabled` | Nicht gesetzt (AUS) | Hauptschalter (Präsenz aktiviert den Mod) |
| `bp_api_marked_only` | Nicht gesetzt (AUS) | Auto-Erweitern-Modus `Markierte` |
| `bp_api_cadence_mode` | `1` (Täglich) | `0` monatlich, `1` täglich Tage 1–20, `2` bei Fertigstellung |
| `bp_api_max_payback_months` | `60` | Basis-Amortisationsgrenze in Monaten (`12–240`) |
| `bp_api_reserve_months` | `1` | Behaltene Monatseinnahmen in der Staatskasse (`0–24`) |
| `bp_api_reserve_min` | `50` | Untere Reservegrenze in Dukaten |
| `bp_api_non_treasury_weight` | `1` | Gewicht für Gewinn außerhalb der Staatskasse (`0–1`, nur Rang) |
| `bp_api_base_share` | `0.2` | Anteil des Monatsbudgets für die Grundlagenkonten |
| `bp_api_edu_share` / `_food_` / `_health_` / `_faith_` | `0.05` | Anteile der öffentlichen Konten (`0–0.3`) |
| `bp_api_frame_cap` | `0.6` | Gemeinsame Obergrenze aller Konten (`0.3–0.9`) |
| `bp_api_stock_months` | `12` | Monatsbestand, ab dem eine Knappheit ausgesetzt wird |
| `bp_api_debt_build` | Nicht gesetzt (AUS) | Auch bei Schulden normal weiterbauen |
| `bp_api_war_prep` | Nicht gesetzt (AUS) | Kriegsgüter-Priorität + Kriegsunterhalt + Burg-Aufwertung |
| `bp_api_respect_building_limit` | Nicht gesetzt (AUS) | Unterstützte Gebäudestufen beachten |
| `bp_api_market_enabled` / `bp_api_market_move_enabled` | Nicht gesetzt (AUS) | `2` = nur Empfehlung, anderer Wert = automatisch |
| `bp_api_cab_enabled` | Nicht gesetzt (AUS) | Kabinettsautomatisierung aktivieren |
| `bp_api_navy_enabled` | Nicht gesetzt (AUS) | Modul Marinepräsenz aktivieren |

### Dynamische Effekt-Klassifizierungslisten (`bp_fx_*`)

Gefüllt, sobald `bp_fx_have = 1`: `bp_fx_read`, `bp_fx_differs`, `bp_fx_unknown`, `bp_fx_edu`, `bp_fx_food`, `bp_fx_store`, `bp_fx_health`, `bp_fx_life`, `bp_fx_pest`, `bp_fx_faith`, `bp_fx_fort`, `bp_fx_shore`, `bp_fx_lifts`, `bp_fx_control`, `bp_fx_boost`, `bp_fx_hand` und `bp_fx_idle`.
