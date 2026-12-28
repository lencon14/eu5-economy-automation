---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-ref-diag"
chapterGroup: "Technische Referenz"
chapterCode: "R2"
chapterLead: "Genaue Grenzen, Standardwerte & Diagnose"
refBadges: [{"cls": "is-cadence", "text": "Fehlerbehebung"}, {"cls": "is-on", "text": "Schnelldiagnose"}]
---

# Bedingung → Verhalten & Diagnose


Nutzen Sie diese Tabellen, wenn Sie wissen möchten, **warum** der Mod ein Gebäude gebaut, übersprungen, geschlossen oder pausiert hat.

## 1. Glossar für „Letzte Kandidaten“

Zu finden auf der Seite **Gebäude** unter **Letzte Kandidaten** (zeigt den letzten Prüfungsdurchlauf):

| Statuslabel | Genaue auslösende Bedingung | Wie Sie es ändern |
| --- | --- | --- |
| **Bau nicht möglich** | Die Bauprüfung der Engine hat die Stufe abgelehnt (Maximalstufe, fehlende Tech/Gesetz, gesperrter Platz oder Kasse) | Prüfen Sie den Tooltip des normalen Baubuttons an diesem Ort |
| **Wartet auf Aufzeichnungen** | Es liegen weniger als **3 Monate** Gewinnaufzeichnungen vor | Warten Sie, bis 3 Monatswerte erfasst sind |
| **Kein erwarteter Wert** | Der erwartete Monatswert (Gewinn minus Rückgang der letzten 3 Monate) ist `≤ 0` | Produktionsmethoden wechseln oder Vorprodukt-/Nachfrageengpässe beheben |
| **Amortisation zu lang** | Der summierte Wert über `base_payback_months + extension_months` ist `< price` | `Längste Amortisation (Monate)` erhöhen, Baukosten senken oder Verlängerung abwarten |
| **Waren fehlen** | Ein benötigter Baustoff ist auf dem Markt knapp **und** sein Bestand konnte nicht ausgelesen werden | Baustoff über Handel / Handelsbestellungen einführen |
| **Arbeiter fehlen** | `unemployed + promotions_within(promotion_window) < new_level_staffing` | `Monate für Beförderung` erhöhen (Standard `24`) oder auf Bevölkerungsaufstieg warten |
| **Diesen Monat zurückgestellt** | Alle Gates bestanden, aber Monatsbudget, Marktlimit oder Gesamtlimit (`50/Mo.`) waren voll | Baubeginne je Markt erhöhen (Standard `6`), Reserve senken oder nächsten Monat abwarten |
| **Begonnen** | Bau wurde in der letzten Prüfung eingereiht | — |
| **Im Bau** | Eine Stufe wird an diesem Ort bereits errichtet | — |
| **Gebäudestufenlimit** | Überschreitet die unterstützten Gebäudestufen (`Gebäudestufenlimit beachten` AN) **oder** der Ort liegt an der Kriegsfront | `Gebäudestufenlimit beachten` abschalten oder Frieden / Frontverschiebung abwarten |

## 2. „Warum baut der Mod gerade nichts?“

Prüfen Sie diese Punkte von oben nach unten (der erste Treffer stoppt alle neuen Starts):

| # | Bedingung | Wirkung | Lösung / Prüfung |
| --- | --- | --- | --- |
| 1 | Hauptschalter `Automatisch bauen und verbessern` ist **AUS** | Startet nichts; gibt nur noch übernommene Bereiche zurück | Einstellungen öffnen → Zahnrad oben links einschalten |
| 2 | `debt > 12 × monthly_surplus` ODER `(debt > 0 AND balance ≤ 0)` | Alle neuen Starts pausiert (PM wechseln weiter) | Schulden tilgen, Saldo stabilisieren oder `Auch mit Schulden bauen` einschalten |
| 3 | `treasury ≤ gold_to_keep` | Kein freies Geld über der Reserve (`≥ 50` bzw. `50 + Defizit`) | `Zu behaltendes Geld` / `reserve_min` senken oder Überschuss erhöhen |
| 4 | Im Krieg UND Militärunterhalt noch nicht auslesbar | Alle Starts pausiert, bis auslesbar | Nächsten Monatstick abwarten |
| 5 | Alle Kandidaten liegen an einer **Kriegsfront** (Distanz `≤ 50` zur Feindgrenze, belagert/besetzt oder Nachbar) | Keine Starts in Frontorten | Frontverschiebung oder Kriegsende abwarten |
| 6 | `Was gebaut wird` steht auf **`Markierte`** | Ignoriert alle unmarkierten Gebäude; wartet ohne Auto-Erweitern-Markierung | Gebäude im Spiel markieren oder zurück auf `Alles` schalten |
| 7 | `Gebäudestufenlimit beachten` ist **AN** | Blockiert Stufen über den unterstützten Gebäudestufen | Option abschalten oder höheres Limit abwarten |
| 8 | `Monate für Beförderung` steht auf `0` | Verlangt alle Arbeiter **heute** arbeitslos | Standardwert (`24` Monate) wiederherstellen |

