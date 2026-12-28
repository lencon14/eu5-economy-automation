---
layout: home
title: "Автоматизация экономики"
titleTemplate: "Сооружения, Методы производства, Рынки"
hero:
  name: "Автоматизация экономики"
  text: "Сооружения, Методы производства, Рынки"
  tagline: "Экономику EU5 не потянуть вручную и нельзя отдать вслепую. Выбирайте, что поручить: стройку, методы, торговлю, финансы, совет и флот — с лимитами и исключениями. Выключенный мод возвращает выключенную им автоматизацию."
  image:
    src: /thumbnail.png
    alt: "Автоматизация экономики"
  actions:
    - theme: brand
      text: "Начало работы"
      link: "/ru/guide/getting-started"
    - theme: alt
      text: "Спецификация"
      link: "/ru/guide/overview-and-pm"
    - theme: alt
      text: "Steam Workshop"
      link: "https://steamcommunity.com/sharedfiles/filedetails/?id=3850941163"
features:
  - title: "Методы производства"
    details: "Еженедельное переключение методов производства по слотам с учётом дефицита."
    link: "/ru/guide/overview-and-pm"
  - title: "Расширение сооружений"
    details: "Расширение, новые сооружения, добыча ресурсов, дороги, улучшения, урбанизация, шлюзы и пристани."
    link: "/ru/guide/construction"
  - title: "Новые рынки и перемещение рынков (по умолчанию выключены)"
    details: "Вложения в контроль, новые рынки и перенос, приоритетные районы и городские права."
    link: "/ru/guide/territory"
  - title: "Торговля, работа сооружений и финансы (по умолчанию включены)"
    details: "Месячный бюджет, целевые счета, долг и война, пошлины, торговля и субсидии."
    link: "/ru/guide/economy-and-trade"
  - title: "Совет (по умолчанию выкл.)"
    details: "До 20 упорядоченных действий для отданных мест и заполнение пустых должностей."
    link: "/ru/guide/cabinet"
  - title: "Морское присутствие (по умолчанию выкл.)"
    details: "Планирование морского присутствия, морской патруль или напрямую, адмиралы, улучшения и постройка кораблей."
    link: "/ru/guide/navy"
---

<LangStrip />

<div class="ea-home-section">
  <h2 class="ea-section-title">Архитектура системы</h2>
  <p class="ea-section-sub">Одно окно настроек управляет четырьмя направлениями автоматизации поверх живого движка EU5 1.4.</p>
  <FlowChart kind="architecture" />
</div>

<div class="ea-home-section">
  <ShotShowcase
    spec-lang="russian"
    heading="Обзор окна настроек"
    subtitle="Выберите вкладку для просмотра интерфейса — нажмите на изображение, чтобы открыть его во весь экран."
    :tabs='[{"id": "overview", "label": "Обзор", "caption": "Обзор", "file": "overview_russian.jpg"}, {"id": "buildings", "label": "Сооружения", "caption": "Сооружения", "file": "buildings_russian.jpg"}, {"id": "rgo", "label": "Добыча ресурсов", "caption": "Добыча ресурсов", "file": "rgo_russian.jpg"}, {"id": "urban", "label": "Урбанизация", "caption": "Урбанизация", "file": "urban_russian.jpg"}, {"id": "balance", "label": "Финансы", "caption": "Финансы", "file": "balance_russian.jpg"}, {"id": "trade", "label": "Торговля", "caption": "Торговля", "file": "trade_russian.jpg"}, {"id": "cabinet", "label": "Совет", "caption": "Совет", "file": "cabinet_russian.jpg"}, {"id": "navy", "label": "Морское присутствие", "caption": "Морское присутствие", "file": "navy_russian.jpg"}, {"id": "places", "label": "Районы", "caption": "Районы", "file": "places_russian.jpg"}]'
  />
</div>

<SystemMatrix prefix="/ru" />
