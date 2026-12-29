---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-ref-cond"
chapterGroup: "Technische Referenz"
chapterCode: "R1"
chapterLead: "Genaue Bedingungen, Formeln, Schwellenwerte und Sonderfälle"
refBadges: [{"cls": "is-cadence", "text": "Code-geprüfte Spezifikation"}, {"cls": "is-on", "text": "Europa Universalis V 1.4"}, {"cls": "is-cadence", "text": "Abschnitte 1–16"}]
---

# Genaue Bedingungen, Schwellenwerte & Formeln


Diese Referenz listet die genauen Prüfungen, Formeln, Standardwerte, Abklingzeiten und Ausnahmeregeln der **Wirtschafts-Automatisierung** auf, damit Sie jede Entscheidung des Mods nachvollziehen oder prüfen können.

::: tip Hinweis zu Spielregelwerten
Werte wie Unterhalt von Handelskapazität, Münzprägungsinflation, Distanzfaktoren des Marktzugriffs und RG-Kostenskalierung werden zur Laufzeit dynamisch aus den aktiven Spiel-Defines gelesen. Die unten genannten Zahlen entsprechen EU5 1.4 ohne Änderungen; verändert ein anderer Mod diese Defines, passt sich die Wirtschafts-Automatisierung automatisch an.
:::

## 1. Prüftakt, Auslöser & Übergabe der Automatisierung {#cadence}

<FlowChart kind="loop" />

### Prüfplan

| Schleife | Häufigkeit | Geprüfter Umfang | Zentrale Bedingung |
| --- | --- | --- | --- |
| **Monatliche Vollprüfung** | 1. jedes Monats | Alle eingeschalteten Schritte (PM, Gebäude, RG, Kontrolle, Märkte, Straßen, Aufwertungen, Verstädterung, Kanäle/Kais, öffentliche Gebäude, Zölle, Handelsbestellungen, Markthandel, Schließen/Subventionieren/Zerstören, Finanzen, Kreditverwaltung, Stadtrechte, Kabinett, Marinepräsenz) | Hauptschalter `Automatisch bauen und verbessern` ist **AN** |
| **Bauprüfung (extra)** | Täglich (`bp_api_cadence_mode = 1`, Standard) / Bei Bauende (`2`) / Nur monatlich (`0`) | Nur reguläre rentable Gebäude (nie RG/Langzeit) | **Tage 2–20 (nach dem 1.)**; `Schatzkammer ≥ Reserve + typ._Kosten` UND `Monatsbudget-Rest ≥ typ._Kosten`. Auch bei Abbruch. Gilt ab Folgemonat |
| **Produktionsmethoden** | Wöchentlich (alle 7 Tage) + sofort beim Einschalten | Eigene arbeitende Gebäude, Platz für Platz | Läuft auch bei Schulden oder im Krieg |
| **Unterhalt bei Kriegsbeginn** | Sofort (am Tag des Kriegsbeginns / Beitritts) | Die Mod passt den Militärunterhalt nur an, wenn „Gesamte Finanzen“ und „Militärunterhalt“ aktiv sind. Militärunterhalt springt auf den eingestellten **Kriegsanteil** | Steuersätze, Münzprägung und Hofkosten weiter monatlich |

### Übernommene Spielautomatisierung

Bei jeder Monatsprüfung (und sofort beim Umschalten einer Einstellung) schaltet der Mod die passende Spielautomatisierung ab, solange er den Schritt selbst führt:

| Mod-Einstellung (AN) | Abgeschaltete Spielautomatisierung |
| --- | --- |
| Hauptschalter (`Automatisch bauen und verbessern`) | `Gebäude`, `Gebäude auto-erweitern` |
| `RG-Ausbau` ODER `Was gebaut wird = Markierte` | `RG`, `RG auto-erweitern` |
| `Produktionsmethoden` | `Produktionsmethoden` |
| `Schließen und Wiederöffnen` | `Gebäude öffnen und schließen`, `Gebäude subventionieren` |
| `Gesamte Finanzen` | `Saldo`, `Automatische Münzprägung`, Steuersatzautomatisierung je Stand |
| `Kreditverwaltung` | `Kreditverwaltung` |
| `Ausfuhrzölle` | `Zölle` |
| `Kabinett` (`Arbeit des Kabinetts` / `Freie Sitze besetzen`) | `Kabinett` (und `Kabinettsmitglieder`, solange freie Sitze besetzt werden) |
| `Schiffbau` (unter Marinepräsenz) | `Bau (Marine)` |
| `Admiräle` (Marinepräsenz) | `Admiräle ersetzen` & automatisches Training (alle Flotten) |

### Modus `Was gebaut wird = Markierte`

Steht **Baubedingungen → Was gebaut wird** auf `Markierte` (`bp_api_marked_only`), arbeitet der Mod strikt nach Ihren Markierungen:

| Aspekt | Verhalten im Modus `Markierte` |
| --- | --- |
| **Was gebaut WIRD** | Nur Gebäude und RG, die Sie im Spiel auf **Auto-Erweitern** gestellt haben. Markierungen werden bei der Prüfung gelesen; Baubeginn folgt ab der nächsten Prüfung |
| **Übersprungene Prüfungen** | Rentabilität, Amortisationszeit, Vorprodukt-Knappheitsprüfung und Startlimit je Markt werden **ignoriert** |
| **Weiterhin geprüft** | `Reserve`, Arbeitskräfte (+ Beförderungsfenster), Monatsbudget und Baubarkeit laut Engine |
| **Was GESTOPPT wird** | Unmarkierte Erweiterungen/Neubauten, erste Gebäude am Markt, Kontrolle (Büttel), Märkte, Straßen, Verstädterung, Aufwertungen, Kanäle/Kais, öffentliche Gebäude, Zerstören |
| **Zweckkonten** | Sparen nichts mehr; bereits zurückgelegte Bestände werden als gewöhnliches Geld freigegeben |
| **RG-Verhalten** | Markierte RG baut der Mod auch bei ausgeschaltetem `RG-Ausbau`; `RG` und `RG auto-erweitern` des Spiels bleiben AUS |
| **Zuerst ausbauen** | Ein ländlicher vorrangiger Ort wartet **nicht** darauf, erst Stadt zu werden |
| **Unveränderte Systeme** | Produktionsmethoden, Handel, Zölle, Bestellungen, Schließen/Öffnen, Finanzen und automatische Stadtrechte laufen wie eingestellt weiter |

### Regeln für die Rückgabe

- Beim Abschalten eines Schalters oder des Hauptschalters werden **nur** jene Spielautomatisierungen wieder eingeschaltet, die der Mod selbst abgeschaltet hat.
- **Ausfuhrzölle AUS**: stellt die Werte von vor dem Mod wieder her (Werte, die weder `0` noch das Zolllimit waren, werden auf `0` zurückgesetzt).
- **Schließen und Wiederöffnen AUS**: entfernt Mod-Subventionen sofort und öffnet vom Mod geschlossene Gebäude wieder (blockierte Öffnungen werden monatlich erneut versucht).
- **Markthandel AUS**: gibt vom Mod geführte Märkte an die Spielautomatisierung zurück und behält laufende Handelsgeschäfte; manuell deaktivierte Märkte bleiben aus.
- **Staatskasse & Schulden**: Ist der Hauptschalter AUS, beginnt der Mod nichts Neues und gibt nur noch übernommene Bereiche zurück.

