# Kontrolle, Märkte, Orte & Stadtrechte

<div class="ea-glance"><span class="ea-badge is-on">Büttel: AN</span><span class="ea-badge is-manual">Statthalter: Nur manuell</span><span class="ea-badge is-off">Märkte: AUS</span><span class="ea-badge is-on">Stadtrechte: AN</span><span class="ea-badge is-off">Marktrechte: AUS</span></div>

<FlowChartOps kind="markets" />

### Auf einen Blick: Kontrolle, Märkte, Vorrangorte & Stadtrechte

| Funktion | Standard | Wichtige Bedingungen | Limit / Abklingzeit |
| --- | --- | --- | --- |
| **Büttel (Kontrolle)** | AN | `ΔSteuergr. − Unterhalt`, Unterhalt `≤ 50%` Überschuss, Amort. `≤ 20 J.` | Max. `1/Mo.` |
| **Örtl. / Marinestatthalter** | **Manuell** | Nie vom Mod gebaut; bestehende zählen mit | Spielerwahl |
| **Neue Märkte** | AUS (3-stufig) | `MZ < 50%`, 8 Stellen, `≥ 6` Orte, `0,5×` Amort. beim Sparen | `1/J.`, `5 J.` Ort, Rebellenstopp |
| **Marktverlegung** | AUS (3-stufig) | `800 × (1 + Infl.)`, nie Hauptsitz, `≥ 6` Orte bleiben | `5 J.` Sperre, `1 J.` global |
| **Zuerst ausbauen / Orte z. A.** | Keine | `× 1,5` Rang; ländl. Vorrangort wartet auf Stadt | Je `1` Platz/Mo. (Neu/Kontr./Öff.) |
| **Stadtrechte** | AN (Markt AUS) | Industrierechte, `Politeinfluss ≥ 95`, wahrt Hauptsitz-Reserve | Max. `1/J.` |

