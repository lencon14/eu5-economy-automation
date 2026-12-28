---
layout: home
title: "经济自动操作"
titleTemplate: "建筑、生产方式、市场、控制力"
hero:
  name: "经济自动操作"
  text: "建筑、生产方式、市场、控制力"
  tagline: "EU5的经济太庞大，无法全靠手动打理；又太重要，不能盲目交出去。“经济自动操作”让你自己选择委托范围——建设、生产方式、贸易、财政、内阁与海上存在——并自行设定支出上限与排除项。其余一切仍归你掌控；关闭本模组后，它关闭的游戏自动化会恢复开启。"
  image:
    src: /thumbnail.png
    alt: "经济自动操作"
  actions:
    - theme: brand
      text: "快速上手"
      link: "/zh-CN/guide/getting-started"
    - theme: alt
      text: "完整说明"
      link: "/zh-CN/guide/overview-and-pm"
    - theme: alt
      text: "Steam Workshop"
      link: "https://steamcommunity.com/sharedfiles/filedetails/?id=3850941163"
features:
  - title: "生产方式"
    details: "每周按槽位切换至利润更高的生产方式，并避开短缺投入品。"
    link: "/zh-CN/guide/overview-and-pm"
  - title: "扩建建筑"
    details: "在预算内自动扩建、新建、扩展原产、修路、升级、城市化及修建运河与船埠。"
    link: "/zh-CN/guide/construction"
  - title: "新市场与市场迁移（默认关闭）"
    details: "控制力投资、新建与迁移市场、重点发展地点以及城镇特权。"
    link: "/zh-CN/guide/territory"
  - title: "贸易、运营与财政（默认开启）"
    details: "月度预算与专项账户、债务与战争限制、关税、贸易、关停与补贴、财政平衡。"
    link: "/zh-CN/guide/economy-and-trade"
  - title: "内阁（默认关闭）"
    details: "为委托席位按顺序分配最多 20 项内阁行动，并填补空缺席位。"
    link: "/zh-CN/guide/cabinet"
  - title: "海上存在（默认关闭）"
    details: "海上存在规划、舰队巡逻或直接分配、任命提督、升级与造船。"
    link: "/zh-CN/guide/navy"
---

<LangStrip />

<div class="ea-home-section">
  <h2 class="ea-section-title">系统架构</h2>
  <p class="ea-section-sub">一个设置窗口在运行的 EU5 1.4 引擎之上协调四大自动化支柱。</p>
  <FlowChart kind="architecture" />
</div>

<div class="ea-home-section">
  <ShotShowcase
    spec-lang="simp_chinese"
    heading="设置窗口浏览"
    subtitle="点击任意标签页查看游戏内界面——点击图片可全屏放大。"
    :tabs='[{"id": "overview", "label": "总览", "caption": "总览", "file": "overview_simp_chinese.jpg"}, {"id": "buildings", "label": "建筑", "caption": "建筑", "file": "buildings_simp_chinese.jpg"}, {"id": "rgo", "label": "原产", "caption": "原产", "file": "rgo_simp_chinese.jpg"}, {"id": "urban", "label": "城市化", "caption": "城市化", "file": "urban_simp_chinese.jpg"}, {"id": "balance", "label": "财政", "caption": "财政", "file": "balance_simp_chinese.jpg"}, {"id": "trade", "label": "贸易", "caption": "贸易", "file": "trade_simp_chinese.jpg"}, {"id": "cabinet", "label": "内阁", "caption": "内阁", "file": "cabinet_simp_chinese.jpg"}, {"id": "navy", "label": "海上存在", "caption": "海上存在", "file": "navy_simp_chinese.jpg"}, {"id": "places", "label": "地点", "caption": "地点", "file": "places_simp_chinese.jpg"}]'
  />
</div>

<SystemMatrix prefix="/zh-CN" />
