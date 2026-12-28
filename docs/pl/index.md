---
layout: home
title: "Automatyzacja gospodarki"
titleTemplate: "Budowle, Metody produkcji, Rynki, Kontrola"
hero:
  name: "Automatyzacja gospodarki"
  text: "Budowle, Metody produkcji, Rynki, Kontrola"
  tagline: "Gospodarka EU5 jest zbyt wielka, by prowadzić ją ręcznie, i zbyt ważna, by oddać ją w ciemno. Mod „Automatyzacja gospodarki” pozwala wybrać, co mu powierzysz — budowę, metody produkcji, handel, finanse, gabinet i obecność morską — z własnymi limitami wydatków i wykluczeniami. Wszystko inne zostaje w twoich rękach, a wyłączenie moda przywraca automatyzacje gry, które wyłączył."
  image:
    src: /thumbnail.png
    alt: "Automatyzacja gospodarki"
  actions:
    - theme: brand
      text: "Pierwsze kroki"
      link: "/pl/guide/getting-started"
    - theme: alt
      text: "Specyfikacja"
      link: "/pl/guide/overview-and-pm"
    - theme: alt
      text: "Steam Workshop"
      link: "https://steamcommunity.com/sharedfiles/filedetails/?id=3850941163"
features:
  - title: "Metody produkcji"
    details: "Cotygodniowe przełączanie na bardziej opłacalne metody produkcji w każdym slocie."
    link: "/pl/guide/overview-and-pm"
  - title: "Rozbudowa budowli"
    details: "Rozbudowa, nowe budowle, surowce, drogi, ulepszenia, urbanizacja, kanały i nabrzeża."
    link: "/pl/guide/construction"
  - title: "Nowe rynki i przenoszenie (domyślnie wyłączone)"
    details: "Inwestycje w kontrolę, nowe rynki i przenosiny, priorytetowe lokacje i prawa miejskie."
    link: "/pl/guide/territory"
  - title: "Handel, działanie budowli i finanse (domyślnie włączone)"
    details: "Budżet miesięczny, konta celowe, dług i wojna, cła, handel i subwencje."
    link: "/pl/guide/economy-and-trade"
  - title: "Gabinet (domyślnie wył.)"
    details: "Do 20 uporządkowanych działań dla delegowanych miejsc i obsadzanie wakatów."
    link: "/pl/guide/cabinet"
  - title: "Obecność morska (domyślnie wył.)"
    details: "Planowanie obecności morskiej, patrol floty lub tryb bezpośredni, admirałowie, ulepszenia i budowa okrętów."
    link: "/pl/guide/navy"
---

<LangStrip />

<div class="ea-home-section">
  <h2 class="ea-section-title">Architektura systemu</h2>
  <p class="ea-section-sub">Jedno okno ustawień koordynuje cztery filary automatyzacji w działającym silniku EU5 1.4.</p>
  <FlowChart kind="architecture" />
</div>

<div class="ea-home-section">
  <ShotShowcase
    spec-lang="polish"
    heading="Przeglądarka okna ustawień"
    subtitle="Kliknij dowolną kartę, aby obejrzeć interfejs w grze — kliknij obraz, aby powiększyć na pełny ekran."
    :tabs='[{"id": "overview", "label": "Przegląd", "caption": "Przegląd", "file": "overview_polish.jpg"}, {"id": "buildings", "label": "Budowle", "caption": "Budowle", "file": "buildings_polish.jpg"}, {"id": "rgo", "label": "Surowce", "caption": "Surowce", "file": "rgo_polish.jpg"}, {"id": "urban", "label": "Urbanizacja", "caption": "Urbanizacja", "file": "urban_polish.jpg"}, {"id": "balance", "label": "Finanse", "caption": "Finanse", "file": "balance_polish.jpg"}, {"id": "trade", "label": "Handel", "caption": "Handel", "file": "trade_polish.jpg"}, {"id": "cabinet", "label": "Gabinet", "caption": "Gabinet", "file": "cabinet_polish.jpg"}, {"id": "navy", "label": "Obecność morska", "caption": "Obecność morska", "file": "navy_polish.jpg"}, {"id": "places", "label": "Lokacje", "caption": "Lokacje", "file": "places_polish.jpg"}]'
  />
</div>

<SystemMatrix prefix="/pl" />
