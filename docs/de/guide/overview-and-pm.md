# Wirtschafts-Automatisierung: Spezifikation

<div class="ea-glance"><span class="ea-badge is-on">Produktionsmethoden: AN</span><span class="ea-badge is-cadence">Wöchentliche PM-Prüfung</span><span class="ea-badge is-cadence">Täglich (Tage 1–20)</span><span class="ea-badge is-cadence">Monatliche Vollprüfung</span></div>

<FlowChart kind="loop" />

### Auf einen Blick: Prüftakt & Produktionsmethoden

| System / Regel | Häufigkeit / Schwelle | Hinweise |
| --- | --- | --- |
| **Monatliche Vollprüfung** | 1. jedes Monats | Führt alle aktiven Module aus; schaltet passende Spielautomatik ab |
| **Tägliche Zusatzprüfung** | Tage 1–20 (`bp_api_cadence_mode = 1`) | Nur gewöhnliche profitable Gebäude; braucht `Kasse > Reserve + typ. Kosten` |
| **Produktionsmethoden** | Alle 7 Tage + beim Einschalten | Platz für Platz; läuft auch bei Schulden und Krieg |
| **PM-Wechselschwelle** | `> max(0.02, 10% × max(|best|, |current|))` | Inkl. `0`-Gewinn-Gebäuden und im Spiel gesperrter Methoden |
| **PM-Knappheitsgate** | Mangel `> 5%` UND Bestand `< 12 Mo.` | Stillstehende Gebäude dürfen knappe, nicht leere Waren nutzen |
| **6-Tabellen-Bremse** | Knapp in einer der letzten 6 Monatstabellen | Zuerst max. 1 Wechsel, danach begrenzt durch freies Angebot |

<FlowChart kind="pm" />

