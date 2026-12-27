---
layout: home
title: "经济自动操作"
titleTemplate: "建筑、生产方式、市场、控制力"
hero:
  name: "经济自动操作"
  text: "建筑、生产方式、市场、控制力"
  tagline: "EU5的经济太庞大，无法全靠手动打理；又太重要，不能盲目交出去。“经济自动操作”让你自己选择交给它什么：生产方式、盈利的扩建、道路、市场、控制力、贸易、预算——每一项都能单独开关，资金与回本的限度也由你决定。其余的一切仍归你掌控；关闭本模组，它接手的东西都会交还给你。"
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
    details: "在预算内自动扩建、新建、扩展 RGO、修路、升级、城市化及修建运河与码头。"
    link: "/zh-CN/guide/construction"
  - title: "新市场与市场迁移（默认关闭）"
    details: "控制力投资、新建与迁移市场、重点发展地点以及城市特权。"
    link: "/zh-CN/guide/territory"
  - title: "贸易、运营与财政（默认开启）"
    details: "月度预算与专项账户、债务与战争限制、关税、贸易、关停与补贴、财政平衡。"
    link: "/zh-CN/guide/economy-and-trade"
  - title: "内阁（默认关闭）"
    details: "为委托席位按顺序分配最多 20 项内阁行动，并填补空缺席位。"
    link: "/zh-CN/guide/cabinet"
  - title: "海上存在（默认关闭）"
    details: "海上存在规划、委托舰队巡逻、任命提督、升级与造船。"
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
    :tabs='[{"id": "overview", "label": "概览", "caption": "设置窗口概览页", "file": "overview_simp_chinese.jpg"}, {"id": "buildings", "label": "建筑", "caption": "建筑页", "file": "buildings_simp_chinese.jpg"}, {"id": "trade", "label": "贸易", "caption": "贸易页", "file": "trade_simp_chinese.jpg"}, {"id": "navy", "label": "海上存在", "caption": "海上存在页", "file": "navy_simp_chinese.jpg"}]'
  />
</div>

<SystemMatrix prefix="/zh-CN" />
