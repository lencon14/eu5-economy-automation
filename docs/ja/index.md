---
layout: home
title: "経済の自動化"
titleTemplate: "建造物・生産方法・市場・支配度"
hero:
  name: "経済の自動化"
  text: "建造物・生産方法・市場・支配度"
  tagline: "EU5 の経済は、手で回すには大きすぎ、何も考えずに任せるには大事すぎます。この MOD では、建設・生産方法・交易・収支・内閣・海洋プレゼンスから任せたい範囲を選び、予算や除外先も自分で決められます。残りはあなたのもの。MOD を切れば、引き継いだゲームの自動化は元に戻ります。"
  image:
    src: /thumbnail.png
    alt: "経済の自動化"
  actions:
    - theme: brand
      text: "はじめに"
      link: "/ja/guide/getting-started"
    - theme: alt
      text: "仕様を見る"
      link: "/ja/guide/overview-and-pm"
    - theme: alt
      text: "Steam Workshop"
      link: "https://steamcommunity.com/sharedfiles/filedetails/?id=3850941163"
features:
  - title: "生産方法"
    details: "毎週、建造物・枠ごとに不足を避けながら利益の高い生産方法へ切り替えます。"
    link: "/ja/guide/overview-and-pm"
  - title: "建造物の増築"
    details: "増築・新築・RGO・街道・アップグレード・都市化・運河と埠頭を予算内で着工します。"
    link: "/ja/guide/construction"
  - title: "市場の新設と移転（既定ではオフ）"
    details: "執行官による支配度投資、市場の新設と移転、重点的に育てる場所、都市特権。"
    link: "/ja/guide/territory"
  - title: "交易・操業・収支（既定ではオン）"
    details: "月の予算と目的別口座、借金と戦争の制限、関税、交易、閉鎖・助成、収支管理。"
    link: "/ja/guide/economy-and-trade"
  - title: "内閣（最初はオフ）"
    details: "任せた席に81の内閣行動から選んだ最大20の仕事を順に割り当て、空席を補充します。"
    link: "/ja/guide/cabinet"
  - title: "海洋プレゼンス（最初はオフ）"
    details: "海域の計画、通常巡視または直接加算、提督の任命、アップグレード、造船を行います。"
    link: "/ja/guide/navy"
---

<LangStrip />

<div class="ea-home-section">
  <h2 class="ea-section-title">システム構成</h2>
  <p class="ea-section-sub">1 つの設定ウィンドウから、EU5 1.4 エンジン上で 4 つの自動化領域を統括します。</p>
  <FlowChart kind="architecture" />
</div>

<div class="ea-home-section">
  <ShotShowcase
    spec-lang="japanese"
    heading="設定ウィンドウを見る"
    subtitle="各タブをクリックしてゲーム内 UI を確認できます。画像クリックで拡大表示します。"
    :tabs='[{"id": "overview", "label": "概要", "caption": "概要", "file": "overview_japanese.jpg"}, {"id": "buildings", "label": "建造物", "caption": "建造物", "file": "buildings_japanese.jpg"}, {"id": "rgo", "label": "RGO", "caption": "RGO", "file": "rgo_japanese.jpg"}, {"id": "urban", "label": "都市化", "caption": "都市化", "file": "urban_japanese.jpg"}, {"id": "balance", "label": "収支", "caption": "収支", "file": "balance_japanese.jpg"}, {"id": "trade", "label": "交易", "caption": "交易", "file": "trade_japanese.jpg"}, {"id": "cabinet", "label": "内閣", "caption": "内閣", "file": "cabinet_japanese.jpg"}, {"id": "navy", "label": "海洋プレゼンス", "caption": "海洋プレゼンス", "file": "navy_japanese.jpg"}, {"id": "places", "label": "場所", "caption": "場所", "file": "places_japanese.jpg"}]'
  />
</div>

<SystemMatrix prefix="/ja" />
