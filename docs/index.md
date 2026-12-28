---
layout: home
title: "Economy Automation"
titleTemplate: "Buildings, Production Methods, Markets, Control"
hero:
  name: "Economy Automation"
  text: "Buildings, Production Methods, Markets, Control"
  tagline: "EU5's economy is too big to run by hand, and too important to hand over blindly. Economy Automation lets you choose what to delegate — construction, production methods, trade, finances, the Cabinet, and Maritime Presence — with your own spending limits and exclusions. Everything else stays yours, and switching the mod off restores the game's automation it turned off."
  image:
    src: /thumbnail.png
    alt: "Economy Automation"
  actions:
    - theme: brand
      text: "Getting Started"
      link: "/guide/getting-started"
    - theme: alt
      text: "Full Specification"
      link: "/guide/overview-and-pm"
    - theme: alt
      text: "Steam Workshop"
      link: "https://steamcommunity.com/sharedfiles/filedetails/?id=3850941163"
features:
  - title: "Production methods"
    details: "Profitable method switching every week, slot by slot, respecting shortages."
    link: "/guide/overview-and-pm"
  - title: "Expanding buildings"
    details: "Expansions, proven new buildings, RGOs, roads, upgrades, urbanization, canals and wharfs."
    link: "/guide/construction"
  - title: "New markets and relocation (off by default)"
    details: "Bailiffs, new markets & relocation, priority locations and Urban Rights."
    link: "/guide/territory"
  - title: "Trade, operations and balance (on by default)"
    details: "Budgeting, purpose accounts, debt & war limits, tariffs, trade orders, closing and subsidies."
    link: "/guide/economy-and-trade"
  - title: "Cabinet (off by default)"
    details: "Assign up to 20 ordered actions to delegated seats and fill vacant minister positions."
    link: "/guide/cabinet"
  - title: "Maritime Presence (off by default)"
    details: "Maritime presence planning, fleet patrols or direct presence, admirals, ship upgrades and shipbuilding."
    link: "/guide/navy"
---

<LangStrip />

<div class="ea-home-section">
  <h2 class="ea-section-title">System Architecture</h2>
  <p class="ea-section-sub">One settings window coordinates four automation pillars over the live EU5 1.4 engine.</p>
  <FlowChart kind="architecture" />
</div>

<div class="ea-home-section">
  <ShotShowcase
    spec-lang="english"
    heading="Settings Window Explorer"
    subtitle="Click any tab to inspect the in-game interface — click the image to zoom fullscreen."
    :tabs='[{"id": "overview", "label": "Overview", "caption": "Overview", "file": "overview_english.jpg"}, {"id": "buildings", "label": "Buildings", "caption": "Buildings", "file": "buildings_english.jpg"}, {"id": "rgo", "label": "R.G.O.", "caption": "R.G.O.", "file": "rgo_english.jpg"}, {"id": "urban", "label": "Urbanization", "caption": "Urbanization", "file": "urban_english.jpg"}, {"id": "balance", "label": "Balance", "caption": "Balance", "file": "balance_english.jpg"}, {"id": "trade", "label": "Trade", "caption": "Trade", "file": "trade_english.jpg"}, {"id": "cabinet", "label": "Cabinet", "caption": "Cabinet", "file": "cabinet_english.jpg"}, {"id": "navy", "label": "Maritime Presence", "caption": "Maritime Presence", "file": "navy_english.jpg"}, {"id": "places", "label": "Places", "caption": "Places", "file": "places_english.jpg"}]'
  />
</div>

<SystemMatrix prefix="" />
