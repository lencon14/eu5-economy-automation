---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-navy"
chapterGroup: "Optionale Systeme"
chapterCode: "08"
chapterLead: "Planung maritimer Präsenz, übertragene Patrouillen, Admiräle, Upgrades und Schiffbau."
glanceKey: "navy"
---

# Maritime Präsenz

::: warning Hinweis zur Fensterautomatik
Patrouillen und Schiffbau öffnen und schließen für einige Sekunden automatisch das Fenster „Ziele“ oder die Rekrutierung. Lassen Sie beides **AUS**, falls Sie das stört.
:::

<FlowChartOps kind="navy" />

### Auf einen Blick: Marinepräsenz-Standards & Grenzen

| Einstellung / Regel | Standard | Hinweise |
| --- | --- | --- |
| **Zielpräsenz / Horizont** | `90` / `60 Mo.` | Fester Horizont; Rang: Steuergr. → Handel |
| **Schadensgrenze (Teilung)** | Schiff `< 50%` / Ø `< 90%` | `0%` deaktiviert Teilung; ruhig = voll heilen, rau = Monatsmitte |
| **Admiral-Punktabstand** | `0` (nie ersetzen) | Bereich `10–50` (empf. `20`); Herrscher & Erbe std. aus |
| **Schiffsgewichtung** | Leicht `100` / Galeere `0` / Groß `0` | Galeeren-Ausweichoption; nie Frachter |
| **Seeleute-Grenzen** | `50%` Nachschub / `50%` Reserve | Gilt nur für übergebene Flotten |
| **Min. Marineunterhalt (Patr.)** | `100%` | Im Frieden bei aktiven Patrouillen & Mod-Unterhalt |
| **Krieg / Kriegsvorbereitung** | Alles pausiert | Zieht Mod-Patrouillen ab; pausiert Bau, Aufw., Admiräle |

<ZoomShot src="/screenshots/navy_german.jpg" alt="Seite Maritime Präsenz" caption="Seite Maritime Präsenz" />

