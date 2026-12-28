---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-construction"
chapterGroup: "Spezifikation"
chapterCode: "03"
chapterLead: "Ausbau, Neubau, RG, Straßen, Upgrades, Verstädterung, Kanäle und Kais im Rahmen des Budgets."
glanceKey: "construction"
---

# Gebäude, Neubau & RG

<FlowChart kind="buildings" />

### Auf einen Blick: Gebäudeprüfungen, Straßen, Verstädterung & Kanäle

| Funktion | Genaue Schwelle / Formel | Limit / Grenze |
| --- | --- | --- |
| **Gebäude-Ausbau** | Profitabel, voll besetzt, `≥ 3 Mo.` Verlauf, Voll-Amort. `≥ Preis` | `6/Markt`, `1/Ort`, `50/Mo.` |
| **Arbeiter & Aufstieg** | `arbeitslose + aufsteigende(24 Mo.) ≥ Bedarf` | `0` = nur heutige Arbeitslose |
| **Marktsättigung (Pipeline)** | `max(0.4, scale / (scale + queued))` (`scale ≥ 3`) | Nur für die Rangfolge |
| **Neubau (bewährt)** | Gleicher Markt, höchste Kontrolle zuerst (`Gew. > 0`) | Bis zu `3` weitere Orte |
| **Erstes Gebäude am Markt** | Anderer Markt mit `0` eigenen, knapper Ausstoß, `0,5×` Wert | `1/Typ`, `3/Mo.`, `3 Mo.` Pause |
| **Straßen** | `MZ < 75%`, Gewinn `≥ 0,5`, Nähekosten `16 / 18,3 / 21,3 / 32`, Zugewinn `≥ 1` | `1/Mo.`, keine Meerenge |
| **Stadt / Großstadt / Megalopolis** | Bev. `30k` / `400k`; Kassengate `1.200 / 4.400 / 16.000` (10 J.) | Keine neue Stadt bei Stadt `< 30k` |
| **Kanäle / Kais / Brücken** | Kanal: Großstadt `Entw. ≥ 20`; Kai: Küstenstadt; `Kontrolle ≥ 30%` | `1/Mo.`; Brücken std. AUS |

<FlowChart kind="urban" />

<ZoomShot src="/screenshots/buildings_german.jpg" alt="Gebäudeseite" caption="Gebäudeseite" />

<ZoomShot src="/screenshots/rgo_german.jpg" alt="RG" caption="RG" />