---

## 2. Produktionsmethoden {#production-methods}

<FlowChart kind="pm" />

Wird jede Woche für jedes eigene arbeitende Gebäude geprüft (einschließlich Gebäuden im Ausland, die sich nur nach Typ ausnehmen lassen). Im Spiel gesperrte Methoden werden **nicht** übersprungen; Ausnahmen setzen Sie unter **Nach Typ → Methode** oder **Ausgenommene Orte**.

### Wechselschwelle

Gebäude mit mehreren Methodenplätzen werden Platz für Platz unabhängig bewertet. Ein Platz wechselt genau dann zu `best_method`, wenn gilt:

```text
best_profit > current_profit + max(0.02, 0.10 × max(|best_profit|, |current_profit|))
```

Gebäude mit aktuell `0` Gewinn werden ebenfalls geprüft und wechseln, sobald eine profitable Methode existiert.

### Knappheitsprüfung bei Vorprodukten

Ein Vorprodukt gilt auf einem Markt als **knapp**, wenn BEIDES zutrifft:

- Marktmangel **`> 5 %`**
- Marktbestand **`< 12 Monate`** Nachfrage (`bp_api_stock_months = 12`)

| Fall | Regel |
| --- | --- |
| **Normales Gebäude** | Methoden mit einem knappen Vorprodukt, das die aktuelle Methode noch **nicht** nutzt, scheiden aus |
| **Ausnahme bei Stillstand** | Ein Gebäude, das mangels Vorprodukt stillsteht und keine bessere unknappe Methode hat, darf zu einem knappen, aber **nicht völlig erschöpften** Vorprodukt wechseln |
| **Noch keine Tabelle** | Direkt nach dem Laden eines Spielstands warten die Wechsel, bis die monatliche Knappheitstabelle erstellt wurde |

### Tempo-Bremse (Speicher über 6 Tabellen)

Damit nicht viele Gebäude gleichzeitig auf dasselbe knappe Vorprodukt wechseln:

- Jedes Vorprodukt, das in **einer der letzten 6 monatlichen Knappheitstabellen** knapp war, wird je `(market, good)` gedrosselt.
- Zwischen den ersten beiden Tabellen darf höchstens **1 Gebäude** zu diesem Vorprodukt wechseln.
- In den folgenden Tabellen sind die Wechsel auf die Menge begrenzt, die das **überschüssige Angebot** decken kann.

---

## 3. Gebäude erweitern, Neubau & Rangfolge {#buildings}

<FlowChart kind="buildings" />

### Voraussetzungen & Sicherheitsgates beim Ausbau

**Grundkandidat**: eigenes produzierendes Gebäude, profitabel, voll besetzt, unter Maximalstufe, ohne laufenden Bau und mit **mindestens 3 Monaten** Gewinnaufzeichnungen.

**Erwarteter Monatswert**: aktueller Gewinn je Stufe abzüglich eines in den letzten 3 Monaten beobachteten Gewinnrückgangs. (Während die langfristige Amortisationsverlängerung aktiv ist, wird der fallende Trend nach **8 Quartalen** gekappt.)

Jedes der folgenden Gates muss bestanden sein, um 1 Stufe zu beginnen:

| Gate | Genaue Bedingung |
| --- | --- |
| **Engine-Erlaubnis** | Spiel erlaubt den Bau; der Ort hat einschließlich laufender Bauten noch freie Stufenkapazität |
| **Gebäudestufenlimit** *(optional, Standard AUS)* | Gesamte Gebäudestufen einschließlich laufender Bauten `≤ Unterstützte Gebäudestufen`. Vorhandener Überhang wird nie abgerissen; ersetzende Aufwertungen, Märkte, Straßen und RG bleiben unberührt |
| **Amortisation** | Summierter Wert über `base_payback_months + extension_months` **`≥ Preis`**. Nutzt stets den **ganzen Gewinn** (nie gemindert durch `Wert des Gewinns außerhalb der Staatskasse`) |
| **Vorprodukte** *(im Modus `Markierte` übersprungen)* | Mindestens eine PM hat ausreichende Vorprodukte auf dem Markt UND keines Ihrer arbeitenden Gebäude desselben Typs auf diesem Markt macht mangels Vorprodukten null oder negativen Gewinn |
| **Baumaterialien** | Wartet **nur**, wenn ein Baustoff auf dem Markt knapp ist **und** sein Bestand nicht ausgelesen werden kann. Bei lesbarem Bestand wird gebaut (greift auf den Vorrat zurück) |
| **Arbeitskräfte** | `unemployed + promotions_within(months_allowed_for_promotion)` **`≥ new_level_staffing`** (Standardfenster: `24` Monate; `0` zählt nur heutige Arbeitslose) |
| **Budget** | `price ≤ treasury - gold_to_keep` UND `price ≤ remaining_monthly_budget` |
| **Startgrenzen** | `≤ starts_per_market` (Standard `6`, Bereich `1–20`), **1 je Ort**, **50 insgesamt / Monat** |
| **Ortssicherheit** | Gehört noch Ihnen und liegt **nicht an einer Kriegsfront** (Abschnitt 5) |

### Rangfolge-Formel

Alle Kandidaten, die die Gates bestehen, starten in absteigender Reihenfolge von:

```text
Rank = (Value / Price)
     × TreasuryFactor
     × ControlFactor
     × (1 + ShortageBonus + EmploymentBonus)
     × GrowFirst
     × WarGoods
     × PipelineSaturation
     × ScarceLabor
     × MaterialStockBalance
```

| Faktor | Genaue Definition & Standard |
| --- | --- |
| **TreasuryFactor** | `treasury_share + (1 - treasury_share) × non_treasury_weight`, mit `treasury_share = (profit × control × location_rate) / profit`. Standard `non_treasury_weight = 100 %` (Wachstum), `70 %` (Ausgewogen), `30 %` (Vorsichtig) |
| **ControlFactor** | Gewichtet mit `Wert der Kontrolle` (Standard `70 %`): bei `100 %` mal Kontrolle, bei `0 %` ignoriert |
| **ShortageBonus + EmploymentBonus** | `1 + shortage_weight × output_shortage_share + employment_weight × (eligible_unemployed / max_eligible_this_month)` (Standard je `0 %`; additiv) |
| **Zuerst ausbauen / Orte z. A.** | `× 1.5` |
| **Kriegsgüter** | `× 1.5` im Krieg **oder** bei aktivem `Kriegsvorbereitung`, für Gebäude mit einer von Ihren Einheiten genutzten, am Markt knappen Ware |
| **PipelineSaturation** | Weiche Kurve je Markt (`bp_diversity_effects.txt`, nur Rang): `scale = max(3, floor(market_location_count × 0.02) + 1)`; `factor = max(0.4, scale / (scale + queued_levels))`. Erstes Projekt ohne Warteschlange behält `1.0` |
| **ScarceLabor** | Senkt den Rang bei Nutzung knapper Arbeitskräfte (nur Rang; Sicherheitsgates unverändert) |
| **Material- und Lagerausgleich** *(Standard AUS)* | Bevorzugt profitable Vorhaben, die unter Druck stehende Baustoffe liefern; senkt den Rang von Überbeständen oder teuren knappen Vorprodukten (nur Rang) |
| **Ausdrückliche Vorgaben** | Typen auf **Zuerst** sortieren immer vor normalen Kandidaten. **Ausgenommene** Typen, Gebäude und Orte werden vorab entfernt |

