---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-cabinet"
chapterGroup: "Optionale Systeme"
chapterCode: "07"
chapterLead: "Bis zu 20 geordnete Kabinettsaktionen für übertragene Plätze und Besetzung freier Stellen."
glanceKey: "cabinet"
---

# Kabinett

<FlowChartOps kind="cabinet" />

### Auf einen Blick: Standard-Reihenfolge (17 Kabinettsaktionen)

| # | Aktion | Beginn | Ende | Dringend / Limit |
| --- | --- | --- | --- | --- |
| 1 | Regierung stärken | `< 52` *(Stämme `< 36`)* | `56` *(Stämme `44`)* | Dringend `30` *(Stämme `20`)* |
| 2 | Land stabilisieren | `< 0` | `2` | Dringend `-25` |
| 3 | Erholungsbemühungen | Wohlstand `≤ -10%` | `0%` | Limit `2` Sitze |
| 4 | Rebellenunterdrückung | Fortschritt `≥ 50%` | `40%` | Keine Ruhe `≥ 75%` |
| 5 | Stand beschwichtigen | Zufriedenheit `< 45%` | `50%` | `< 25%` bei Min.-Steuer |
| 6 | Provinz eingliedern | Erobert | Eingegliedert | Limit `10` Sitze |
| 7 | Provinzkontrolle erhöhen | `max − Kontr. ≥ 10%` | Max. erreicht | Limit `1` *(Land)* |
| 8 | Stammesleute niederlassen | `≥ 1.000` | `< 500` | Ohne Nomaden |
| 9 | Pops in Kultur angleichen | Kein Kern | Kern / `95%` | Limit `1` Sitz |
| 10 | Provinz bekehren | Unter Ziel | `95%` | Limit `2` Sitze |
| 11 | Kriegsmüdigkeit verringern | `3` Krieg / `6` Frieden | `< 2` | Dringend `8` |
| 12 | Inflation verringern | `≥ 2%` | `1%` | 1 J. Ruhepause |
| 13–17 | Bedenken / Instit. / Verst. / Dipl. / Entw. | Verfügbar | — | Entwickeln Limit `10` |

<ZoomShot src="/screenshots/cabinet_german.jpg" alt="Kabinett" caption="Kabinett" />

