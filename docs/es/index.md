---
layout: home
title: "Automatización de la economía"
titleTemplate: "Edificios, Métodos de producción, Mercados, Control"
hero:
  name: "Automatización de la economía"
  text: "Edificios, Métodos de producción, Mercados, Control"
  tagline: "La economía de EU5 es demasiado grande para llevarla a mano y demasiado importante para cederla a ciegas. Con «Automatización de la economía» eliges qué delegar — construcción, métodos de producción, comercio, finanzas, Gabinete y Presencia marítima — con tus propios límites de gasto y exclusiones. Lo demás sigue siendo tuyo, y al desactivar el mod vuelven las automatizaciones del juego que apagó."
  image:
    src: /thumbnail.png
    alt: "Automatización de la economía"
  actions:
    - theme: brand
      text: "Primeros pasos"
      link: "/es/guide/getting-started"
    - theme: alt
      text: "Especificación"
      link: "/es/guide/overview-and-pm"
    - theme: alt
      text: "Steam Workshop"
      link: "https://steamcommunity.com/sharedfiles/filedetails/?id=3850941163"
features:
  - title: "Métodos de producción"
    details: "Cambio semanal a métodos de producción más rentables por espacio, respetando la escasez."
    link: "/es/guide/overview-and-pm"
  - title: "Ampliar edificios"
    details: "Ampliaciones, nuevos edificios, ORR, carreteras, mejoras, urbanización, canales y embarcaderos."
    link: "/es/guide/construction"
  - title: "Nuevos mercados y traslado (desactivados por defecto)"
    details: "Inversión en control, nuevos mercados y traslado, ubicaciones prioritarias y derechos urbanos."
    link: "/es/guide/territory"
  - title: "Comercio, operación y finanzas (activados por defecto)"
    details: "Presupuesto mensual, cuentas dedicadas, deuda y guerra, aranceles, comercio y subsidios."
    link: "/es/guide/economy-and-trade"
  - title: "Gabinete (desactivado por defecto)"
    details: "Hasta 20 acciones ordenadas para asientos delegados y cobertura de puestos vacantes."
    link: "/es/guide/cabinet"
  - title: "Presencia marítima (desactivada por defecto)"
    details: "Planificación de presencia marítima, patrulla naval o presencia directa, almirantes, mejoras y construcción naval."
    link: "/es/guide/navy"
---

<LangStrip />

<div class="ea-home-section">
  <h2 class="ea-section-title">Arquitectura del sistema</h2>
  <p class="ea-section-sub">Una ventana de ajustes coordina cuatro pilares de automatización sobre el motor de EU5 1.4.</p>
  <FlowChart kind="architecture" />
</div>

<div class="ea-home-section">
  <ShotShowcase
    spec-lang="spanish"
    heading="Explorador de la ventana de ajustes"
    subtitle="Pulsa cualquier pestaña para ver la interfaz del juego — pulsa la imagen para ampliar a pantalla completa."
    :tabs='[{"id": "overview", "label": "Resumen", "caption": "Resumen", "file": "overview_spanish.jpg"}, {"id": "buildings", "label": "Edificios", "caption": "Edificios", "file": "buildings_spanish.jpg"}, {"id": "rgo", "label": "ORR", "caption": "ORR", "file": "rgo_spanish.jpg"}, {"id": "urban", "label": "Urbanización", "caption": "Urbanización", "file": "urban_spanish.jpg"}, {"id": "balance", "label": "Finanzas", "caption": "Finanzas", "file": "balance_spanish.jpg"}, {"id": "trade", "label": "Comercio", "caption": "Comercio", "file": "trade_spanish.jpg"}, {"id": "cabinet", "label": "Gabinete", "caption": "Gabinete", "file": "cabinet_spanish.jpg"}, {"id": "navy", "label": "Presencia marítima", "caption": "Presencia marítima", "file": "navy_spanish.jpg"}, {"id": "places", "label": "Ubicaciones", "caption": "Ubicaciones", "file": "places_spanish.jpg"}]'
  />
</div>

<SystemMatrix prefix="/es" />
