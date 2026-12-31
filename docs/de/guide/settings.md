---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-settings"
chapterGroup: "Anleitung"
chapterCode: "06"
chapterLead: "Übersichtsseite des Einstellungsfensters"
---

# Einstellungsfenster & Listen

<ShotShowcase spec-lang="german" :tabs='[{"id": "overview", "label": "Übersicht", "caption": "Übersicht", "file": "overview_german.jpg"}, {"id": "buildings", "label": "Gebäude", "caption": "Gebäude", "file": "buildings_german.jpg"}, {"id": "rgo", "label": "RG", "caption": "RG", "file": "rgo_german.jpg"}, {"id": "urban", "label": "Verstädterung", "caption": "Verstädterung", "file": "urban_german.jpg"}, {"id": "balance", "label": "Finanzen", "caption": "Finanzen", "file": "balance_german.jpg"}, {"id": "trade", "label": "Handel", "caption": "Handel", "file": "trade_german.jpg"}, {"id": "cabinet", "label": "Kabinett", "caption": "Kabinett", "file": "cabinet_german.jpg"}, {"id": "navy", "label": "Marinepräsenz", "caption": "Marinepräsenz", "file": "navy_german.jpg"}, {"id": "places", "label": "Orte", "caption": "Orte", "file": "places_german.jpg"}]' />

<TemplateCards />

### Auf einen Blick: Standardwerte & einstellbare Bereiche

| Einstellung | Standard (Wachstum) | Bereich | Ausgewogen / Vorsichtig |
| --- | --- | --- | --- |
| **Längste Amortisation (Monate)** | `60` | `12–240` (Schritt `12`) | `48` / `36` |
| **Zu behaltendes Geld (Monate)** | `1` | `0–24` | `2` / `3` |
| **Mindestens zu behaltendes Geld** | `50` | `50–10.000` | `50` / `50` |
| **Anteil für das Baubudget** | `10%` | `5–50%` (Schritt `5%`) | `10%` / `5%` |
| **Anteil Grundlagenkonto** | `6% / 10% / 10% / 4%` | `0–50%` (Schritt `5%`) | `5/7/7/3%` / `3/5/5/2%` |
| **Gewinn außerhalb Staatskasse** | `100%` | `0–100%` (Schritt `10%`) | `70%` / `30%` |
| **Bildung / Nahrung / Gesundh. / Glaube** | je `5%` | `0–30%` (Schritt `5%`) | Bild. `10%` / `5%` (Rest `5%`) |
| **Obergrenze der Konten** | `60%` | `30–90%` (Schritt `5%`) | `60%` / `60%` |
| **Baubeginne je Markt und Monat** | `6` | `1–20` | `6` / `6` |
| **Monate für Beförderung** | `24` | `0–120` (Schritt `6`) | `24` / `24` |
| **Kontrolle: Amortisation (Jahre)** | `20` | `5–100` (Schritt `5`) | `20` / `20` |
| **Öffentliche Gebäude / Monat** | `1` | `0–10` | `1` / `1` |