::: tip Technische Referenz
Genaue Bedingungen, Formeln, Schwellenwerte und Sonderfälle: [Standard-Kabinettsliste (17 Aktionen) & Abklingzeiten](/de/reference/conditions-and-formulas#optional-systems) · [Diagnose & Fehlerbehebung](/de/reference/troubleshooting) · [Kompatibilität & API (v6)](/de/reference/api-and-compatibility)
:::

## 15. Kabinett (standardmäßig aus)

Ist „Arbeit des Kabinetts“ (aus) auf der Seite „Kabinett“ eingeschaltet, gibt der Mod dem Kabinett seine Aufgaben. Solange es aus ist, bietet „Wer entscheidet, wenn nicht der Mod“ die Wahl zwischen „Spiel“ (dessen Automatisierung „Kabinett“) und „Von Hand“.

- Beim Mod legen Sie auf dieser Seite Sitze und Prioritäten fest. Für jeden Sitz wählen Sie „Mod“ (folgt den Prioritäten), „Nur diese Aufgabe“ (eine Aufgabe Ihrer Wahl) oder „Ausgenommen“ (bleibt unberührt). Ändern Sie die Aufgabe eines Sitzes auf „Mod“, entscheidet der Mod am nächsten Monatsanfang wieder nach den Prioritäten. Aufgaben, die nicht darin stehen, werden beendet, auch solche mit fester Dauer; soll eine weiterlaufen, stellen Sie den Sitz auf „Ausgenommen“. Kein Mitglied wird je ersetzt. Nur die ersten 12 Sitze können übergeben werden. Weitere bleiben manuell.
- Prioritäten: bis zu 20 der 81 Kabinettsaktionen des Spiels in Ihrer Reihenfolge. Einmal im Monat werden die Aufgaben von oben nach unten besetzt; eine, die gerade nicht nötig ist, überlässt ihren Sitz der nächsten. Noch nicht verfügbare Aktionen lassen sich im Voraus wählen. Bei vielen sind Beginn und Ende, die Zahl der Sitze und „Orte“ (welche zuerst kommen) änderbar; auch die Zielkultur der Angleichung und die zu verbreitende Religion sind wählbar. Migration fördern schickt Menschen entweder in die Stadt, die den 30.000 für eine Großstadt am nächsten ist, eine Stadt nach der anderen („Großstadtnahe Städte zuerst“; eine Stadt, die es geschafft hat, in einem Jahr kaum gewachsen ist oder keine Großstadt mehr werden kann, ruht 5 Jahre), oder dorthin, wo der Platz bei Bevölkerungskapazität und Kontrolle am größten ist („Der meiste Platz zuerst“).
- Empfohlene Reihenfolge mit Beginn und Ende. Schnell erledigt, bessert sich aber nicht ohne Sitz: Regierung stärken (Regierungsmacht unter 52, bis 56; Stämme 36 und 44); Land stabilisieren (Stabilität unter 0, bis 2); Erholungsbemühungen (ein Ort mit −10% Wohlstand oder weniger, bis 0); Rebellenunterdrückung (Rebellen bei 50%, bis 40%); Stand beschwichtigen (Zufriedenheit unter 45%, bis 50%). Lange Aufgaben, die ohne Sitz nicht vorankommen: Provinz eingliedern (eroberte Provinzen); Provinzkontrolle erhöhen; Stammesleute niederlassen (ab 1.000 Stammesleuten in einer Provinz, bis unter 500); Pops in unsere Kultur angleichen; Provinz bekehren. Was mit der Zeit von selbst kommt: Kriegsmüdigkeit verringern (ab 3 im Krieg oder 6 im Frieden, bis unter 2); Inflation verringern (ab 2%, bis 1%); Bedenken zerstreuen; Institutionen fördern. Zuletzt: Verstädterung fördern; Diplomatische Bestrebungen; Provinz entwickeln (zuerst Ihre Orte zum Ausbauen, dann die besten Provinzen).
- Verteilung der Sitze: Jede Aufgabe, die etwas zu tun hat, bekommt der Reihe nach einen Sitz, bevor eine einen zweiten erhält („Zuerst je Aufgabe ein Sitz“, an). Am Ersten jedes Monats werden alle Aufgaben neu geprüft. Hat eine höhere etwas zu tun, nimmt sie zuerst ein freies Mitglied, dann einen zweiten Sitz, dann den Sitz der untersten Aufgabe. Das Erreichte bleibt; eine Bekehrung kann über 95% aber nicht neu beginnen. Ab dem Wert „Dringend ab“ (Regierungsmacht 30, Stämme 20; Kriegsmüdigkeit 8; Stabilität −25) kommt eine Aufgabe vor der Reihenfolge dran.
- Regierung stärken, Land stabilisieren, Rebellenunterdrückung, Kriegsmüdigkeit verringern und Inflation verringern ruhen ein Jahr, wenn ein Jahr mit Sitz nichts gebessert hat. Ab dem dringenden Wert und solange die Rebellen bei 75% oder mehr stehen, ruhen sie nicht.
- Provinzkontrolle erhöhen: Der Sitz geht an eine Provinz, deren Kontrolle mindestens 10 Punkte („Spielraum nach oben“) unter ihrem eigenen Maximum liegt und es nicht binnen eines Jahres von selbst erreicht. Am Maximum wird der Sitz frei; „Sitz behalten“ lässt ihn dort.
- Stand beschwichtigen: Solange der Mod die Steuersätze festlegt, bekommt nur ein Stand einen Sitz, den selbst die niedrigste Steuer nicht auf 25% Zufriedenheit bringt. Für „Nur diese Aufgabe“ gilt diese Regel nicht.
- „Wie weit“: Die Angleichung läuft, bis der Ort ein Kern wird, oder bis zu einem Anteil Ihrer Wahl, die Bekehrung bis zu einem Anteil (95%). Beides ist von 50% bis 100% einstellbar.
- Eine Aufgabe geht an das Mitglied, das die passende Fähigkeit am besten beherrscht; auch die persönliche Kabinettseffizienz zählt.
- Angleichung und Bekehrung lassen Provinzen mit einem ausgenommenen Ort aus und enden, wenn Sie später einen ausnehmen. Andere Arbeit endet, wenn die Orte, die Sie dem Mod in dieser Provinz oder diesem Gebiet überlassen, sie nicht mehr brauchen (Arbeit mit fester Dauer läuft bis zum Ende). Eine Provinz, deren Anteil sich in einem Jahr kaum bewegt, ruht 5 Jahre. Aus einer Provinz mit einem Ort zum Ausbauen oder einem ausgenommenen Ort wird niemand fortgeschickt.
- „Freie Sitze besetzen“ (an): Ein Sitz ohne Mitglied erhält den besten verfügbaren Charakter (auch Eigenschaften zählen; Generäle und Admiräle behalten ihren Posten). Ist niemand geeignet, wird ein Höfling eingestellt, höchstens einer im Monat, solange Sie mindestens 30 Politeinfluss haben. „Kronencharaktere bevorzugen“ (aus) vergleicht zuerst geeignete Kronencharaktere.
- Ältere Spielstände: Eine nie geänderte Reihenfolge des Kabinetts wird zur neuen empfohlenen; eine geänderte bleibt und erhält 10 weitere Plätze.