::: tip Technische Referenz
Genaue Bedingungen, Formeln, Schwellenwerte und Sonderfälle: [Prüftakt & Produktionsmethoden](/de/reference/conditions-and-formulas#cadence) · [Diagnose & Fehlerbehebung](/de/reference/troubleshooting) · [Kompatibilität & API (v5)](/de/reference/api-and-compatibility)
:::

Was der Mod prüft und wann, wie er entscheidet, was er tut; was jeder Punkt des Einstellungsfensters bedeutet und was Änderungen bewirken.

## 1. Wann er läuft und was er tut

- Läuft nur, solange „Automatisch bauen und verbessern“ im Einstellungsfenster an ist. Einmal im Monat prüft er alles neu, und standardmäßig prüft er die Gebäude auch zwischen den Monaten (nächster Punkt). Ist es aus, beginnt der Mod nichts; er gibt nur noch zurück, was er übernommen hat (Abschnitt 12).
- Die „Bauprüfung“ fügt Prüfungen zwischen den Monaten hinzu; Standard ist Täglich (Monatlich: keine; Bei Fertigstellung: nach Abschluss eines Baus; Täglich: sobald die vorige Auslesung fertig ist). Diese zusätzlichen Prüfungen betrachten nur gewöhnliche profitable Gebäude neu, bis Tag 20, im selben Monatsbudget und mit denselben Grenzen. Nur wenn die Staatskasse die Reserve plus typische Baukosten übersteigt und vom Monatsbudget noch mindestens typische Baukosten übrig sind. RG und langfristige Vorhaben bleiben monatlich; Produktionsmethoden werden jede Woche geprüft (Abschnitt 2). Gilt ab dem nächsten Monat.
- Bei jeder Monatsprüfung schaltet er die Automatisierung „Gebäude“ und „Gebäude auto-erweitern“ des Spiels ab. Solange „RG-Ausbau“ an ist, schaltet er auch „RG“ und „RG auto-erweitern“ ab, solange die Produktionsmethoden des Mods an sind, auch „Produktionsmethoden“, und bei eingeschalteten Schritten aus Abschnitt 9, 15 und 16 jeweils „Gebäude öffnen und schließen“, „Gebäude subventionieren“, „Saldo“ (sowie die automatische Münzprägung und die Steuersatzautomatisierung je Stand), „Kreditverwaltung“, „Zölle“, „Kabinett“ (und „Kabinettsmitglieder“, solange „Freie Sitze besetzen“ an ist) und „Bau (Marine)“ (schalten Sie sie wieder ein, schaltet er sie im Folgemonat erneut ab). Eine Änderung der Einstellung wirkt sofort: Was der Mod neu steuert, wird abgeschaltet, und was er nicht mehr steuert, wird wieder eingeschaltet, aber nur, wenn der Mod es selbst abgeschaltet hat. Solange „Was gebaut wird“ auf „Markierte“ steht, schaltet er „RG auto-erweitern“ und „RG“ ab, gleich wie „RG-Ausbau“ eingestellt ist.
- Führt eingeschaltete Schritte aus: Produktionsmethoden, Ausbau und Neubau, Investition in Kontrolle, neue Märkte, Verlegung von Märkten und die eingeschalteten Zusatzschritte (erstes Gebäude, RG, RG-Verstärkungsgebäude, Straßen, Aufwertungen, öffentliche Gebäude, Klöster, Verstädterung, Kanäle und Kais, Zölle, Handelsbestellungen, Handel Ihrer Märkte, Schließen und Wiederöffnen, Subventionen, Zerstören, Finanzen, Kreditverwaltung, Kabinett, Marinepräsenz, Stadtrechte).
- Alle Bauten nutzen den Bau des Spiels; Preis, Dauer und Baumaterialien folgen dessen Regeln.
- Bei Schulden und im Krieg werden Baubeginne nach den Regeln aus Abschnitt 7 gedrosselt. Produktionsmethoden wechseln weiter.

## 2. Produktionsmethoden

- Je eigenem arbeitendem Gebäude liest die Spielfunktion den Gewinn jeder verfügbaren Methode.
- Jede Woche: Übertrifft der Gewinn der profitabelsten Methode den der aktuellen um mehr als 10% des größeren der beiden Gewinne (mindestens 0,02), wechselt das Gebäude zu ihr. Es gibt keine Monatsgrenze je Typ oder Markt. Auch ein Gebäude, dessen aktuelle Methode 0 Gewinn bringt, wird geprüft und wechselt, wenn eine Methode etwas einbringt.
- Gebäude mit 2 oder mehr Methodenplätzen werden Platz für Platz geprüft; ein Wechsel ändert nur diesen Platz. Auch Gebäude, deren Methode im Spiel gesperrt ist, werden umgestellt; einen Typ nehmen Sie mit „Methode“ unter „Nach Typ“ aus, einen Ort mit „Ausgenommene Orte“. Auch Ihre Gebäude auf dem Land anderer Staaten werden umgestellt; sie lassen sich nur nach Typ ausnehmen.
- Warten auf Vorprodukte: Eine Methode, die ein auf dem Markt knappes Vorprodukt nutzt (Mangel über 5% und Marktbestand unter 12 Monaten), das die aktuelle nicht nutzt, scheidet aus, und die beste der übrigen Methoden wird genommen. Nur ein Gebäude, das mangels eines Vorprodukts stillsteht und keine bessere Methode hat, darf auch eine nehmen, deren Vorprodukt knapp, aber nicht ganz ausgegangen ist. Solange für den Markt noch keine Knappheitstabelle vorliegt (direkt nach dem Laden), warten die Wechsel. Die Tabelle wird einmal im Monat erstellt.
- Tempo der Wechsel: Von Gebäuden, die zu einem Vorprodukt wechseln, das in den letzten 6 Tabellen knapp war, wechseln je Markt und Ware zwischen zwei Tabellen zuerst 1, danach so viele, wie das überschüssige Angebot decken kann. So wechseln nicht viele Gebäude zugleich auf dasselbe Vorprodukt und erzeugen eine neue Knappheit.

## 14. Was er nicht tut

::: info
- Gebäude zerstören, außer solange „Überzählige Stufen zerstören“ an ist (Abschnitt 9).
- Gebiete Ihrer eigenen Patrouillen ändern oder Flotten führen, die Sie nicht übergeben haben (Abschnitt 16).
- Handel in Märkten, in denen Sie keine Handelskapazität haben (Abschnitt 9; Handelsbestellungen führen nur Baumaterialien ein und, wenn Sie es wählen, Waren aus).
- Aufstände beruhigen (Zufriedenheit, Eingliederung, Bekehrung), außer durch die von Ihnen gewählten Kabinettsaufgaben (Abschnitt 15).
:::
