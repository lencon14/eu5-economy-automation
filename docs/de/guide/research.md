---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-research"
chapterGroup: "Optionale Systeme"
chapterCode: "09"
chapterLead: "Öffnet die Fortschrittsliste, um einen Vorschlag zu sehen oder die Planung der MOD zu überlassen."
---

# Forschung

[Einstellungsfenster & Listen](./settings) → **Forschung**

Diese Funktion ist anfangs ausgeschaltet. Aktiviert den Hauptschalter und wählt einen Forschungsmodus. Die Forschung öffnet von sich aus kein Fenster.

| Forschungsmodus | Forschungsreihe |
| --- | --- |
| **Aus** | Keine Vorschläge. Die Reihenfolge bleibt bestehen. |
| **Nur Vorschläge** | <span class="ea-control-label">Fortschrittsliste öffnen</span><br>Öffnet „Fortschritte“ für Vorschläge. Ihr legt die Reihenfolge fest. |
| **Auf Wunsch einreihen** | <span class="ea-control-label">Liste öffnen und einreihen</span><br>Mit dieser Schaltfläche in den Einstellungen öffnest du die Liste und reihst mehrere aktuelle Vorschläge ein. |
| **Beim Öffnen einreihen** | <span class="ea-control-label">Liste öffnen und Reihe aktualisieren</span><br>Beim Öffnen von „Fortschritte“ bleiben laufende und geschützte Forschungen in Reihenfolge. Die übrigen MOD-Einträge werden neu gewählt. |

Beide Modi zum Einreihen pausieren die automatische Forschung des Spiels. Die MOD schaltet sie nach Ende der Delegation nur wieder ein, wenn sie selbst sie ausgeschaltet hat. Aktiviert Ihr während der Delegation die automatische Forschung, pausiert die MOD sie bei der nächsten Prüfung erneut.

## Zielgröße der Reihe {#batch}

Voreingestellt sind insgesamt 3 Fortschritte. Bei einer laufenden Forschung und einem manuell eingereihten Fortschritt ist noch ein Platz frei. Vier bestehende Einträge bleiben erhalten.

::: tip Empfehlung nach der Forschungsreihe
Auch bei voller Forschungsreihe zeigen die Vorschläge einen weiteren Fortschritt für danach. Reihenfolge und Anzahl bleiben gleich.
:::

Mit laufender und manueller Forschung. Ein kleineres Ziel entfernt keine geschützten Einträge.

## Forschungsreihe {#queue}

Alle übernommenen Einträge bleiben geschützt, auch laufende Forschung und Voraussetzungen für manuelle Einträge.

<span class="ea-control-label">Entfernen</span> → <span class="ea-control-label">Liste öffnen und entfernen</span>

Beim Entfernen einer Voraussetzung entfallen abhängige Einträge. Sie können beim nächsten Mal erneut gewählt werden.

## Vorrangige Ziele {#priority}

Wählt im Baum ein Zeitalter, schließt ihn und kehrt zu den Einstellungen zurück. Wählt einen Namen, um Voraussetzungen und geschätzte Dauer zu sehen. Bestätigt mit dieser Schaltfläche.

<span class="ea-control-label">Fortschrittsbaum öffnen</span> → <span class="ea-control-label">Forschung</span> → <span class="ea-control-label">Suchen</span> → <span class="ea-control-label">Priorität hinzufügen</span>

::: warning Fortschrittsbaum öffnen
Ein Klick im Spielbaum reiht den Fortschritt ein. Legt Ziele hier fest.
:::

Ziele und Voraussetzungen haben in dieser Reihenfolge Vorrang. Gesperrte Ziele bleiben auf der Liste, während das nächste geprüft wird.

<span class="ea-control-label">Lösen</span> · Entfernt nur die Priorität. Die Reihe bleibt erhalten.

## Zeitaltergrenze {#age-range}

Zeitalter abschließen · Bis zu 1 Zeitalter voraus · Bis zu 2 Zeitalter voraus · Bis zum aktuellen Zeitalter

Ab dem ältesten Zeitalter mit verfügbaren oder eingereihten Fortschritten. Fehlende Institutionen und andere Sperren werden bis zur Freigabe übersprungen.

**Nur gewählte Ziele und ihre Voraussetzungen dürfen die Altersgrenze überschreiten.** Nach der Übernahme einer Institution werden die Bedingungen beim nächsten Öffnen der Liste oder Einreihen neu geprüft.

## Forschungsschwerpunkte {#fields}

Wirtschaft · Armee · Maritim · Innenpolitik · Diplomatie · Bildung

Zu Beginn steht die Wirtschaft an erster Stelle. Passt die Faktoren der Bereiche an und wählt aus, welche Verhältnisse im Land einfließen. Wählt einen Rang und ein Gebiet. Gewichte von oben nach unten ×4, ×2 und ×1. Ohne Rang ×0,5. Ohne Auswahl sind alle gleich.

## Ältere Fortschritte {#earlier}

Nur nach Nutzen · Jede 3. Wahl früher · Ältere bevorzugen · Älteste zuerst

Standardmäßig sind alle Zeitalter bis zum aktuellen zulässig. Der Wert steigt je Zeitalter Rückstand um den Faktor 1,5. Bei jeder dritten regulären Wahl hat das älteste verfügbare Zeitalter mit mindestens zwei Zeitaltern Rückstand Vorrang.

Der Abstand zählt vom heutigen Zeitalter zurück. Nur abgeschlossene reguläre MOD-Forschungen zählen für das Intervall.

::: info Fortschrittsliste öffnen
Liste nicht bestätigt. Entfernt Suche und Filter und öffnet sie erneut.
:::