### Neubau & Erstes Gebäude am Markt

| Art | Standard | Kandidatenregel | Wertformel | Limit / Abklingzeit |
| --- | --- | --- | --- | --- |
| **Bewährte Typen (Neubau)** | AN | Jedes profitable, voll besetzte Gebäude mit 3 Mo. Verlauf auf einem Markt (auch bei Maximalstufe oder Ausbau AUS) schaltet weitere eigene Orte im **selben Markt** frei (bei Kontrollgewicht `> 0` höchste Kontrolle zuerst) | `min(proven_profit_per_level, engine_expected_profit)` | Bis zu **3 weitere Orte** je Typ und Markt |
| **Erstes Gebäude am Markt** | AN | Bewährter Typ wird Kandidat auf einem **anderen Markt** mit **0** eigenen Gebäuden dieses Typs (fremde erlaubt), nur wenn Ausstoß knapp und Vorprodukte mit der bewährten PM ausreichen | `0.5 × min(proven_profit_per_level, engine_expected_profit)` | **1 Ort/Typ**, **3/Monat** gesamt; **3 Monate** Pause nach Fertigstellung je `(market, type)` |

---

## 4. RG, Straßen, Aufwertungen, Verstädterung, Kanäle & öffentliche Konten {#extra-construction}

<FlowChart kind="urban" />

### RG-Ausbau & RG-Verstärkungsgebäude

- **RG-Ausbau** (Standard AN, Modus `Nur Vorprodukte`; optional `Wachstum und Nahrung`):
  - `Nur Vorprodukte`: baut eigene RG aus, die ein Vorprodukt erzeugen, das Ihren Gebäuden auf dem Markt fehlt, sofern voll besetzt und Bauern arbeitslos sind.
  - `Wachstum und Nahrung`: berücksichtigt zusätzlich profitable RG und Nahrungsknappheit.
  - Konkurriert im **selben Monatsbudget-, Arbeitskräfte- und Baulimit-Pool** wie Gebäude. Die realen Kosten werden aus Live-Defines (`GOODS_RGO_BASE_COST`, `GOODS_RGO_PRICE_SCALE`) mit Sicherheitsspanne geschätzt.
- **RG-Verstärkungsgebäude** (Standard AUS): gezielte Investitionen (z. B. Sägemühlen), unabhängig von `RG-Ausbau` anhand von realem RG-Ausstoß, voller Besetzung, Unterhalt, Versorgung und Bauverzögerung bewertet.

### Straßen (Standard AN)

Drei Bauweisen (`bp_api_road_mode`) plus optionales Ersetzen älterer Straßen (`bp_api_road_upgrade`, Standard AN):

- **Standard (`1`, Standard)**: eine Straße gleichzeitig; während eine Mod-Straße im Bau ist, wird die nächste gewählt und angespart.
  - Voraussetzungen: `market_access < 75%`, eigener Gewinn `≥ 0.5`, Landnachbar (nie Meerenge) mit höherem Marktzugriff.
  - Liest Gelände, Straßentyp und Ausbreitungsgeschwindigkeiten direkt aus aktiven Spielregeln (`bp_road_edge_cost`).
  - Gewinn & Rang: Nähe-Zugewinn **`≥ 1`**, sortiert nach `gain × lower_tax_base / distance`.
  - Amortisation & Material: innerhalb `Kontroll-Amortisation (Jahre)` (inkl. Verlängerung). Wartet bei leerem Holz/Mauerwerk/Sand (`bp_api_road_goods_months = 0`). Ohne Stahl Rückstufung unter Eisenbahn.
  - Finanzierung: **Straßen**-Konto (bei Anteil `0`: `≥ 100` Dukaten über Reserve).
- **Beste Routen (`2`)**: baut alle Straßen auf den besten Nähe- und Marktzugriffs-Routen, ohne Amortisation.
- **Ganzes Netz (`3`)**: erst Beste Routen, dann jedes weitere eigene Nachbarpaar, ohne Amortisation.
- **Monatslimit** (`bp_api_road_max`): für Beste Routen / Ganzes Netz (Standard **`5`**, Bereich **`1–50`**).

### Aufwertungen (Standard AN, max. 1/Monat)

Höchste Stufe zuerst; **nicht nach Gewinn bewertet**. Startet nur, wenn der Preis über `gold_to_keep`, im Anteil für das Baubudget und im Rest des Monatsbudgets liegt und Baustoffe des nächsten Typs nicht knapp sind. **Verteidigungsgebäude** (Einpfählung → Burg und weiter) werden **nur bei aktivem `Kriegsvorbereitung`** aufgewertet.

### Verstädterung — Stadt / Großstadt / Metropole (Standard AN)

Max. **1 Ort / Monat**; parallel **`1 + floor(eigene_Orte / 100)`** (max. **`4`**, **`1`/Provinz**). Ein stockendes Projekt (**6 Mo.** ohne Fortschritt oder **2×** Bauzeit) zählt nicht mehr. Der nächste Ort pausiert Neubauten bis zu **`24 Mo.`**.

| Stufe | Bevölkerung | Hinweise |
| --- | --- | --- |
| Ländlich → **Stadt** | **`5,000`** *(`5,000–50,000`; `Zuerst ausbauen` ausgenommen)* | Städte+Großstädte der Provinz `< ceil(Orte / 5)` (doppelt ab Ø `40k`; `0` unter `10k`) |
| Stadt → **Großstadt** | **`30,000`** *(dynamisch falls Mod niedriger)* | Nach Marktzugriff (`< 65%` zuletzt) |
| Großstadt → **Metropole** | **`400,000`** | Nur Hauptstadt als Großstadt im Marktzentrum; wartet solange eine Stadt aufsteigen kann oder **1 Jahr** |

- **Stadt-Rangfolge**: freie Gebäudestufen (Bev., Entw., Marktzugriff) minus verlorene Monatsdukaten (`1` Dukate = `1` Stufe, RG-Gewicht `1`) + Fluss (`0.5`) + Naturhafen (`1`); Nahrungsdefizit-Provinzen nachrangig. Standards: `min_control = 0%`, `Nahe Kapazitätsgrenze` (`≥ 60%`) = `Wie übrige`, `Knappe Rohstoffe bewahren` = AN.
- **Ausschlüsse** *(`Zuerst ausbauen` ausgenommen)*: `Gold, Silber, Pferde, Eisen`; Vogt; `< 1` Gebäudestufe frei; Nettoverlust; knapper Rohstoff (Vorrat `< 12m`).
- **Nahrung & Material**: **12-Monats-Schnitt** deckt Verlust, Vorrat **`24 Mo.`** Glas/Mauerwerk/Holz zuerst (bei Mangel 1 zugleich).
- **Getrennte Konten Stadt & Großstadt** (`freie_Kasse + passendes_Konto`):

