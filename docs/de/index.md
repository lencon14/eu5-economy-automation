---
layout: home
title: "Wirtschafts-Automatisierung"
titleTemplate: "Gebäude, Produktionsmethoden, Märkte, Kontrolle"
hero:
  name: "Wirtschafts-Automatisierung"
  text: "Gebäude, Produktionsmethoden, Märkte, Kontrolle"
  tagline: "Die Wirtschaft von EU5 ist zu groß für Handarbeit und zu wichtig, um sie blind abzugeben. Mit „Wirtschafts-Automatisierung“ wählen Sie, was Sie abgeben — Bau, Produktionsmethoden, Handel, Finanzen, Kabinett und Marinepräsenz — mit eigenen Ausgabegrenzen und Ausnahmen. Der Rest bleibt bei Ihnen; abgeschaltet stellt der Mod die von ihm deaktivierten Spielautomatisierungen wieder her."
  image:
    src: /thumbnail.png
    alt: "Wirtschafts-Automatisierung"
  actions:
    - theme: brand
      text: "Erste Schritte"
      link: "/de/guide/getting-started"
    - theme: alt
      text: "Spezifikation"
      link: "/de/guide/overview-and-pm"
    - theme: alt
      text: "Steam Workshop"
      link: "https://steamcommunity.com/sharedfiles/filedetails/?id=3850941163"
features:
  - title: "Produktionsmethoden"
    details: "Wöchentlicher Wechsel auf profitablere Produktionsmethoden je Slot unter Berücksichtigung von Engpässen."
    link: "/de/guide/overview-and-pm"
  - title: "Gebäude erweitern"
    details: "Ausbau, Neubau, RG, Straßen, Upgrades, Verstädterung, Kanäle und Kais im Rahmen des Budgets."
    link: "/de/guide/construction"
  - title: "Neue Märkte und Verlegung (standardmäßig aus)"
    details: "Kontrollinvestitionen, neue Märkte & Verlagerung, Schwerpunktorte und Stadtrechte."
    link: "/de/guide/territory"
  - title: "Handel, Betrieb und Finanzen (standardmäßig an)"
    details: "Monatsbudget, Zweckkonten, Schulden- & Kriegsregeln, Zölle, Handel, Schließung & Subventionen."
    link: "/de/guide/economy-and-trade"
  - title: "Kabinett (standardmäßig aus)"
    details: "Bis zu 20 geordnete Kabinettsaktionen für übertragene Plätze und Besetzung freier Stellen."
    link: "/de/guide/cabinet"
  - title: "Marinepräsenz (standardmäßig aus)"
    details: "Planung der Marinepräsenz, Flottenpatrouillen oder direkte Präsenz, Admiräle, Upgrades und Schiffbau."
    link: "/de/guide/navy"
---

<LangStrip />

<div class="ea-home-section">
  <h2 class="ea-section-title">Systemarchitektur</h2>
  <p class="ea-section-sub">Ein Einstellungsfenster steuert vier Automatisierungssäulen direkt über die laufende EU5-1.4-Engine.</p>
  <FlowChart kind="architecture" />
</div>

<div class="ea-home-section">
  <ShotShowcase
    spec-lang="german"
    heading="Einstellungsfenster erkunden"
    subtitle="Klicken Sie auf einen Reiter, um die Oberfläche im Spiel anzusehen – Klick aufs Bild vergrößert."
    :tabs='[{"id": "overview", "label": "Übersicht", "caption": "Übersicht", "file": "overview_german.jpg"}, {"id": "buildings", "label": "Gebäude", "caption": "Gebäude", "file": "buildings_german.jpg"}, {"id": "rgo", "label": "RG", "caption": "RG", "file": "rgo_german.jpg"}, {"id": "urban", "label": "Verstädterung", "caption": "Verstädterung", "file": "urban_german.jpg"}, {"id": "balance", "label": "Finanzen", "caption": "Finanzen", "file": "balance_german.jpg"}, {"id": "trade", "label": "Handel", "caption": "Handel", "file": "trade_german.jpg"}, {"id": "cabinet", "label": "Kabinett", "caption": "Kabinett", "file": "cabinet_german.jpg"}, {"id": "navy", "label": "Marinepräsenz", "caption": "Marinepräsenz", "file": "navy_german.jpg"}, {"id": "places", "label": "Orte", "caption": "Orte", "file": "places_german.jpg"}]'
  />
</div>

<SystemMatrix prefix="/de" />