::: tip Technische Referenz
Genaue Bedingungen, Formeln, Schwellenwerte und Sonderfälle: [Marinepräsenz-Ziele, Abnutzung & Grenzen](/de/reference/conditions-and-formulas#optional-systems) · [Diagnose & Fehlerbehebung](/de/reference/troubleshooting) · [Kompatibilität & API (v5)](/de/reference/api-and-compatibility)
:::

## 16. Marinepräsenz (standardmäßig aus)

Die Seite „Marinepräsenz“; „Monatliche Prüfung“ schaltet sie ein. Ein Vorschlag allein erteilt keine Befehle und kostet nichts.

- <strong>Wo</strong>: Jeden Monat werden die von Ihren Häfen erreichbaren Seeprovinzen danach geordnet, wie viel Steuergrundlage bessere Kontrolle brächte, dann nach dem Handel Ihrer eigenen Märkte (Märkte anderer Länder nur auf Wunsch). Jede Zeile zeigt den niedrigsten Wert, die nötigen Schiffe zum Erhöhen und zum Halten des Ziels (90) und einen Vorschlag. Auf offener See nutzen sich Schiffe ab, und die gerade im Hafen reparierten müssen ersetzt werden; dort braucht es also mehr Schiffe. Neue Schiffe werden nur für Meere gebaut, deren erwartete Einnahmen Bau und Unterhalt übersteigen, und für Meere mit „Zuerst“; „Nur Bestand“ steht für Meere, die nur vorhandene Schiffe nutzen. „Zuerst“ und „Ausgenommen“ bestimmen Sie. Für eine Provinz, in der Schiffe schneller Schaden nehmen, als die Häfen sie reparieren („Zu rau“), werden keine gebaut, außer Sie stellen sie auf „Zuerst“; bleiben ruhige Zonen, werden nur diese gehalten („Nur ruhige Zonen“). Gibt es einen besseren Hafen, wird sie neu geplant. Ändert ein anderer Mod die Regeln der Marinepräsenz oder die Abnutzung der Schiffe, rechnet der Mod mit den geänderten Werten.
- <strong>Welche Flotten</strong>: nur die, die Sie auf „Übergeben“ stellen. Von Ihnen gebildete Flotten bleiben Ihre, bis Sie sie übergeben; Flotten mit Frachtern lassen sich nicht neu übergeben. Ob Sie eine übergebene Flotte bewegen, von der Patrouille nehmen, ihr eine andere Mission geben, sie teilen oder zusammenlegen: Der Mod setzt sie spätestens im nächsten Monat wieder nach seinen Regeln ein. Auch abgeteilte Flotten und die Flotte, in der sie aufgeht, führt der Mod. Wollen Sie eine Flotte selbst nutzen, schalten Sie „Übergeben“ aus. „Leichte abteilen“ löst im Heimathafen die Leichtschiffe einer übergebenen Flotte in eine neue, vom Mod geführte Flotte heraus. Die Übergabe gilt nur in diesem Spielstand und endet, wenn Sie „Monatliche Prüfung“ ausschalten (schalten Sie den Mod aus, bleibt sie bestehen). Die Stilllegung von Flotten ändert der Mod nie.
- <strong>Patrouillen</strong>: Ist „Patrouillen“ (aus) eingeschaltet, patrouillieren untätige übergebene Flotten im Frieden in den vorgeschlagenen Meeren. Fehlt dort eine Patrouille, legt der Mod eine an. Hat ein Meer sein Ziel erreicht, ziehen überzählige Schiffe ins nächste; eine einzelne Flotte wird halbiert. Eine Flotte in einem Meer, das nur über Handel oder nicht genug für ihre Schiffe einbringt, zieht schon vor dem Ziel weiter, wenn ein höheres Meer im Plan Schiffe braucht. Eine beschädigte Flotte, die ohne Patrouille auf See bleibt, läuft zur Reparatur einen Hafen an. Eine im Hafen reparierte Flotte läuft in ruhige Meere aus, sobald sie ganz heil ist, in raue Mitte des Monats, sobald ihre Verfassung reicht, um zu Beginn des nächsten auf See zu sein (die Marinepräsenz richtet sich nach den Flotten, die dann auf See sind). Beim Ausschalten werden nur die vom Mod entsandten Flotten abgezogen.
- <strong>Beschädigte Schiffe</strong>: Hat eine übergebene Flotte ein Schiff unter „Schiffe ausgliedern bei Verfassung unter“ (50%) oder liegt ihr Durchschnitt unter 90%, werden nur die beschädigten Schiffe in eine eigene Flotte ausgegliedert. Diese wird im Hafen repariert und kehrt dann zur Patrouille desselben Meeres zurück; die heilen Schiffe bleiben auf See. Bei 0% wird nie geteilt.
- <strong>Fenster, die sich von selbst öffnen</strong>: Um Patrouillen anzulegen und Schiffsaufträge vorzubereiten, öffnet der Mod für einige Sekunden „Ziele“ oder das Rekrutierungsfenster, wechselt kurz den Kartenmodus und schließt das Fenster wieder. Maus und Tastatur bewegt er nicht. Das geschieht nur bei Bedarf: sobald das Spiel nach dem Laden fortgesetzt wird, nach dem Einschalten und Schließen aller Fenster und bei der regelmäßigen Aktualisierung (jährlich; auch monatlich möglich). Während das Spiel läuft, kann sich ein offenes Fenster schließen, und ausgewählte Einheiten werden abgewählt. Im pausierten Spiel wartet der Mod. Öffnen Sie das Rekrutierungsfenster selbst, ruhen die Schiffsaufträge des Mods, bis er das Fenster das nächste Mal selbst öffnet. Wenn Sie das stört, schalten Sie Patrouillen und Schiffbau nicht ein. Ändert ein anderer Mod das Fenster „Ziele“, wirkt nur einer von beiden; legen Sie die Patrouillen dann selbst an, übergebene Flotten schließen sich ihnen weiterhin an. Wurde das Fenster vor dem Ende geschlossen oder braucht eine Flotte ein neues Ziel, kann es sich unabhängig vom Intervall im nächsten Monat erneut öffnen.
- <strong>Admiräle</strong>: „Admiräle“ (aus) besetzt im Frieden freie Kommandos: zuerst nach Diplomatiefähigkeit, dann nach Fähigkeiten und Eigenschaften für Tempo, Unterhalt und Reparatur auf See. Herrscher und Erbe bleiben außen vor, sofern Sie sie nicht auf „Zulassen“ oder „Bevorzugen“ stellen. Flotten in Reparatur erhalten erst danach einen Admiral. Mit einem Wert bei „Admiräle ersetzen ab Punktabstand“ (Nie) wird einmal im Jahr ein Admiral ersetzt, wenn der beste Kandidat um mindestens so viel besser ist (egal, wer ihn gewählt hat); 20 ist ein guter Anfang.
- <strong>Aufwertung und Häfen</strong>: „Schiffsaufwertung“ (aus) wertet im Frieden ein Schiff nach dem anderen im Heimathafen auf. Hat keine untätige Flotte ein Schiff zum Aufwerten, werden patrouillierende Flotten einzeln in den Hafen gerufen und kehren danach auf Patrouille zurück. „Häfen und Seeleute bevorzugen“ (aus) beginnt höchstens ein Hafengebäude im Monat; fehlen den Patrouillen Seeleute, kommen Gebäude mit Seeleuten zuerst.
- <strong>Neue Schiffe</strong>: Ist „Schiffbau“ (aus) eingeschaltet, werden im Frieden die Schiffe bestellt, die den Patrouillen fehlen, auf freien Bauplätzen und im Rahmen der Reserve und der Grenzen für Seeleute. Sie gehen an die übergebene Flotte auf Patrouille, der am meisten fehlt. Solange dies an ist, ist „Bau (Marine)“ des Spiels abgeschaltet und wird beim Ausschalten wiederhergestellt; die Seite zeigt den Stand. Kriegsschiffe und Frachter rekrutieren Sie selbst. „Schiffsvorschläge für Patrouillen“ gewichtet die Klassen: Leichtschiff 100, Galeere 0, Großschiff 0; „Galeeren zulassen, wenn keine Leichtschiffe gebaut werden können“ (aus). Frachter werden nie bestellt.
- <strong>Grenzen</strong>: „Monatliches Seeleutelimit“ (50% des monatlichen Nachschubs, nur übergebene Flotten zählen), „Anteil der Seeleute in Reserve“ (50% nach Bau oder Aufwertung), „Mindestunterhalt der Marine auf Patrouille“ (100%; nur im Frieden, solange eine übergebene Flotte patrouilliert und der Mod den Militärunterhalt festlegt).
- <strong>Krieg</strong>: Im Krieg oder solange „Kriegsvorbereitung“ an ist, verlassen die vom Mod zugeteilten Flotten diese Patrouillen, und es werden weder Schiffe bestellt oder aufgewertet noch Admiräle ernannt.