| Rang | Konto-Sparschwelle | Gesamte Kassen-Schwelle |
| --- | --- | --- |
| Stadt | `max(700, 1.1 × last_cost)` *(niedriger falls erlaubt)* | `max(1,200, 1.1 × last_cost)` |
| Großstadt | `max(2,500, 1.1 × last_cost)` | `max(4,400, 1.1 × last_cost)` |
| Metropole | `max(8,800, 1.1 × last_cost)` | `max(16,000, 1.1 × last_cost)` |

### Kanäle, Kais & Brücken (Kanäle/Kais AN, Brücken AUS; 1/Monat)

- **Schleusenkanal**: Großstadt mit `development ≥ 20` an Fluss, See oder Küste.
- **Kai**: Küstenstadt (gereiht nach Distanz zum Hauptsitz, Marktzugriff und Hafenqualität).
- **Brücken** (Standard AUS): an Flüssen mit Straße, wenn aktiviert.
- **Priorität & Arbeitskräfte**: bevorzugt, wenn geplante Besetzung und kürzere Routen Bau + Unterhalt decken. Fehlt dem ersten Personal, zieht ein besetzbares Projekt vor.

### Konten für öffentliche Gebäude & manuelle öffentliche Gebäude

Genaue Ortsbewertung (`bp_np_stage_order`):

| Konto (Standardanteil) | Zielformel |
| --- | --- |
| **Bildung** (`5 %`; Ausgewogen `10 %`) | `population × clamp((100 - literacy) / 100, 0.1, 1.0) × effect_size` |
| **Nahrung (Produktion)** (`5 %`) | `population × (1 + clamp((|consumption| - production) / max(|consumption|, 0.001), 0, 1)) × effect_size` |
| **Nahrung (Lager)** (`5 %`) | `population × (1.5 if province_food_percentage ≥ 80% else 1.0)` |
| **Gesundheit** (`5 %`) | `population × effect_size × (2.0 if disease_present else 1.0)` |
| **Glaube** (`5 %`) | `population × non_state_share_weight × effect_size` mit Gewichten `0.875` (`<25%` Staatsrel.), `0.625` (`<50%`), `0.375` (`<75%`), `0.17` (`<90%`), `0.05` (`<99%`), `0.01` (`≥99%`). Benötigt `has_any_convertable_pops` |

- Kontofinanzierte Bauten zählen **nicht** zu `Öffentliche Gebäude: Pro Monat` (Standard `1`, Bereich `0–10`) und laufen auch bei `Pro Monat = 0` weiter.
- Ein Typ auf `Ausgenommen` blockiert sowohl manuelle als auch kontofinanzierte Bauten.
- **Klöster** (Orthodox / Miaphysitisch): bezahlt in Glaubenseinfluss unter Wahrung von `≥ keep_influence`, 1 zur Zeit, zählt zu `Pro Monat`.
- **Für Mannstärke bauen** (`bp_rf_army`, Standard AUS): Auto-Modus nutzt Steuergrundlage und geschätzte Kosten auch bei `0` regulären Truppen. **Investitionsfaktor** (`bp_rf_factor`, `0–3×`, Standard `1×`; `0×` = nur aktuelle Armee). Eine feste **Ziel-Mannstärke** (`bp_rf_target`, `0–5,000,000`) ersetzt den Auto-Wert. Nach **2 Monaten** Mangel geprüft; Rekrutierung bleibt manuell.
---

## 5. Staatskasse, Monatsbudget, Zweckkonten, Schulden & Krieg {#finances}

<FlowChart kind="budget" />

<FlowChartOps kind="debt-war" />

### Reserve & Monatsbudget

```text
gold_to_keep = max(
  reserve_min [default 50],
  monthly_income × reserve_months [default 1],
  50 + last_month_deficit (if last month was negative)
)

monthly_budget = new_treasury_inflow (excluding windfalls > 2× normal)
               + 0.10 × old_free_cash (above reserve & accounts)
               - base_account_deposits
```

Nicht ausgegebenes Monatsbudget wird bis zu **1 typischen Baukosten** in den nächsten Monat übertragen.

### Zweckkonten

Jeder Zweck spart im eigenen Konto ohne Querausgleich. Ungenutzte Anteile bleiben im normalen Baubudget. Beim Abschalten oder nach **`24 Monaten`** ohne Ziel fließen Mittel zurück. Pause bei Defizit, fallender Kasse, Bankrott, hoher Schuld oder Krieg unter Reserve (halb bei Überschuss `< 5%`).

| Konto | Wachstum / Ausgewogen / Vorsichtig (`0–50%`) | Zieldeckel | Hinweise |
| --- | --- | --- | --- |
| **Straßen** | `6%` / `5%` / `3%` | `1.05 ×` nächste Straße | Eigenes Konto |
| **Märkte** | `10%` / `7%` / `5%` | `1.05 ×` nächster Markt | Neubau & Verlagerung |
| **Verstädterung** | `10%` / `7%` / `5%` | `1.05 ×` nächste Stufe | **`3 : 1`** geteilt (Stadt : Großstadt) |
| **Kontrolle** | `4%` / `3%` / `2%` | `1.05 ×` nächster Vogt | Eigenes Konto |
| **Bildung / Nahrung / Gesundheit / Glaube** | je `5%` (`0–30%`; Bild. Ausg. `10%`) | `1.05 ×` nächstes Ziel | Reduziert bei Knappheit; `0` in Krise |
| **Hof** *(nur mit Court Automation)* | `15%` (`0–30%`) | `1.05 × cau_api_court_want + 1` | Nur solange der Mod anfordert |

- **Gesamtdeckel (`bp_api_frame_cap`)**: Standard **`60%`** (`30–90%`). Nur diesen Monat sparende Konten zählen; darüber anteilige Kürzung `cap / sum`.
- **Ohne Zeitabbruch**: jedes Konto spart bis `1.05×` des Ziels.

### Langfristige Investitionsverlängerung

Verlängert die Amortisationsmonate von Gebäuden um `+ext` (und Kontroll-/Marktjahre um `+ext / 12`), bis maximal **`+180 Monate`** (`+15 Jahre`):

| Bedingung | Wirkung auf die Verlängerung |
| --- | --- |
| `year < 1800` UND `keine Schulden` UND `balance ≥ 0` UND `3mo_avg ≥ 0` UND `typical_cost ≤ 1 Monatseinnahme` UND `treasury > reserve + typical_cost` | **`+12 Monate / Monat`** (Deckel `180`) |
| Irgendein Darlehen vorhanden | **Zurück auf `0`** |
| Genau einer der Salden (aktuell / 3-Monats-Schnitt) negativ | **Halten** |
| Beide Salden (aktuell und 3-Monats-Schnitt) negativ | **Rückgang `-12` bis `-36 Monate`** |
| `year ≥ 1800` ODER zu wenig Kasse | **Halbieren** |

### Bei Defizit früh ausgeben *(Standard `0` = aus)*

Bei einem Wert über `0`, negativem Saldo und wenn die Staatskasse binnen so vieler Monate `0` erreicht: `gold_to_keep` sinkt auf **1 Monatsausgabe**, die Amortisation steigt auf **mindestens `120 Monate`**.