## 3. „Warum wurde eine Produktionsmethode nicht gewechselt?“

| Ursache | Genaue Prüfung |
| --- | --- |
| Gewinn unter Schwelle | Zuwachs muss **`max(0.02, 10% × max(|best|, |current|))`** übersteigen |
| Vorprodukt ist knapp | Mangel **`> 5 %`** UND Bestand **`< 12 Monate`** (nur stillstehende Gebäude dürfen umgehen) |
| Knappheitstabelle fehlt | Direkt nach dem Laden eines Spielstands wird auf die Monatstabelle gewartet |
| Tempo-Bremse aktiv | Vorprodukt war in einer der **letzten 6 Monatstabellen** knapp (1 Wechsel zuerst, danach nach Restangebot) |
| Ausgenommen | Typ unter **Nach Typ → Methode** aus oder Ort unter **Ausgenommene Orte** |
| Schalter AUS | `Produktionsmethoden` ist ausgeschaltet |

## 4. Schnell-Diagnose nach System

| System | Häufigster Grund, warum nichts ausgelöst wurde |
| --- | --- |
| **Straße** | Standard: andere Mod-Straße im Bau, `MA ≥ 75%`, Gewinn `< 0.5`, Zugewinn `< 1`, Amortisation überschritten oder Holz/Mauerwerk/Sand leer. Beste Routen / Ganzes Netz: Monatslimit (`1–50`, Standard `5`) erreicht oder Ersetzen aus |
| **Verstädterung** | Parallel-Limit (`1–4`, `1`/Provinz) voll; ausgeschlossener Rohstoff (`Gold/Silber/Eisen/Pferde`), Vogt, `< 1` Bauplatz, Nettoverlust oder knapper Rohstoff (`< 12m`); Nahrung 12m-Schnitt im Minus oder Vorrat `< 24m`; Stadt-/Großstadtkonto `< 700 / 2,500 / 8,800` oder Kasse `< 1,200 / 4,400 / 16,000` (bzw. `1.1×`) |
| **Neuer Markt** | Schalter auf `Aus` oder `Empfehlungen zeigen`; `MA ≥ 50%`; `< 6` Orte; Gewinn unter Schätzfehler; Amortisation `> 0.5×` beim Sparen; 1 J. / 5 J. Sperre; Rebellion `> 50%` & `≥ 10%` Bev.; Verlagerung lukrativer |
| **Marktverlagerung** | Schalter auf `Aus` oder `Empfehlungen zeigen`; Hauptstadtmarkt; ausgeschlossen unter `Nach Markt → Verlagern`; 5 J. Sperre oder 1 J. global; neuer Markt lukrativer |
| **Kabinett** | Aufgabe in 1-Jahres-Pause (nicht dringend, Rebellion `< 75%`); Platz auf `Ausgeschlossen`, `Nur diese Aufgabe` oder Platz **13+** (max. 12 Plätze übertragbar); `Beschwichtigen` übersprungen (`25%` bei Mindeststeuer) |
| **Patrouille / Schiffbau** | Krieg oder `Kriegsvorbereitung`; Flotte nicht übertragen; Direkte Präsenz braucht reparierte Flotten in eigenen Häfen; `Raue See` ohne `Priorität`; Matrosengrenze (`50%` / `50%`); Rekrutierungsfenster manuell geöffnet (wartet auf nächste Automatik) |

## 5. Rückgabe & Deinstallations-Matrix

| Aktion | Sofortige Wirkung | Nächste Monatsprüfung |
| --- | --- | --- |
| **Ausfuhrzölle** AUS | Stellt vorherige Zollwerte wieder her (`0`, wenn weder `0` noch Limit); stellt Spielautomatik `Zölle` wieder her | — |
| **Schließen und Wiederöffnen** AUS | Entfernt Mod-Subventionen sofort; beginnt Wiederöffnung geschlossener Gebäude | Versucht blockierte Öffnungen erneut |
| Nur **Subventionen** AUS | Bestehende Subventionen bleiben bis zur nächsten Prüfung | Entfernt Mod-Subventionen |
| **Markthandel** AUS | Gibt vom Mod geführte Märkte an die Spielautomatik zurück (laufende Geschäfte und manuelles Aus bleiben) | — |
| **Handelsbestellungen** AUS | Storniert Mod-Bestellungen; gibt übernommene Spielerbestellungen zurück (ersetzte Sammelbestellungen werden nicht neu gebaut) | — |
| **Hauptschalter** AUS | Startet nichts; startet Rückgabe aller übernommenen Bereiche | Beendet ausstehende Öffnungen/Rückgaben |
| **Mod entfernen** | Immer **zuerst den Hauptschalter AUS** schalten – sonst bleiben abgeschaltete Spielautomatisierungen aus, bis sie in der Automatisierungstafel wieder aktiviert werden | — |