::: tip Technische Referenz
Genaue Bedingungen, Formeln, Schwellenwerte und Sonderfälle: [Kontrolle, Märkte, Verlegung & Stadtrechte](/de/reference/conditions-and-formulas#territory) · [Diagnose & Fehlerbehebung](/de/reference/troubleshooting) · [Kompatibilität & API (v5)](/de/reference/api-and-compatibility)
:::

## 5. In Kontrolle investieren

- Baut Büttel (heben das Kontrollmaximum einer Landsiedlung). Stehen sie unter „Nach Typ“ auf „Ausgenommen“, werden sie nicht gebaut. Örtliche Statthalter und Marinestatthalter baut der Mod nie, auch nicht in einem Spielstand, in dem eine frühere Version sie bauen sollte: Ihr Standort betrifft das ganze Land, daher entscheiden Sie darüber und bauen sie selbst. Bestehende Statthalter zählen in den Berechnungen zu Kontrolle, Straßen und Märkten mit.
- Wert = Steuergrundlage aus höherer Kontrolle − Unterhalt. Der Teil, der nicht beim Land ankommt, zählt in der Reihenfolge mit „Wert des Gewinns außerhalb der Staatskasse“; ob sich die Investition amortisiert, wird am ganzen Wert geprüft. Der Unterhalt muss außerdem in die Hälfte des monatlichen Überschusses passen. Höchstens eine im Monat.
- Geld zuletzt: Von den Gebäuden, denen nur das Geld fehlt, wird das mit dem höchsten Wert je Preis zum Ziel des Kontrollkontos (Abschnitt 7), und dafür wird gespart. Gibt es ein Konto, wird nur dessen Geld genutzt; ohne Konto („Grundlagen“ unter „Anteile neben dem Gewinn“ steht auf 0) höchstens die Hälfte der Staatskasse oberhalb der Reserve.
- Nur dort, wo der Preis binnen „Investitionen in Kontrolle: Amortisation (Jahre)“ zurückkommt. Der eingestellte Zeitraum ist der Grundwert; die automatische Verlängerung steht in Abschnitt 7.

## 6. Neue Märkte und Verlegung (standardmäßig aus)

- Kandidaten: Ihre Städte und Großstädte und Orte mit Marktzugriff unter 25%. Ausgenommen sind Orte, bei denen Sie mit dem Besitzer des aktuellen Marktes einen Vertrag über Marktanziehung haben (wie bei der Aktion des Spiels).
- Ein neuer Markt ist für Ihre Orte da, die kein Markt gut versorgt (Marktzugriff unter 50%). Diese Gebiete werden nacheinander geprüft, je einige Monate lang: bis zu acht mögliche Stellen, wobei der Marktzugriff von jeder aus Schritt für Schritt berechnet wird wie bei einer Verlegung. Wert einer Stelle = was diese Orte an Steuergrundlage × Kontrolle × Marktzugriff gewinnen, abzüglich allem, was Ihre Orte verlieren; Gewinne schon gut versorgter Orte zählen nicht, und die Wahl bei „Zuerst ausbauen“ spielt keine Rolle. Der Gewinn muss größer sein als der mögliche Schätzfehler, und mindestens sechs Orte müssen zum Markt kommen.
- Kostenschätzung: (250 + 5 × monatliche Einnahmen des Landes) × (1 + Inflation) × Marktzugriff (mindestens 10%). Es wird der tatsächliche Preis des Spiels bezahlt.
- An der besten Stelle des Gebiets wird gebaut, wenn die Mehreinnahmen den Preis binnen der Hälfte von „Investitionen in Kontrolle: Amortisation (Jahre)“ einbringen (binnen der ganzen Zeit, wenn das Geld schon da ist). Höchstens einer im Jahr, einer zur Zeit. Bezahlt wird aus dem Marktkonto (Abschnitt 7). Solange für einen gespart wird, warten die anderen Gebiete. Unter der Erklärung von „Neue Märkte“ steht für jedes Gebiet, wo ein Markt kommt oder warum noch nicht.
- Nach einem bezahlten Marktbaubeginn wartet dasselbe Land normalerweise 5 Jahre, bevor es am selben Ort erneut baut. Sinkt der Marktzugriff von mindestens 25% auf unter 25%, kann der Ort erneut in Betracht kommen; ein anderes Land ist nicht betroffen.
- Nicht, wo Anhänger eines Aufstands über 50% Fortschritt 10% oder mehr der Bevölkerung stellen, und nicht an der Front eines Krieges: Bei geringer Kontrolle hebt ein Markt die vom Land nicht eintreibbare Steuer und beschleunigt den Aufstand.
- <strong>Marktverlegung</strong> (aus; eigener Schalter): verlegt das Zentrum eines Marktes in die Stadt oder Großstadt dieses Marktes, von der aus der Marktzugriff Ihrem Land am meisten bringt: die Summe aus Steuergrundlage × Kontrolle × Marktzugriff über alle Ihre Orte, samt denen, die der Markt von den Nachbarn gewänne oder an sie verlöre. Der Mod prüft Ihre Märkte nacheinander, je zwei bis vier Monate lang, und berechnet den Marktzugriff Schritt für Schritt (Gelände, Straßen, Flüsse, Küsten, Häfen). Verlegt wird, wenn der Gewinn größer ist als der mögliche Fehler der Schätzung, die zusätzlichen Einnahmen den Preis und die verlorenen Marktgebäude innerhalb von „Investitionen in Kontrolle: Amortisation (Jahre)“ wieder einbringen, mindestens sechs Orte im Markt bleiben und auf dem Marktkonto der Spielpreis angespart ist (steht „Grundlagen“ auf 0, gibt es kein Konto: Das Geld über der Reserve muss mindestens das Doppelte des Preises betragen). Der Markt des Hauptsitzes wird nie verlegt; ein eben gegründeter oder verlegter Markt bleibt fünf Jahre, und der Ort, den ein Markt verlassen hat, erhält fünf Jahre lang keinen neuen. Keines der beiden Enden darf an der Front oder an einem ausgenommenen Ort liegen; nach einer Gründung oder Verlegung geschieht ein Jahr lang keines von beiden. „Nach Markt“ nennt für jeden Markt, warum er bleibt oder wohin er kommt; ein dort mit „Verlegen“ ausgenommener wird nicht verlegt (das bleibt in den eigenen Plätzen, wird aber nicht außerhalb des Spielstands gespeichert). Die Kosten zählen zu den Ausgaben des Monats. Das Marktkonto spart, solange einer der beiden Schalter an ist. Sind beide an, kommt der nächste neue Markt zuerst: Für eine Verlegung wird in den Monaten gespart, in denen für keinen neuen Markt gespart wird. Ein neuer Markt, dessen Preis das Konto in 36 Monaten nicht erreichen kann oder der ohne Konto auf Geld wartet, hält die Verlegung nicht auf. Nach einem neuen Markt ist eine schon gefundene Verlegung an der Reihe; und wo eine Verlegung ein Gebiet versorgen wird, geht sie dort einem neuen Markt vor.
- Beides steht auf „Aus“ (anfangs), „Empfehlungen zeigen“ oder „Automatisch“ (im Sinne dieses Abschnitts eingeschaltet). Bei „Empfehlungen zeigen“ rechnet der Mod genauso und zeigt Ort, Mehreinnahmen, Preis und die Jahre bis zur Amortisation; er spart nichts und zahlt nichts, und eine bloße Empfehlung hält nichts anderes auf. Haben Sie es selbst getan, rechnet er mit der neuen Karte neu.

## 10. Vorrangiger Ort und Orte zum Ausbauen

### Vorrangiger Ort

*(„Zuerst ausbauen“ auf der Seite „Orte“)*

„Auf Karte wählen“ bestimmt einen Ihrer Orte. Er hat dann Vorrang bei Erhebung zur Stadt und Großstadt und neuen Gebäuden und wird auch dann erhoben und erhält Kais und Kanäle, wenn „Aufstieg zu Stadt und Großstadt“ oder „Kanäle und Kais“ aus ist (Brücken nur, wenn sie an sind; Abschnitt 8). Eine Landsiedlung baut nichts anderes, bis sie Stadt ist (solange das Spiel die Stufe erlaubt und das Verstädterungskonto sie bezahlen kann, und nicht bei Schulden); die Erhebung zur Stadt geht Bütteln vor. „Entfernen“ hebt die Wahl auf. Der Hauptsitz wird nie verlegt.

### Orte zum Ausbauen

*(„Orte zum Ausbauen“)*

„Auf Karte wählen“ bestimmt beliebig viele Ihrer Orte; erneutes Wählen nimmt einen heraus, „Alle löschen“ leert die Liste. Mit „Ausbau nach Bedingungen“ kommen zu Beginn jedes Monats Ihre Orte hinzu, die alle gesetzten Bedingungen erfüllen: Eingliederung, Landsiedlung oder Stadt / Großstadt, Kontrolle unter, Marktzugriff unter, Bevölkerung unter oder mindestens, und dieselbe Provinz, dasselbe Gebiet, dieselbe Region oder derselbe Markt wie ein gewählter Ort (anfangs alles aus; eingenommenes Land, das sie erfüllt, kommt von selbst hinzu). Der Mod wählt sie nie selbst. Ab dem nächsten Monat halten neue Gebäude, Büttel und öffentliche Gebäude je einen Platz im Monat für diese Orte frei, und sie zählen in der Reihenfolge 1,5-mal so viel; ein Gebäude muss sich weiterhin in derselben Zeit amortisieren. Orte an der Front und ausgenommene Orte beginnen vorerst nichts. Wo Rebellen mit mehr als halbem Fortschritt ein Zehntel der Bevölkerung stellen, ruhen dieser Vorrang und die Wachstumsaufgaben des Kabinetts; gewöhnlicher Bau ist weiter möglich (die Markierung bleibt). Die Liste zeigt je Ort Kontrolle und Marktzugriff, den Zustand („Im Bau“, „Wartet“, „Front“, „Rebellen“, „Nicht Eures“), was der Mod dort diesen Monat begonnen und bezahlt hat und wie weit die Gebäudekandidaten dort kamen; darunter die Summe des Monats. „Auf Karte zeigen“ wechselt in den Kartenmodus „Orte zum Ausbauen“.

## 11. Stadtrechte

- <strong>Stadtrechte</strong> (an): verleiht mit Politeinfluss Industrierechte, höchstens eines im Jahr, im Rahmen der bestehenden Rechte, Plätze, Gesetze und der Reservierung des Hauptsitzes. Bestehende Rechte werden nie entzogen. Abschalten bricht noch nicht erfolgte Vergaben ab.
- <strong>Marktrechte</strong> (aus; nur solange das obige an ist): fügt Marktrechte hinzu, wo der gemessene Marktzugriff zu gering ist, getrennt von der Industrie gereiht.
- <strong>Empfohlene Stadtrechte</strong>: „Stadtrechte empfehlen“ zeigt nur an, welche Orte sich am besten für Industrie-, Markt-, RG-, Nahrungs-, Bildungs- und Hafenrechte sowie für Aufwertungen eines bestehenden Rechts eignen. Es vergibt und kostet nichts; „Stadtrechte öffnen“ öffnet das normale Spielfenster, wo Bestätigung und Preis des Spiels gelten.