### Schuldenstufen *(solange `Auch mit Schulden bauen` AUS ist)*

| Zustand | Verhalten |
| --- | --- |
| `balance > 0` UND `debt ≤ 12 × monthly_surplus` | Schuldenbetrag wird zu `gold_to_keep` addiert (geliehenes Geld wird nie verbaut). Amortisation max. **`36 Monate`**. Nur gewöhnliche Gebäude & RG starten |
| `debt > 12 × monthly_surplus` ODER `(debt > 0 AND balance ≤ 0)` | **Alle neuen Bauten pausieren**. Produktionsmethoden wechseln weiter |
| **Kreditverwaltung AN** | Regierungsanleihen zählen **nicht** für den Schuldenstopp; ihr Betrag wird stattdessen zu `gold_to_keep` addiert |

### Kriegsregeln

- **Mindest-Kriegsreserve**: `1.5 × (army + navy + fort + mercenary maintenance) + 6 × monthly_deficit`. Solange der Unterhalt nicht auslesbar ist, startet kein Bau.
- **Front**: eigene Orte im Abstand von maximal **50** zu einer Feindgrenze ODER belagerte/besetzte eigene Orte samt direkter Nachbarn. An der Front starten keine Gebäude, RG, Aufwertungen, Verstädterungen, Märkte, Kontrollgebäude oder Straßen.

---

## 6. Handel, Ausfuhrzölle, Betrieb, Saldo & Kredit {#trade-and-balance}

<FlowChartOps kind="trade-ops" />

<FlowChartOps kind="balance" />

### Ausfuhrzölle (AN, monatlich)

Setzt den Ausfuhrzoll jeder Ware auf `0` oder auf das Zolllimit des Landes (`max_tariff`):

| Zweck | Limit wird gesetzt, wenn | Standardzuweisung |
| --- | --- | --- |
| `Bau` | Knapp auf eigenem Markt ODER im Bau genutzt mit Bestand `< 3` Monate Nachfrage | Baumaterialien |
| `Zolleinnahmen` | Exportnachfrage ≥ `1` in mindestens einem eigenen Markt | Alle übrigen Waren |
| `Zolleinnahmen` | Aus einem eigenen Markt exportiert | Alle anderen Waren |
| `Ausgenommen` | Vom Mod nie angefasst | Nur manuelle Auswahl |

### Handelsbestellungen (AN, monatlich)

- **Einfuhrbestellungen**: Baustoff, ohne Einfuhr unzureichend, Bestand `< 1` Monat Nachfrage. Max. **2 neue Bestellungen/Lauf**. Kapazität bewegt sich um **±1/Monat**. Storno nach **2 aufeinanderfolgenden Läufen** ohne Mangel oder ohne Handel (**180 Tage** Sperre nach Storno wegen ausbleibendem Handel).
- **Vorab-Bestellungen** (Standard AN): Begonnene Gebäude markieren ihre Baustoffe **60 Tage** lang; gelten als knapp bei `stockpile < max(5, 3 × demand)` und `local_supply < 1.1 × demand + 1`.
- **Standard-Mindestgewinn**: nur mit diesem Mod setzt `bp_defines.txt` **`0`** (Vanilla `0.25`) für neue Aufträge; andere Mods können das überschreiben.
- **Ausfuhrbestellungen** (Standard AUS): Überschuss `> max(1, 0.1 × demand)`, Bestand `≥ 3` Monate, freie Handelskapazität `≥ 1`, max. **2/Monat**. Mindestgewinn `0.25` (2 Fehlschläge → kürzen um `1` oder Storno + `180 Tage` Pause). Nahrungslimit: Bestand `≥ 50 %` und nicht-negativer Saldo (Storno `< 25 %`). Kriegsgüter im Krieg: Bestand `≥ 6` Monate.

### Markthandel (AN, monatlich)

Umfasst eigene Märkte, den Hauptsitz-Markt und jeden Markt mit mindestens **`0,1` Handelskapazität** (auch Märkte mit fremdem Marktzentrum):

- Bis zu **3 Mangeleinfuhren/Monat/Markt** (Bau, Gebäude, Pops).
- Restliche Kapazität übernimmt profitable Arbitrage; Verlustgeschäfte werden storniert.
- Eigene Handelsbestellungen des Spielers bleiben unangetastet.
- Keine neuen/wachsenden Geschäfte mit Märkten von Ländern im Krieg mit Ihnen, mit Embargo gegen Sie oder in Abschottung (Hauptsitz-Markt ausgenommen).

### Schließen/Wiederöffnen, Subventionen & Zerstören (AN, monatlich)

| Schritt | Genaue Bedingung | Limit |
| --- | --- | --- |
| **Schließen** | 3 Monate in Folge Verlust, Ware nicht knapp, kein direktes Vorprodukt einer knappen Ware, aktuell nicht subventioniert, kein unverzichtbarer lokaler Nicht-Wareneffekt | Bis zu **3 Gebäude / Monat** |
| **Wiederöffnen** | `≥ 3` Monate geschlossen UND (Ware oder 1-Stufe-Folgeware wird knapp ODER Gebäude erzeugt keine Ware) | Gilt auch für vom Spieler geschlossene |
| **Subventionen** *(benötigt Schließen/Öffnen AN)* | Anhaltender Verlust, Ware (oder 1-Stufe-Folgeware) knapp, Vorprodukte ausreichend. Neue nur bis gesamt `≤ 25 %` des Monatsüberschusses (keine im Defizitmonat). Endet ohne Knappheit, bei vollem Personal ohne Verlust oder im Defizitmonat | Weltweit geprüft (inkl. Spieler-Subventionen) |
| **Zerstören** | Über aktuellem Ortslimit UND (3 Mo. Verlust ODER `≥ 3 Mo.` geschlossen). **Nie im Krieg** | **1 Stufe / Monat** |

### Gesamte Finanzen (AUS) · Kreditverwaltung (AN)

Aktivieren, um Steuern, Münzprägung und Unterhalt der Mod zu überlassen. Vorhandene Spielstände behalten ihre Einstellungen. Kredite und Rückzahlungen werden separat verwaltet. Schaltest du das Zahnrad aus, wird die von der Mod abgeschaltete Spielautomatik wieder aktiv. Für eigene Werte wähle die manuelle Steuerung. Beim Öffnen der Einstellungen in einer früheren Version wurde eventuell bereits eine Auswahl gespeichert. Wählt vor dem Einschalten von „Gesamte Finanzen“ die gewünschten Zeilen aus. Bei Übernahme gelten die angekreuzten Zeilen. Werte können sich sofort ändern. Beim Ausschalten einer Zeile bleibt der letzte Wert erhalten.