::: tip Technische Referenz
Genaue Bedingungen, Formeln, Schwellenwerte und Sonderfälle: [Genaue Grenzen, Standardwerte & Diagnose](/de/reference/conditions-and-formulas#cadence) · [Diagnose & Fehlerbehebung](/de/reference/troubleshooting) · [Kompatibilität & API (v6)](/de/reference/api-and-compatibility)
:::

## 12. Das Einstellungsfenster

Öffnen im Länderfenster: Inhalte-Reiter (Buchsymbol) → „Entscheidungen“ → „Wirtschafts-Automatisierung: Einstellungen“. Ist der eigene Mod Hofautomatik im Spiel, öffnen Sie es über „Wirtschafts- und Hof-Automatisierung: Einstellungen“, und dasselbe Fenster hat auch die Seite „Hof“. Solange das Spielmenü offen ist, ist es ausgeblendet; danach erscheint es wieder.

- Das Zahnrad oben links, „Automatisch bauen und verbessern“ (aus), schaltet den ganzen Mod an oder aus. Eine Zeile zeigt, ob er läuft und ob Schulden den Bau aufhalten; solange nur Markiertes gebaut wird, auch, wie viele Markierungen zuletzt gelesen wurden.
- Jede Seite hat links ihre Punkte und rechts die „Erklärung“. Ein goldenes Zahnrad heißt, dass der Punkt dem Mod überlassen ist; ein Klick darauf schaltet ihn an oder aus. Die Angabe daneben nennt, wer die Arbeit zurzeit erledigt (Mod oder Spiel). Klicken Sie einen Punkt an, erscheinen rechts seine Erklärung, seine Einstellungen und was davon ausgenommen ist. Das Zahnrad am Seitennamen ist golden, wenn der Mod etwas auf dieser Seite erledigt.
- „Empfohlene Einstellungen verwenden“ setzt Schalter und Zahlen auf die empfohlenen Werte zurück und beendet die Übergabe aller Flotten. Einstellungen je Typ, Gebäude und Ware, wer je Kabinettssitz entscheidet, und die Orte (Orte zum Ausbauen und ihre Bedingungen, ausgenommene Orte und Märkte, mit „Zuerst“ oder „Ausgenommen“ markierte Seeprovinzen) bleiben. Die Spielautomatisierung wird für Aufgaben, die der Mod nun übernimmt, abgeschaltet und für Aufgaben, die er nicht mehr übernimmt, zurückgegeben. „Spielautomatisierung wiederherstellen“ erscheint nur, wenn noch Spielautomatisierungen aus sind, die eine frühere Version abgeschaltet hat.
- Wird der Mod abgeschaltet, gibt er zurück, was er übernommen hat: die von ihm abgeschalteten Spielautomatisierungen, die Märkte, die Ausfuhrzölle, die geschlossenen Gebäude und ihre Subventionen. „Übergeben“ bleibt je Flotte gesetzt, und der Mod führt diese Flotten weiter, sobald Sie ihn wieder einschalten.
- In Spielständen, die schon eine frühere Version nutzten, ändern sich die Einstellungen nicht, außer: „Anleihe aufnehmen bei Staatskasse unter“ wechselt von 50 auf „Automatisch“, wo „Handelsbestellungen“ an ist, werden auch Ihre eigenen Handelsbestellungen dem Mod überlassen, und Statthalter werden nicht mehr gebaut. „Marktverlegung“ beginnt mit dem Wert, den „Neue Märkte“ hatte. Der Anteil „Grundlagen“ wird zu „Straßen“, „Märkte“, „Verstädterung“ und „Kontrolle“; hattet Ihr ihn geändert, steht auf der Seite „Finanzen“ einmal, wie er aufgeteilt wurde.

In Klammern stehen unten der empfohlene Wert und der Bereich, den Sie mit −/+ einstellen können.

### Übersicht

- „Stand zurzeit“: je Punkt eine Zeile, wer ihn zurzeit erledigt und was diesen Monat begonnen wurde; ein Klick auf die Zeile öffnet ihre Seite. „Bau zurzeit“: solange Schulden den Bau anhalten oder begrenzen, der Grund und ab wann es wieder normal läuft.
- „Vorlage“: Wachstum (Amortisation 60 Monate, 1 Monat behalten, Anteil für das Baubudget 10%, Straßen 6%, Märkte 10%, Verstädterung 10%, Kontrolle 4%, Wert des Gewinns außerhalb der Staatskasse 100%), Ausgewogen (48, 2, 10%, 5%, 7%, 7%, 3%, 70%), Vorsichtig (36, 3, 5%, 3%, 5%, 5%, 2%, 30%). Ein Klick füllt diese 8 Zahlen und die Anteile für Bildung (5%, 10%, 5%), Nahrung, Gesundheit und Glaube (je 5%), zusammen 12 Zahlen; die Karte, bei der alle übereinstimmen, erhält „Aktiv“. Weichen sie von jeder ab, wird „Eigene Werte“ angezeigt. Die empfohlenen Werte entsprechen Wachstum.
- „Eigene 1“ bis „Eigene 3“: „Speichern“ legt die aktuellen Einstellungen in einem Platz ab, „Laden“ stellt sie wieder her (bleibt im Spielstand). Gespeichert werden die Schalter und Zahlen, der vorrangige Ort, die Orte zum Ausbauen und ihre Bedingungen, die ausgenommenen Orte und Märkte, mit „Zuerst“ oder „Ausgenommen“ markierte Seeprovinzen sowie die Typen- und Warenlisten (ältere Plätze lassen sich weiter laden und ändern Einstellungen nicht, die sie nicht enthalten). Nicht gespeichert werden einzeln ausgenommene Gebäude, wer je Kabinettssitz entscheidet, die für das Kabinett gewählte Kultur und Religion und welche Flotten übergeben sind.
- „Exportieren“ schreibt einen Platz außerhalb des Spielstands (in pin_collections.txt des Spiels), „Importieren“ liest ihn in einen Platz ein, auch aus einem anderen Spielstand. Exportiert werden Zahlen, Schalter sowie Typen- und Warenlisten. Nicht exportiert werden die Orte (vorrangiger Ort, Orte zum Ausbauen, Ort und Art einer Bereichsbedingung, ausgenommene Orte und Märkte, mit „Zuerst“ oder „Ausgenommen“ markierte Seeprovinzen) und der Platzname; beim Laden bleiben Ihre aktuellen Orte. Ein mit „(ohne Listen)“ markierter Platz (aus einer älteren Version) lässt Ihre aktuellen Listen unverändert; „(ohne Typlisten)“ (mit anderen Gebäudetypen geschrieben) lädt nur die Warenlisten. Das Exportierte bleibt dort auch nach dem Entfernen des Mods; es schadet nicht.
- „Ergebnisse“: in diesem Monat bisher begonnene Bauten und ausgegebenes Geld (davon RG-Erweiterungen und Straßen). Darunter die Baubeginne je Bereich (öffentliche Projekte, Kontrolle, Aufwertungen, Verstädterungen, Märkte, Kanäle, Kais und Brücken). Dann das in den letzten 12 Monaten für Bau ausgegebene Geld, getrennt nach profitablen Gebäuden und dem Rest, und wie viel diese profitablen Gebäude laut Schätzung beim Baubeginn pro Monat zu ihrem Gewinn und zur Steuergrundlage beitragen sollten (nicht das tatsächlich Verdiente; Ausschalten des Mods beginnt die Zählung neu).

### Gebäude

*(aus stoppt nur diesen Punkt; die Listen rechts stehen in Abschnitt 13)*

- „Ausbau“ läuft immer (Abschnitt 3). „Neubau“ und „Erstes Gebäude am Markt“ (an): Abschnitt 4. „Aufwertung“ (an): Abschnitt 8.
- „Investitionen in Kontrolle“ (an) mit „Investitionen in Kontrolle: Amortisation (Jahre)“ (20; 5–100, Schritt 5): Abschnitt 5. Kontrollprojekte, normale Straßen und Marktverlegungen müssen sich in dieser Zeit amortisieren. Für neue Märkte gilt bei vorhandenem Geld die volle Zeit, beim Ansparen die Hälfte. Andere Straßenmodi beachten sie nicht.
- „Kanäle und Kais“ (an) mit „Brücken“ (aus), „Klöster“ (an) mit „Zu behaltender Glaubenseinfluss“ (0; 0–1000, Schritt 10) und „Pro Monat“ von „Öffentliche Gebäude“ (1; 0–10): Abschnitt 8.
- „Produktionsmethoden“ (an): Abschnitt 2. „Schließen und Wiederöffnen“, „Subventionen“ und „Überzählige Stufen zerstören“ (an): Abschnitt 9.
- „Baubedingungen“: „Was gebaut wird“ (Alles; Markierte): Abschnitt 3. „Bauprüfung“ (Täglich; Monatlich, Bei Bauende): Abschnitt 1. Prüft auch nach Ende oder Abbruch eines Gebäudebaus.
- „Längste Amortisation (Monate)“ (60; 12–240, Schritt 12): länger baut auch langsamer amortisierende Gebäude. Automatische Verlängerung: Abschnitt 7.
- „Baubeginne je Markt und Monat“ (6; 1–20): Es zählen Ausbauten, Neubauten, öffentliche Gebäude, RG und Aufwertungen.
- „Monate für Beförderung“ (24; 0–120, Schritt 6): länger baut auch, wo Arbeitslose noch nicht reichen. 0 zählt nur heutige Arbeitslose.
- „Gebäudestufenlimit beachten“ (aus): Abschnitt 3.
- „Reihenfolge der Kandidaten“: Die Gewichte darunter bestimmen, welcher der bestandenen Kandidaten zuerst kommt; bei gewöhnlichen Gebäuden bleiben Amortisation und Sicherheitsprüfungen unverändert.
- „Wert des Gewinns außerhalb der Staatskasse“ (100%; 0–100%): 100% reiht nach ganzem Gebäudegewinn, 0% nur nach Einnahmen für die Staatskasse. Bei gewöhnlichen Gebäuden, RG und Investitionen in Kontrolle wirkt es nur auf die Reihenfolge; die Amortisation wird mit dem ganzen Wert geprüft (Abschnitt 3). Bei RG-Verstärkungsgebäuden wird der Wert selbst damit multipliziert.
- „Wert der Kontrolle“ (70%; 0–100%): 100% reiht nach Wert × Kontrolle, 0% ignoriert sie.
- „Wert der Behebung von Knappheit“ (0%; 0–100%), „Wert der Beschäftigung“ (0%; 0–100%), „Material- und Lagerausgleich“ (aus): Abschnitt 3.

### RG

- „Was ausgebaut wird“ von „RG-Ausbau“ (an) (Nur Vorprodukte; Wachstum und Nahrung) und „RG-Verstärkungsgebäude“ (aus): Abschnitt 8.
- „Nach Rohstoff“: Ist das Zahnrad eines Rohstoffs aus, baut der Mod seine RG nicht aus.

### Verstädterung

- Aufstiege und die drei Straßenmodi stehen in Abschnitt 8. Die sechs Gruppen der Stadtrechte stehen in Abschnitt 11.
- Einstellungen von „Aufstieg zu Stadt und Großstadt“: „Verstädtern ab Bevölkerung“ (5; 5–50, in Tausend), „Verstädtern ab Kontrolle“ (0%; 0–100%; bei 0% wird sie nicht beachtet), „Wert eines Flusses“ (0,5; 0–3), „Wert eines Hafens“ (1; 0–4), „RG-Wert behalten“ (1; 0–3), „Nahe der Bevölkerungskapazität“ („Wie die anderen“; auch „Später“ und „Zuerst“), „Im Markt knappe Rohstoffe behalten“ (an), „Empfohlene Werte verwenden“ (setzt nur diese Werte zurück).

### Finanzen

- Gesamte Finanzen (AUS) · Kreditverwaltung (AN) · Diplomatieausgaben / Übriger Unterhalt / Militärunterhalt  ·  „Kriegsvorbereitung“ (aus): Eingeschaltet stehen Gebäude, die Waren herstellen, die Ihre Einheiten verbrauchen und die dem Markt fehlen, wie im Krieg höher im Rang (× 1,5), und der Militärunterhalt folgt auch im Frieden den Anteilen für Krieg.
- „Zu behaltendes Geld (Monatseinnahmen)“ (1; 0–24): Abschnitt 7. Höher: mehr Reserve, weniger Ausgaben. „Mindestens zu behaltendes Geld“ (50; 50–10000): Die Reserve fällt nie darunter.
- „Anteil für das Baubudget“ (10%; 5–50%, Schritt 5%): Preisobergrenze für Aufwertungen sowie Kanäle und Kais und der Rahmen für öffentliche Gebäude und Verstädterung (Abschnitt 7).
- „Bei Defizit früh ausgeben (Monate)“ (0 = nie; 0–240, Schritt 12): Abschnitt 7. Mehr Gebäude, aber Schulden kommen früher und werden größer.
- „Auch mit Schulden bauen“ (aus): Eingeschaltet gelten die Schuldenregeln aus Abschnitt 7 nicht; auch mit Schulden wird wie gewohnt gebaut.
- „Anteile neben dem Gewinn“: „Straßen“ (6%), „Märkte“ (10%), „Verstädterung“ (10%), „Kontrolle“ (4%; je 0–50%, bis 10% in Schritten von 1%, darüber von 5%), „Bildung“, „Nahrung“, „Gesundheit“, „Glaube“ (je 5%; 0–30%) und „Obergrenze der Konten“ (60%; 30–90%), die übrigen in Schritten von 5%: die Konten aus Abschnitt 7. Bei 0 wird nichts zurückgelegt. Mit Hofautomatik im Spiel gibt es dort auch „Hof“ (15%; 0–30%). Unter den ersten vier stehen das Ersparte und das Ziel, wofür es ist (der Knopf daneben zeigt den Ort auf der Karte), wie lange es noch dauert und warum nichts gespart oder begonnen wird; Städte und Großstädte haben je eine Zeile. Unter der Obergrenze steht die Summe der Anteile, die diesen Monat zurückgelegt werden.

### Handel

- „Neue Märkte“ und „Marktverlegung“ (Aus; Empfehlungen zeigen, Automatisch): Abschnitt 6. „Markthandel“, „Handelsbestellungen“ und „Ausfuhrzölle“ (an): Abschnitt 9.
- Einstellungen von „Handelsbestellungen“: „Auch meine eigenen Handelsbestellungen diesem Mod überlassen“ (an): Abschnitt 9. „Vor den Bauten des Mods einführen“ (an): bestellt die Materialien eines gerade begonnenen Gebäudes, bevor seine Nachfrage den Markt erreicht. „Einfuhren sperren, die Bauten fehlen“ (aus): Solange sie knapp sind, verdrängt anderer Handel diese Einfuhren nicht.
- „Auch Ausfuhr-Handelsbestellungen erstellen“ (aus): erstellt auch Ausfuhrbestellungen für Waren mit einem Überschuss, der nicht aus Einfuhren stammt, und einem Bestand von mindestens 3 Monaten örtlicher Nachfrage. Dafür gelten „Mindestgewinn der Ausfuhr“ (0,25; −0,5 bis 1), „Nahrungsanteil für die Ausfuhr“ (50%; 0–100%) und „Monate Vorrat für Kriegsgüter“ (6; 0–24).
- „Nach Ware“: Wählen Sie je Ware ihren „Zollzweck“ (wechselt per Klick) und ob „Order“ erlaubt ist (nur Baumaterialien). Eine Spalte ist nur änderbar, solange ein Punkt an ist, der sie nutzt. Waren, bei denen „Ausfuhr“ aus ist, schickt der Handel des Mods nicht aus Ihren eigenen Märkten hinaus (zwischen Ihren Märkten bewegen sie sich weiter), und der Mod erteilt für sie keine Ausfuhrbestellungen. „Einfuhr“ gilt ebenso für Waren, die aus anderen Märkten in Ihre eigenen kommen, und für Einfuhrbestellungen.
- „Nach Markt“: je Markt „Zuständig“ (wer seinen Handel führt) und die Zahnräder „Handel“ und „Verlegen“. Ein Markt, dessen Zahnrad aus ist, bleibt bei diesem Punkt außen vor.

### Kabinett

[Abschnitt 15.](./cabinet)

### Marinepräsenz

[Abschnitt 16.](./navy)

### Orte

- „Zuerst ausbauen“, „Orte zum Ausbauen“ und „Ausbau nach Bedingungen“: Abschnitt 10.
- „Ausgenommene Orte“: Der Mod lässt die Orte aus, die Sie auf der Karte wählen (Bau, RG, Straßen, Märkte, Verstädterung, Stadtrechte, Produktionsmethoden, Schließen, Kabinettsarbeit). Bei der nächsten Monatsprüfung öffnet er dort die von ihm geschlossenen Gebäude wieder und beendet seine eigenen Subventionen.

## 13. Einstellungen nach Typ und nach Gebäude, letzte Kandidaten

Die drei Listen rechts auf der Seite „Gebäude“.

- „Nach Typ“: die Gebäudetypen, die Sie besitzen. Filter nach Name, Kategorie-Schaltfläche (nur diese Kategorie) und „Nur geänderte“. Die Zahnräder „Ausbau“, „Neu“, „Aufw.“, „Methode“ und „Schl.“ nehmen einen Typ von je einem Punkt aus (eine Spalte erscheint, solange ihr Punkt an ist).
- „Bauweise“, produzierende Typen: „Automatisch“ → „Zuerst“ → „Ausgenommen“. „Zuerst“ erweitert den Typ vor anderen bestandenen Kandidaten; „Ausgenommen“ nimmt ihn von allem automatischen Bauen aus (Ausbau, Aufwertung, Neubau). „Gruppe“ gibt allen Typen derselben Kategorie die Einstellungen dieses Typs.
- Typen für Kontrolle und Infrastruktur (Büttel und Ähnliches): „Automatisch“ ⇔ „Ausgenommen“. Beim Örtlichen Statthalter und beim Marinestatthalter steht „Manuell“ statt einer Schaltfläche: Der Mod baut sie nie.
- Öffentliche (nicht produzierende) Typen: „Nicht erlaubt“ → „Erlaubt“ → „Priorität“ → „Ausgenommen“ (anfangs alle Nicht erlaubt). Bei „Nicht erlaubt“ bauen die Konten für Bildung, Nahrung, Gesundheit und Glauben (Abschnitt 7) ihre Typen trotzdem; bei „Ausgenommen“ auch sie nicht. Abschnitt 8. Die Einstellung für Heeresersatz oder Häfen erlaubt ebenfalls passende Gebäude. Ausnahmen gelten weiter.
- „Schließen, Subventionen und Zerstören“ unter „Nach Gebäude“ (solange „Schließen und Wiederöffnen“ oder „Überzählige Stufen zerstören“ an ist): Ihre Gebäude, die „Geschlossen“, „Subventioniert“ oder „Unrentabel“ sind. Steht die Schaltfläche auf „Ausgenommen“, wird dieser Gebäudetyp an diesem Ort nicht geschlossen, geöffnet, subventioniert oder zerstört. Das vom Mod geschlossene öffnet er wieder, seine eigene Subvention nimmt er zurück.
- „Ausgenommene Gebäude“: die einzeln vom automatischen Bau ausgenommenen Gebäude. „Entfernen“ nimmt eines wieder auf. „Ausgenommene Typen ohne Gebäude am Ort“: Typen, die Sie an einem Ort ausgenommen haben, an dem dieses Gebäude nicht mehr steht (dort wird nichts dieses Typs gebaut); ein Klick nimmt einen wieder auf.
- „Letzte Kandidaten“: die Gebäude der letzten Entscheidung und ihr Ergebnis, auch solche im Bau. Neue Typen an einem Ort, RG, Straßen, Kanäle und andere Arbeiten stehen hier nicht. Die Schaltfläche einer Zeile, „Automatisch“ ⇔ „Ausgenommen“, gilt nur für diesen Gebäudetyp an diesem Ort.
- Ergebnisse: Bau nicht möglich (Spielprüfung) / Wartet auf Aufzeichnungen / Kein erwarteter Wert (Wert 0 oder weniger) / Amortisation zu lang / Waren fehlen / Arbeiter fehlen / Diesen Monat zurückgestellt (bestanden, aber Budget, Anzahl je Markt oder gleichzeitige Bauten ließen keinen Platz) / Begonnen / Im Bau / Gebäudestufenlimit („Gebäudestufenlimit beachten“ ist an, oder der Ort liegt an der Front).

## [Forschung](./research)

Öffnet die Fortschrittsliste, um einen Vorschlag zu sehen oder die Planung der MOD zu überlassen.