::: tip Technische Referenz
Genaue Bedingungen, Formeln, Schwellenwerte und Sonderfälle: [Gebäudeprüfungen, Rangfolge & Zusatzbau](/de/reference/conditions-and-formulas#buildings) · [Diagnose & Fehlerbehebung](/de/reference/troubleshooting) · [Kompatibilität & API (v6)](/de/reference/api-and-compatibility)
:::

## 3. Gebäude erweitern

### Kandidaten

Ihre produzierenden Gebäude, die profitabel, voll besetzt und unter ihrer Maximalstufe sind, ohne laufenden Bau und mit drei Monaten Gewinnaufzeichnungen. Die Auto-Erweitern-Markierung des Spiels ändert hier nichts, außer bei „Markierte“ aus dem nächsten Absatz.

### Nur Markiertes

Steht „Was gebaut wird“ auf „Markierte“ (Seite „Gebäude“, „Baubedingungen“; anfangs „Alles“), beginnt der Mod nur Gebäude und RG, die Sie im Spiel auf Auto-Erweitern gestellt haben, innerhalb von Reserve, Arbeitskräften und Monatsbudget. Gewinn ist nicht nötig; Amortisation und Anfänge je Markt werden nicht geprüft. Die Markierungen werden nur bei Prüfungen gelesen, solange „Markierte“ gewählt ist, und gebaut wird ab der nächsten Prüfung. Sonst wird nichts gebaut: keine unmarkierten Erweiterungen oder Neubauten, keine Kontrolle, Märkte, Straßen, Verstädterung, Aufwertungen, Kanäle und Kais, öffentlichen Gebäude und kein Zerstören. Die Konten aus Abschnitt 7 außer dem Hofkonto sparen nichts und geben ihr Guthaben frei. Markierte RG baut dann der Mod, auch wenn „RG-Ausbau“ aus ist, und ein ländlicher vorrangiger Ort wartet nicht, bis er Stadt ist. Produktionsmethoden, Handel, Zölle, Aufträge, Schließen und Wiederöffnen, die Schritte der Staatskasse und automatische Stadtrechte arbeiten wie eingestellt weiter. Das Spiel warnt eventuell, dass seine eigene automatische Erweiterung aus ist: Lassen Sie sie aus. Zurück auf „Alles“ erhält jeder Schritt wieder seine eigene Einstellung, und die Markierungen zählen nicht mehr.

### Wert

*(erwarteter Zugewinn pro Monat)*

der Gewinn des Gebäudes. Fiel der Gewinn in den letzten drei Monaten, sinkt der Wert um den Rückgang.

<strong>1 Stufe wird nur begonnen, wenn alles gilt</strong>:

- Das Spiel erlaubt den Bau (Maximalstufe, Staatskasse und weitere Spielprüfungen). Die Maximalstufe dieses Typs am Ort hat, einschließlich laufender Bauten, noch Platz.
- „Gebäudestufenlimit beachten“ (standardmäßig aus): Keine neuen Stufen über den unterstützten Gebäudestufen des Ortes, einschließlich laufender Bauten. Bestehende überzählige Gebäude werden nicht zerstört; ersetzende Aufwertungen und Investitionen, die keine Gebäude sind, wirken wie bisher.
- Amortisation: Wert summiert über „Längste Amortisation (Monate)“ erreicht den Preis. Der Wert ist der ganze Gewinn und wird nicht durch „Wert des Gewinns außerhalb der Staatskasse“ gemindert. Der eingestellte Zeitraum ist der Grundwert; die automatische Verlängerung steht in Abschnitt 7.
- Vorprodukte: Für mindestens eine Produktionsmethode des Gebäudes sind alle Vorprodukte auf dem Markt ausreichend vorhanden, und keines Ihrer arbeitenden Gebäude dieses Typs auf demselben Markt bleibt mangels Vorprodukten ohne Gewinn. Bei Gebäuden, die unter „Markierte“ begonnen werden, wird das nicht geprüft.
- Baumaterialien: Ein Gebäude wartet nur, wenn ein Material auf dem Markt knapp ist und sein Bestand nicht ausgelesen werden konnte. Mit ausgelesenem Bestand wird gebaut (der Bau greift auf den Bestand zurück).
- Arbeitskräfte: Arbeitslose des Ortes plus binnen „Monate für Beförderung“ Aufsteigende füllen die neue Stufe.
- Budget: Der Preis passt über die Reserve und in den Rest des Monatsbudgets (Abschnitt 7).
- Zahl: höchstens die eingestellte Zahl an Anfängen je Markt, 1 je Ort und insgesamt 50 im Monat.
- Ort: Der Ort gehört noch Ihnen und liegt nicht an der Front eines Krieges (Abschnitt 7).

### Reihenfolge

Bestandene Kandidaten beginnen nach Wert je 1 Geld des Preises, multipliziert mit:

- Anteil für die Staatskasse: Rang × (Anteil, der die Staatskasse erreicht + übriger Anteil × „Wert des Gewinns außerhalb der Staatskasse“). Der Anteil für die Staatskasse ist Gewinn × Kontrolle × Satz des Ortes.
- Kontrolle: Rang × Kontrolle, gewichtet mit „Wert der Kontrolle“.
- Knappheit: Rang × (1 + „Wert der Behebung von Knappheit“ × Knappheitsanteil der vom Gebäude erzeugten Ware).
- Beschäftigung: Rang × (1 + „Wert der Beschäftigung“ × Anteil dort einsetzbarer Arbeitsloser; der höchste Kandidat des Monats zählt voll).
- „Material- und Lagerausgleich“ (standardmäßig aus): bevorzugt profitable Vorhaben, die unter Druck stehendes Baumaterial liefern, und senkt den Rang von Waren mit Überbestand oder von Gebäuden, die teure knappe Vorprodukte brauchen. Amortisation, Arbeitskräfte und Budget werden nicht anders geprüft.
- Vorrangiger Ort (Abschnitt 10): Rang × 1,5.
- Im Krieg oder solange „Kriegsvorbereitung“ an ist: Rang × 1,5 für Gebäude, die Waren herstellen, die Ihre Einheiten verbrauchen und die dem Markt fehlen.
- Bereits eingereihte Vorhaben auf demselben Markt senken den Rang ähnlicher Vorhaben (nie unter 40%), und Gebäude, die knappe Arbeitskräfte beanspruchen würden, erhalten einen niedrigeren Rang. Die Prüfungen ändern sich nicht.
- Typen auf „Zuerst“ kommen vor anderen. Typen auf „Ausgenommen“ und einzeln ausgenommene Gebäude sind keine Kandidaten.

## 4. Neubau

### Bewährte Typen

*(„Neubau“, standardmäßig an)*

Ein profitables, voll besetztes Gebäude mit drei Monaten Aufzeichnungen auf einem Markt gilt als Nachweis, dass sich sein Typ dort lohnt, auch wenn es nicht ausgebaut werden kann (auf seiner höchsten Stufe oder Ausbau für seinen Typ oder für dieses Gebäude abgeschaltet). Derselbe Typ wird Kandidat an bis zu drei weiteren Ihrer Orte dieses Marktes mit Arbeitskräften. Wert ist sein tatsächlicher Gewinn je 1 Stufe, höchstens so viel, wie das Spiel am neuen Ort erwartet; Prüfungen und Reihenfolge wie beim Ausbau. Ist „Wert der Kontrolle“ nicht 0%, werden Orte mit höherer Kontrolle zuerst gesucht.

### Erstes Gebäude

*(„Erstes Gebäude am Markt“, standardmäßig an)*

Ein auf einem Markt bewährter Typ wird Kandidat für 1 erstes Gebäude auf einem anderen Markt, auf dem Sie noch kein Gebäude dieses Typs haben (Gebäude anderer Länder dürfen dort stehen). Nur wenn mit der Produktionsmethode des bewährten Gebäudes der Ausstoß auf diesem Markt knapp ist und die Vorprodukte ausreichen. 1 Ort je Typ, höchstens 3 im Monat. Wert ist die Hälfte des bewährten Gewinns je 1 Stufe (höchstens so viel, wie das Spiel am neuen Ort erwartet); Prüfungen wie beim Ausbau. Auf diesem Markt wird kein weiteres erstes Gebäude desselben Typs gebaut, bis dieses seit 3 Monaten fertig ist; andere Typen warten nicht.

## 8. Zusatzschritte für den Bau (standardmäßig an, außer RG-Verstärkungsgebäuden, Brücken und der Erlaubnis öffentlicher Gebäude)

- <strong>RG-Ausbau</strong> (an; „Was ausgebaut wird“ steht auf „Nur Vorprodukte“ oder „Wachstum und Nahrung“): Nur Vorprodukte erweitert Ihre RG, die ein Vorprodukt erzeugen, das Ihren Gebäuden auf dem Markt fehlt, wo sie voll besetzt sind und Bauern arbeitslos sind. Wachstum und Nahrung berücksichtigt auch profitable RG und Nahrungsknappheit. Mögliche Erweiterungen konkurrieren mit Gebäuden um dasselbe Monatsbudget, Arbeitskräfte und Bauplätze. Der Anteil für die Staatskasse sind die vom Spiel angezeigten Einnahmen je Stufe; der übrige Gewinn zählt in der Reihenfolge mit „Wert des Gewinns außerhalb der Staatskasse“; ob sich der Ausbau amortisiert, wird am ganzen Gewinn geprüft. Ausgeschaltet beginnt der Mod keine RG und lässt die beiden RG-Automatisierungen des Spiels, wie Sie sie eingestellt haben; das Spiel baut RG dann aus, wenn sie an sind. Steht „Was gebaut wird“ auf „Markierte“, siehe Abschnitt 3.
- <strong>RG-Verstärkungsgebäude</strong> (aus): gezielte Investitionen wie Sägemühlen, bewertet nach dem tatsächlichen Ausstoß der RG, voller Besetzung, Unterhalt, Versorgung und Bauverzögerung. Gleiches Budget und gleiche Rangfolge wie andere Gebäude; unabhängig von „RG-Ausbau“.
- <strong>Straßen · Standard</strong>: eine Straße zur Zeit; solange eine vom Mod begonnene im Bau ist, wird die nächste gewählt und für sie gespart. Kandidaten sind Orte mit Marktzugriff unter 75%, mindestens 0,5 Gewinn aus Ihren Gebäuden und einem eigenen Nachbarort mit höherem Marktzugriff (nie über eine Meerenge). Gereiht nach dem Gewinn an Nähe des schwächeren Ortes, wenn die Straße ihn mit diesem Nachbarn verbindet (mit aktuellem Gelände, Straßentyp und Ausbreitungsgeschwindigkeit, Zuwachs mindestens 1), × Steuergrundlage des schwächeren Ortes ÷ Entfernung. Gebaut und angespart wird nur für eine Straße, deren erwarteter Preis binnen „Investitionen in Kontrolle: Amortisation (Jahre)“ zurückkommt, gerechnet wie bei den Bütteln (Abschnitt 5). Eine Straße wartet, solange auf ihrem Markt Nutzholz, Mauerwerk oder Sand knapp ist; fehlt Stahl oder ist er knapp, wird statt einer Eisenbahn die nächstniedrigere Straßenart gebaut. Bezahlt wird aus dem Straßenkonto (Abschnitt 7); die Schätzung wird mit den tatsächlich gezahlten Beträgen korrigiert. Ohne Konto nur ab 100 Geld über der Reserve. <strong>Beste Routen</strong> Baut alle Straßen auf den Routen mit der besten Nähe zur Hauptstadt, zu Statthaltern und anderen Quellen und mit dem besten Marktzugriff von den Marktzentren aus, auch wenn sie ihre Kosten nicht wert sind. <strong>Ganzes Netz</strong> Baut zuerst „Beste Routen“, danach eine Straße zwischen allen übrigen benachbarten eigenen Orten. Die letzten beiden Modi ignorieren die Amortisation. Monatlich sind 1–50 Abschnitte einstellbar, anfangs 5. Das Ersetzen alter Straßen lässt sich abschalten.
- <strong>Aufwertung</strong>: monatlich eine Aufwertung zum nächsten Typ, höchste Stufe zuerst, wenn der Preis über die Reserve, in den Anteil für das Baubudget und in den Rest des Monatsbudgets passt und Materialien des nächsten Typs nicht knapp sind. Nicht nach Gewinn bewertet. Typen auf „Ausgenommen“ werden nicht aufgewertet. Verteidigungsgebäude (Einpfählung zu Burg und weiter) werden nur aufgewertet, solange „Kriegsvorbereitung“ an ist: Sie bringen nichts ein und kosten Unterhalt.
- <strong>Öffentliche Gebäude</strong> Erlaubte und bevorzugte Typen teilen eine Monatsgrenze von 0–10 Baustarts (Standard 1), auch Ratsgebäude vom Kontrollkonto. Vorrang geht vor Gewinnbauten, die anderen nutzen den Rest. Bildung, Nahrung, Gesundheit und Glaube bauen aus ihren Konten auch ohne Einzelerlaubnis und bei 0. Ausgeschlossene Typen bleiben gesperrt. Gesamtgrenze, Arbeitskräfte und Geld sind gemeinsam. Unterhalt laufender Bauten wird eingeplant. <strong>Für Mannstärke bauen</strong> (anfangs aus) Automatisch zählen Steuergrundlage und geschätzter Bedarf an Mannstärke auch ohne Regulärtruppen. 1× nutzt den Richtwert des Spiels, 0× versorgt die bestehende Armee. Eine feste Truppenzahl ersetzt den Richtwert. Nach zwei Monaten Mangel werden Personal, Güter, Kosten, Ausschlüsse und Limits geprüft. Du behältst die Kontrolle über die Rekrutierung.
- <strong>Klöster</strong>: baut Orthodoxe Klöster und Miaphysiten-Klöster (bezahlt mit Glaubenseinfluss statt Geld), eines zur Zeit, nur wenn Preis plus „Zu behaltender Glaubenseinfluss“ vorhanden sind. Zählt zu „Pro Monat“ von „Öffentliche Gebäude“.
- <strong>Aufstieg zu Stadt und Großstadt</strong>: hebt einen Ort um eine Stufe an (Landsiedlung → Stadt → Großstadt; der Hauptsitz als Großstadt im Marktzentrum → Megalopolis). Höchstens ein Beginn im Monat; in Arbeit sein kann einer, je 100 eigene Orte einer mehr (höchstens vier), und einer je Provinz. Eine Stadt wird ab 30.000 Einwohnern zur Großstadt, eine Großstadt ab 400.000 zur Megalopolis, aber erst, wenn keine Stadt mehr Großstadt werden kann oder ein Jahr lang keine beginnen konnte. Reihenfolge der Städte: die Zahl der Gebäudestufen, für die der Ort Platz hat (Einwohner, Entwicklung, Marktzugriff), abzüglich des Geldes, das im Monat verloren geht (die RG-Stufen, für die eine Stadt keinen Platz hat, und rein ländliche Gebäude; 1 Geld zählt als 1 Stufe), zuzüglich Fluss und Naturhafen; Orte, deren Provinz danach Nahrung fehlen würde, kommen nach den anderen. Reihenfolge der Großstädte: der Marktzugriff, Orte unter 65% nach den anderen. Eine Provinz erhält höchstens eine Stadt oder Großstadt je fünf Orte (aufgerundet; doppelt so viele, wenn deren Orte im Schnitt mindestens 40.000 Einwohner haben, keine bei einem Schnitt unter 10.000). Die Nahrung des Marktes muss den Verlust im Durchschnitt der letzten 12 Monate decken, und der Vorrat muss 24 Monate reichen. Orte, deren Markt Glas, Mauerwerk und Nutzholz hat, kommen zuerst; dann jene mit mindestens der Hälfte davon, dann die übrigen. Ein Markt, dem sie fehlen, bekommt nur einen zur selben Zeit. Ein Aufstieg, der seit 6 Monaten stillsteht oder doppelt so lange dauert wie vorgesehen, zählt nicht mehr als in Arbeit. Außer dem vorrangigen Ort bleiben ländlich: Landsiedlungen mit Gold, Silber, Pferden oder Eisen; solche mit einem Büttel; solche, an denen eine Stadt Platz für weniger als eine Gebäudestufe hätte; solche, die mindestens so viel verlieren, wie sie einbringen; und solche, deren Rohstoff dem Markt fehlt oder mit einer Stadt fehlen würde (nur Güter, die Bauten, Gebäude, Straßen oder Einheiten brauchen; ein Bestand für 12 Monate genügt). Die Seite „Verstädterung“ sagt zu jedem Ort, worauf er wartet oder warum er bleibt. Der Ort, der bald an der Reihe ist, erhält bis dahin keine neuen Gebäude (höchstens 24 Monate lang). Der vorrangige Ort kommt vor allen anderen und darf die Grenze um einen überschreiten. Bezahlt wird aus den Konten für Städte und für Großstädte (Abschnitt 7); ist nur noch ein Platz frei, bekommt ihn das Konto, das zuletzt nicht begonnen hat. Begonnen wird mit 700 für eine Stadt, 2.500 für eine Großstadt und 8.800 für eine Megalopolis oder mit dem 1,1-Fachen der letzten Kosten dieser Stufe; mit weniger, wo das Spiel die Stufe schon zu einem niedrigeren Preis erlaubt. Außerdem muss die Staatskasse ohne Reserve und andere Konten 1.200, 4.400 oder 16.000 enthalten (oder das 1,1-Fache der letzten Kosten; was fehlt, spart das Konto an), damit Kosten über dem Konto nicht die Reserve angreifen.
- <strong>Kanäle und Kais</strong>: eins im Monat: Schleusenkanal in einer Großstadt mit Entwicklung 20 oder mehr an Fluss, See oder Küste, Kai in einer Küstenstadt; zuerst nahe dem Hauptsitz und mit bestem Marktzugriff (Kais auch nach Hafenqualität). Benötigt 30% örtliche Kontrolle und einen Preis im Rahmen des Anteils für das Baubudget. Brücken sind standardmäßig aus; mit „Brücken“ (Seite „Gebäude“, „Kanäle und Kais“) werden auch sie gebaut, an Orten mit Straße an einem Fluss. Diese Grundreihenfolge ändert sich, wenn bessere Wege bei der erwarteten Besetzung die Steuerbasis so weit erhöhen, dass Bau und Unterhalt gedeckt sind. Fehlen am ersten Ort alle Arbeitskräfte, hat ein anderer Ort mit Personal Vorrang. Eure Schwerpunktorte behalten Vorrang.