| Hebel | Genaue Regel |
| --- | --- |
| **Steuersätze** | Die Standardziele für Zufriedenheit sind 50 % bzw. beim Sparen 40 %. Ziele sind je Stand wählbar. Bei aktivem Schutz gilt die anfängliche Untergrenze von 25 % auch bei hoher Verschuldung. Steuerschritt 5 % des Maximums. Das Sparziel ist auf das normale Ziel begrenzt. Wählt einen Stand für eigene Ziele. Andere nutzen die allgemeinen Werte. Beim Sparen gilt der niedrigere Wert. Erholungsspielraum 2% Bei Erholung diesen Abstand über dem aktuellen Wert bis zum Ziel vorsehen. Der Mindestwert hat Vorrang. Ziel bei hoher Verschuldung 0% Gilt für alle Stände bei Schulden über dem 10-Fachen der Steuerbasis. Der geschützte Mindestwert bleibt wirksam. Max. Steueranstieg bei hoher Schuld 100% |
| **Münzprägung** | `+1 %`, solange Münzprägungsinflation `≤ allowed_cap` (Standard **`0 %` / Monat**, Bereich `0–0,5 %`). Bei Überschreitung: sofort um Überschuss (`≥ 1 %`) senken und **1 Jahr** halten |
| **Hofkosten** | Die monatliche Anpassung zielt auf 60 Regierungsmacht. Sie gleicht die Änderung ohne Hof und 50 % des Abstands aus. Der Wechsel bei 55 und 65 bleibt wählbar. Bei einem dauerhaften Defizit sinkt das Ziel standardmäßig um 5. Die voreingestellte Untergrenze ist 50, außer bei Stammeszusammenhalt. In Ländern ohne Besteuerung wirken Hofausgaben nicht. |
| **Militärunterhalt** | Frieden 50% · Bereitschaft 75% · Krieg 100% · Jeder markierte Posten erhält den Satz für Frieden, Alarm oder Krieg. Vorbereitungen nutzen den Kriegssatz. Alarmbedingungen · Benachbarter Rivale, Feindseliger Nachbar, Feind oder Rivale über ein Seegebiet Landgefahr betrifft Heer und Festungen, Gefahr über ein Seegebiet die Marine. Sonst gelten beide für alle drei. Bei Landalarm wegen eines Rivalen oder feindseligen Nachbarn gilt auch Seealarm, wenn beide Länder Häfen haben, selbst an verschiedenen Meeren. Sonst gelten die Heeressätze auch bei manueller Heeresverwaltung. Soll ein Satz beim Kriegseintritt unverändert bleiben, gib die Ausgabe im Mod frei. Schalte bei ausgeschalteter Budgetautomatik des Spiels im Wirtschaftsfenster auch die automatische Erhöhung bei Kriegsbeginn für den jeweiligen Posten aus. Für jeden Posten gibt es einen Schalter (Armeeunterhalt, Marineunterhalt, Festungsunterhalt). Im Frieden gilt die Marineuntergrenze für Patrouillen, zugehörige Reparaturen und nutzbare Kräfte im Direktmodus. Die Mod muss den Marinesatz verwalten. Ein höherer Satz hat Vorrang. Bei Kriegsvorbereitung und im Krieg gilt der Kriegssatz anstelle des Patrouillenminimums, auch wenn er niedriger ist. |
| **Diplomatieausgaben** | Die Mod wählt den höchsten für die Ziele nötigen Satz. Ein Ziel von 0 deaktiviert den jeweiligen Schutz. Deaktiviert dieses Zahnrad, um den Satz selbst festzulegen. Eine Senkung kann beim nächsten Zuwachs den Diplomatenvorrat verringern. Bei Ziel 0 % werden 0,1 % gesendet. Jeden direkten Untertan prüfen. Unter 50 können Zahlungen sinken. Das Sparziel ist höchstens das normale Ziel. Klienteltreue 55 / 50 · Gewünschte Diplomatenzahl 1 · Monatliche Diplomaten 0.10 · Monatszuwachs bei Mangel 0.20 · Minimum bei Annexion 50% · Max. 20 Punkte weniger |
| **Übriger Unterhalt** | Kultur 0 %, Nahrung und Gebäudeunterhalt 100 %, Kolonien und Erkundung 100 % (beim Sparen 50 %). |
| **Kreditverwaltung** | Automatik leiht, wenn **BEIDES** zutrifft: letzter Monat UND 12-Monats-Schnitt negativ UND `treasury < 2 × min(|last|, |avg|)` (Ausnahme: Einzeldefizit, falls ein weiteres die Standeskapazität sprengen würde). Standesanleihe falls 1 reicht, sonst Regierungsanleihe (max. **`3 / Monat`**). Tilgt in defizitfreien Monaten **1 teuerste bezahlbare Anleihe/Monat** |

Deaktiviert für eigene Diplomatieausgaben das zugehörige Zahnrad, bevor Ihr „Gesamte Finanzen“ aktiviert. Ändert dann den Regler im Spiel. „Übriger Unterhalt“ steuert die fünf anderen Posten.

**Diplomatieausgaben** · Kassenschwelle × Steuerbasis 1.5 · Unter diesem Vielfachen der Steuerbasis sparen. Im Krieg gilt der doppelte Wert. · Auch bei Krediten, Katastrophen, negativer Stabilität, Regierungsmacht unter 0,55 oder knapper Kasse sparen. Die Mod prüft stets Reserve und Defizit. · Treuebudget beim Sparen 50% · Bei Geldmangel für Treue erhöhen · Standardmäßig aus. Bei hoher Verschuldung, dauerhaftem Defizit oder unter der Modreserve steigen die Ausgaben nur für Treue erst, wenn Ihr dies aktiviert. · Reicht das Sparlimit nicht, wohl aber der volle Satz, bis zum Limit zahlen. Aus ignoriert dieses Ziel, wenn auch 50 unerreichbar ist. Der eingestellte Zahlungsschutz bleibt wirksam. · Nach Unterschreiten der Grenze zum Normalbetrieb dieses Vielfache der Steuerbasis zusätzlich zurücklegen. Vorgabe 1,50 zum Sparen und 1,75 zur Rückkehr, im Krieg doppelt. 0 für eine einzige Schwelle. · Rücklage in Monaten 24 · Nach einem Engpass gilt der Sparplan, bis die Erhöhung für so viele Monate gedeckt ist, ohne die Rücklage oder die Defizitschwelle zu unterschreiten. Null schaltet diese Prüfung ab.

Bei einer Grundkapazität von 4 Diplomaten und 3 weiteren auf höchster Stufe braucht Ihr für 5 einen Satz von 34 % (Limit 5,02). Andere Ziele können mehr erfordern. Der Regler setzt eine Grenze und gewährt keine Diplomaten auf der Stelle.

---

## 7. Kontrolle, Neue Märkte, Verlegung, Vorrangorte & Stadtrechte {#territory}

<FlowChartOps kind="markets" />

### Kontrolle – Büttel (AN, max. 1/Monat)

```text
added_tax_base = min(1 - max_control, max(0, prox_source - prox) × 0.0075 + control_bonus) × potential_tax_base
value          = added_tax_base - upkeep
```

- Der Unterhalt muss **`≤ 50 %`** des monatlichen Überschusses betragen.
- Amortisation innerhalb `Investitionen in Kontrolle: Amortisation (Jahre)` (Standard **`20`**, Bereich `5–100`, plus `extension / 12`).
- **Örtliche & Marinestatthalter** sind **immer manuell** (werden vom Mod nie geplant oder gebaut; vorhandene zählen in Kontroll-, Straßen- und Marktrechnungen mit).

### Neue Märkte & Marktverlegung (beide Standard AUS)

