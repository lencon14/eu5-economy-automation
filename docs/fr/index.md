---
layout: home
title: "Automatisation de l'économie"
titleTemplate: "Bâtiments, Techniques de production, Marchés, Contrôle"
hero:
  name: "Automatisation de l'économie"
  text: "Bâtiments, Techniques de production, Marchés, Contrôle"
  tagline: "L'économie d'EU5 est trop vaste pour la gérer à la main, trop importante pour la confier à l'aveugle. « Automatisation de l'économie » vous laisse choisir quoi déléguer — construction, techniques de production, commerce, finances, Conseil et Présence maritime — avec vos propres limites de dépense et exclusions. Le reste est à vous ; désactivé, le mod rétablit les automatisations du jeu qu'il avait coupées."
  image:
    src: /thumbnail.png
    alt: "Automatisation de l'économie"
  actions:
    - theme: brand
      text: "Premiers pas"
      link: "/fr/guide/getting-started"
    - theme: alt
      text: "Spécification"
      link: "/fr/guide/overview-and-pm"
    - theme: alt
      text: "Steam Workshop"
      link: "https://steamcommunity.com/sharedfiles/filedetails/?id=3850941163"
features:
  - title: "Techniques de production"
    details: "Changement hebdomadaire vers les techniques plus rentables, emplacement par emplacement."
    link: "/fr/guide/overview-and-pm"
  - title: "Agrandissement des bâtiments"
    details: "Agrandissements, nouveaux bâtiments, O.C.R., routes, améliorations, urbanisation, canaux et manufactures navales."
    link: "/fr/guide/construction"
  - title: "Nouveaux marchés et déplacement (désactivés par défaut)"
    details: "Investissements de contrôle, nouveaux marchés et déplacement, lieux prioritaires et droits urbains."
    link: "/fr/guide/territory"
  - title: "Commerce, exploitation et finances (activés par défaut)"
    details: "Budget mensuel, comptes dédiés, règles de dette et de guerre, droits de douane, commerce et subventions."
    link: "/fr/guide/economy-and-trade"
  - title: "Conseil (désactivé par défaut)"
    details: "Jusqu'à 20 actions ordonnées pour les sièges confiés et remplacement des postes vacants."
    link: "/fr/guide/cabinet"
  - title: "Présence maritime (désactivée par défaut)"
    details: "Planification de présence maritime, patrouilles navales ou présence directe, amiraux, améliorations et construction navale."
    link: "/fr/guide/navy"
---

<LangStrip />

<div class="ea-home-section">
  <h2 class="ea-section-title">Architecture du système</h2>
  <p class="ea-section-sub">Une seule fenêtre de réglages coordonne quatre piliers d&#x27;automatisation sur le moteur EU5 1.4.</p>
  <FlowChart kind="architecture" />
</div>

<div class="ea-home-section">
  <ShotShowcase
    spec-lang="french"
    heading="Explorateur de la fenêtre des réglages"
    subtitle="Cliquez sur un onglet pour voir l&#x27;interface en jeu — cliquez sur l&#x27;image pour zoomer en plein écran."
    :tabs='[{"id": "overview", "label": "Aperçu", "caption": "Aperçu", "file": "overview_french.jpg"}, {"id": "buildings", "label": "Bâtiments", "caption": "Bâtiments", "file": "buildings_french.jpg"}, {"id": "rgo", "label": "O.C.R.", "caption": "O.C.R.", "file": "rgo_french.jpg"}, {"id": "urban", "label": "Urbanisation", "caption": "Urbanisation", "file": "urban_french.jpg"}, {"id": "balance", "label": "Finances", "caption": "Finances", "file": "balance_french.jpg"}, {"id": "trade", "label": "Commerce", "caption": "Commerce", "file": "trade_french.jpg"}, {"id": "cabinet", "label": "Conseil", "caption": "Conseil", "file": "cabinet_french.jpg"}, {"id": "navy", "label": "Présence maritime", "caption": "Présence maritime", "file": "navy_french.jpg"}, {"id": "places", "label": "Lieux", "caption": "Lieux", "file": "places_french.jpg"}]'
  />
</div>

<SystemMatrix prefix="/fr" />