Beide nutzen einen 3-stufigen Schalter: `Aus` / `Empfehlungen zeigen` / `Automatisch`.

| Funktion | Kandidat & Voraussetzungen | Kosten & Amortisation | Abklingzeit & Sicherheit |
| --- | --- | --- | --- |
| **Neuer Markt** | Versorgt Gebiete mit `market_access < 50 %`. Prüft bis zu **8 Stellen** (Stadt/Großstadt oder `MZ < 25 %`, kein Vertrag über Marktanziehung). Gewinnt **`≥ 6` Orte** und schlägt den Schätzfehler | Geschätzt `(250 + 5 × monthly_income) × (1 + inflation) × max(0.10, MA)`. Beim Sparen: Amortisation in **`0.5 × control_payback_years`** (sonst volle Jahre) | Max. **1/Jahr**. **5 Jahre** Ortssperre (entfällt bei Abfall von `≥25%` auf `<25%`). Gesperrt bei Aufstand `> 50 %` & `≥ 10 %` Bev. oder Front |
| **Marktverlegung** | Prüft eigene Märkte nacheinander (je 2–4 Monate). Verlegt Zentrum in beste eigene Stadt/Großstadt mit Gewinn an `tax_base × control × MA`, mindestens **`6` Orte** bleiben | `800 × (1 + inflation)` im Marktkonto angespart (`2×` über Reserve bei Anteil `0`). Amortisiert Preis + verlorene Gebäude binnen `control_payback_years` | Hauptsitz-Markt **nie** verlegt. **5 Jahre** Sperre nach Gründung/Verlegung. **1 Jahr** globale Pause |

Sind beide auf `Automatisch`, spart der Zweck mit höherem Ertrag pro Preis zuerst (ohne 36-Monats-Grenze), auch während der 1-Jahres-Sperre. Beim Sparen für neue Märkte werden andere Gebiete weiter geprüft. Eine Verlagerung für dasselbe Gebiet hat Vorrang.

### Zuerst ausbauen & Orte zum Ausbauen

- Reserviert je **1 Platz/Monat** für neue Gebäude, Büttel und öffentliche Gebäude sowie einen **`× 1,5`-Rangmultiplikator** (Amortisationsgates unverändert).
- Ein ländlicher **Zuerst ausbauen**-Ort baut dort nichts anderes, bis er Stadt ist (außer im Modus `Markierte` oder bei Schulden).
- Pausiert (Markierungen bleiben erhalten), solange ein Aufstand über **`50 %` Fortschritt** mindestens **`10 %`** der örtlichen Bevölkerung umfasst.

### Stadtrechte (6 unabhängige Gruppen)

**Industrie**, **Märkte**, **RG**, **Nahrung** und **Bildung** bieten `Automatisch` / `Empfehlungen zeigen` / `Aus`; **Häfen** bietet `Empfehlungen zeigen` / `Aus`. Anfangs ist nur **Industrie** auf `Automatisch`. Automatische Vergaben beachten politischen Einfluss (`≥ 95`), Gesetze, Plätze und Hauptstadtreserve, entziehen nie Rechte und teilen ein Jahreslimit **`1–4`** (Standard **`1`**). Manuelle Vergaben zählen nicht dagegen.

---

## 8. Kabinett & Marinepräsenz {#optional-systems}

<FlowChartOps kind="cabinet" />

### Kabinett *(Standard AUS, bis 20 von 81 Aktionen, max. 12 übertragene Plätze)*

Nur die ersten **12 Plätze** sind übertragbar (ab Platz 13 manuell).

Standard-Priorität aus 17 Aktionen (`bp_cab_s1`–`bp_cab_s17`, Nomaden ohne Aktion 67):

| # | Aktion | Beginn | Ende | Dringend ab | Standard-Sitze |
| --- | --- | --- | --- | --- | --- |
| 1 | Regierung stärken | `< 52` *(Stämme `< 36`)* | `56` *(Stämme `44`)* | `30` *(Stämme `20`)* | — |
| 2 | Land stabilisieren | `< 0` | `2` | `-25` | — |
| 3 | Erholungsbemühungen | Wohlstand `≤ -10%` | `0%` | — | `2` |
| 4 | Rebellenunterdrückung | Fortschritt `≥ 50%` | `40%` | `≥ 75%` *(keine Pause)* | — |
| 5 | Stand beschwichtigen | Zufriedenheit `< 45%` | `50%` | — | — |
| 6 | Provinz eingliedern | Eroberte Provinz | Eingegliedert | — | `10` |
| 7 | Provinzkontrolle erhöhen | `max - control ≥ 10%` | Max. erreicht | — | `1` *(Land)* |
| 8 | Stammesleute niederlassen | `≥ 1.000` Stammesleute | `< 500` | — | — |
| 9 | Pops in unsere Kultur angleichen | Kein Kern | Kern *(oder `95%`)* | — | `1` |
| 10 | Provinz bekehren | Unter Zielanteil | `95%` | — | `2` |
| 11 | Kriegsmüdigkeit verringern | `3` Krieg / `6` Frieden | `< 2` | `8` | — |
| 12 | Inflation verringern | `≥ 2%` | `1%` | — | — |
| 13 | Bedenken zerstreuen | Verfügbar | — | — | — |
| 14 | Institutionen fördern | Provinz benötigt Institution | — | — | — |
| 15 | Verstädterung fördern | Geeignete Stadt/Provinz | — | — | — |
| 16 | Diplomatische Bestrebungen | Verfügbar | — | — | — |
| 17 | Provinz entwickeln | Vorrang / hoher Wert | — | — | `10` |

- **Sitzverteilung**: Vergibt zuerst 1 Sitz je aktiver Aufgabe von oben nach unten, bevor eine Aufgabe einen 2. Sitz erhält. Dringende Schwellenwerte springen vor die Reihenfolge.
- **Ruhepause bei Stillstand**: `Regierung stärken`, `Land stabilisieren`, `Rebellenunterdrückung`, `Kriegsmüdigkeit verringern` und `Inflation verringern` ruhen **1 Jahr**, wenn nach 1 Jahr kein Fortschritt erzielt wurde (ausgesetzt bei dringendem Wert oder Rebellen `≥ 75 %`).
- **Steuerregel bei `Stand beschwichtigen`**: Solange der Mod Steuersätze steuert, werden nur Stände beschwichtigt, die selbst bei Mindeststeuer unter `25 %` Zufriedenheit bleiben.
- **Migration fördern (`by_32`)**: zieht standardmäßig in die Stadt am nächsten an `30.000` Einwohnern (5 Jahre Pause bei Stillstand/Nichteignung); optionaler Modus wählt den größten freien Platz.
- **Freie Sitze besetzen (AN)**: wählt den besten verfügbaren Charakter nach passender Fähigkeit + Kabinettseffizienz + Eigenschaften. Stellt ab Politeinfluss `≥ 30` einen Höfling ein (max. 1/Monat). Optional **Kronencharaktere bevorzugen** (AUS).

### Marinepräsenz *(Standard AUS, nur übertragene Flotten)*

<FlowChartOps kind="navy" />

- **Patrouillenart**: **Flottenpatrouille** (Standard) schickt übertragene Flotten auf See. **Direkte Präsenz** (`bp_nv_direct`) belässt sie in eigenen Häfen — monatlich addieren reparierte Schiffe Präsenz ohne Bewegung oder Teilung.
- **Meere für Patrouillen**: **Nur Meere mit Gewinn** (Standard) wiegt Ertrag gegen Kosten. **Alle Meere in Reichweite** (`bp_nv_all_seas`) hebt jedes nicht ausgeschlossene Meer bis zum Ziel (Flottenpatrouille bis Auslaufschwelle ~`90`; Direkte Präsenz bis Zielwert).
- **Ziel**: `90` Präsenz über **60 Monate**.
- **Raue See**: übersprungen außer `Priorität` (`Nur ruhige Zonen`).
- **Schadensteilung (Flottenpatrouille)**: trennt bei Einzelschiff `< 50%` ODER Schnitt `< 90%` (`0%` aus). Raue See läuft zur Monatsmitte aus.
- **Automatische Fenster**: Flottenpatrouille und Schiffbau öffnen kurz Ziele/Rekrutierung. Periodische Updates warten in Pause (Monatlich / Jährlich / Aus); nach Einstellungsänderung kann ein Besuch nach Schließen der Seitenfenster starten. Manuelles Öffnen der Rekrutierung pausiert Aufträge bis zur nächsten Automatik.
- **Admiräle**: Diplomatie + Tempo, Unterhalt, Reparatur. Herrscher & Erbe standardmäßig ausgeschlossen. Optionaler Jahreswechsel (`20`, `10–50`). Stoppt **Admiräle ersetzen** und Auto-Training im Spiel (bei AUS wiederhergestellt).
- **Upgrades & Häfen**: `Schiffsupgrades` (AUS) im Frieden einzeln. **`Häfen und Matrosen priorisieren`** (AUS) max. 1 Hafenbau/Monat; **`Zu planende Schiffe`** (`bp_rf_sea_share`, Standard `100%`; `0%` = nur nächstes Schiff).
- **Schiffbau & Grenzen**: Gewichtung **`Leicht 100 / Galeere 0 / Schwer 0`** (Galeeren-Ersatz optional; nie Transporter). **`50%`** Monatszuwachs, **`50%`** Matrosenreserve, **`100%`** Mindestunterhalt. Krieg / `Kriegsvorbereitung` pausiert alles. Die Mod passt den Militärunterhalt nur an, wenn „Gesamte Finanzen“ und „Militärunterhalt“ aktiv sind.

---

## Aktive Code-Konstanten & Gewichtungen {#live-constants}

Direkt aus dem aktiven MOD-Code extrahiert.

| Parameter | Wert | Quelle |
| --- | --- | --- |
| `bp_api_version` — API | **`6`** | `bp_api_values.txt:4` |
| `bp_api_road_share` — Verstädterung | **`6%`** | `bp_share_effects.txt:17` |
| `bp_api_market_share` — Markt | **`10%`** | `bp_share_effects.txt:17` |
| `bp_api_urban_share` — Verstädterung | **`10%`** | `bp_share_effects.txt:17` |
| `bp_api_control_share` — Kontrolle | **`4%`** | `bp_share_effects.txt:17` |
| `bp_urb_min_pop` — Verstädterung (Min.) | **`5`** | `bp_cycle_effects.txt:540` |
| `bp_urb_w_river` — Verstädterung (Fluss) | **`0.5`** | `bp_cycle_effects.txt:543` |
| `bp_urb_w_harbor` — Verstädterung (Hafen) | **`1`** | `bp_cycle_effects.txt:544` |
| `bp_urb_w_rgo` — RG | **`1`** | `bp_cycle_effects.txt:542` |
| `bp_urb_min_control` — Kontrolle (Min.) | **`0%`** | `bp_cycle_effects.txt:541` |
| `bp_urb_town_part` — Verstädterung (Stadt → Großstadt) | **`75%`** | `bp_urban_values.txt:4` |
| `bp_urb_city_access` — Marktzugriff | **`65%`** | `bp_urban_values.txt:60` |
| `bp_urb_rest_months` — Verstädterung | **`36`** | `bp_urban_values.txt:126` |
| `bp_api_road_max` — Nähe (Straße Max.) | **`5`** | `bp_cycle_effects.txt:574` |
| `bp_road_access_max` — Marktzugriff (Straße Max.) | **`75%`** | `bp_cycle_effects.txt:526` |
| `bp_road_gain_min` — Nähe (Straße Min.-Gewinn) | **`1`** | `bp_cycle_effects.txt:534` |
| `bp_road_budget_min` — Staatskasse (Straße Min. ohne Konto) | **`100`** | `bp_cycle_effects.txt:537` |
| `div_scale_coeff` — Gebäude (Sättigungskoeff.) | **`0.02`** | `bp_diversity_effects.txt:82` |
| `div_scale_min` — Gebäude (Sättigungsskala Min.) | **`3`** | `bp_diversity_effects.txt:83` |
| `div_factor_min` — Gebäude (Sättigungsuntergrenze) | **`0.4`** | `bp_diversity_effects.txt:101` |
| `ctl_prox_coeff` — Kontrolle / Nähe | **`0.0075`** | `bp_control_values.txt:14` |
| `bp_bs_margin` — Staatskasse (Kontoziel-Marge) | **`5%`** | `bp_cycle_effects.txt:356` |
| `bp_bs_far_months` — Staatskasse (Fernhorizont, Mo.) | **`36`** | `bp_cycle_effects.txt:353` |
| `bp_phase_thin` — Staatskasse (knapper Überschuss) | **`5%`** | `bp_cycle_effects.txt:385` |
| `bp_phase_long_startup` — Staatskasse (Faktor knappes Konto) | **`50%`** | `bp_cycle_effects.txt:388` |
| `bp_fn_reads` — Gebäude (unerfasste Lesungen/Mo.) | **`24`** | `bp_cycle_effects.txt:516` |
| `bp_fn_work` — Gebäude (unerfasste Paare/Mo.) | **`600`** | `bp_cycle_effects.txt:517` |
| `bp_fn_max` — Gebäude (unerfasste Starts/Mo.) | **`1`** | `bp_cycle_effects.txt:518` |
| `bp_fn_every` — Gebäude (unerfasster Takt, Mo.) | **`6`** | `bp_cycle_effects.txt:519` |
| `order_min_profit` — Handel (Auftrag Min.-Gewinn) | **`0`** | `bp_defines.txt:8` |
| `bp_api_order_xfloor` — Handel (Export-Gewinnuntergrenze) | **`0.25`** | `bp_cycle_effects.txt:345` |
| `bp_api_order_xfood` — Handel (Nahrungsexport-Vorrat) | **`50%`** | `bp_cycle_effects.txt:347` |
| `bp_api_order_xwar` — Handel (Kriegsexport-Vorrat, Mo.) | **`6`** | `bp_cycle_effects.txt:348` |
| `bp_pm_short_min` — Produktionsmethode (Mangel Min.) | **`5%`** | `bp_cycle_effects.txt:84` |
| `bp_api_stock_months` — Markt (befreiter Vorrat, Mo.) | **`12`** | `bp_cycle_effects.txt:76` |
