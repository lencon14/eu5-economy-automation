---
layout: home
title: "경제 자동화"
titleTemplate: "건물, 생산 방식, 시장, 지배"
hero:
  name: "경제 자동화"
  text: "건물, 생산 방식, 시장, 지배"
  tagline: "EU5의 경제는 일일이 손으로 다루기엔 너무 크고, 아무렇게나 맡기기엔 너무 중요합니다. “경제 자동화”에서는 건설·생산 방식·교역·재정·내각·해상 장악력 중 맡길 범위를 직접 고르고, 예산과 제외 대상도 직접 정할 수 있습니다. 나머지는 모두 당신의 몫이며, 모드를 끄면 모드가 꺼둔 게임 자동화가 다시 돌아옵니다."
  image:
    src: /thumbnail.png
    alt: "경제 자동화"
  actions:
    - theme: brand
      text: "시작하기"
      link: "/ko/guide/getting-started"
    - theme: alt
      text: "전체 사양"
      link: "/ko/guide/overview-and-pm"
    - theme: alt
      text: "Steam Workshop"
      link: "https://steamcommunity.com/sharedfiles/filedetails/?id=3850941163"
features:
  - title: "생산 방식"
    details: "매주 슬롯별로 부족한 투입재를 피하면서 더 수익성 높은 생산 방식으로 전환합니다."
    link: "/ko/guide/overview-and-pm"
  - title: "건물 확장"
    details: "예산 내에서 증축, 신축, R.G.O., 도로, 업그레이드, 도시화, 운하와 선창을 건설합니다."
    link: "/ko/guide/construction"
  - title: "새 시장과 시장 이전 (기본값은 꺼짐)"
    details: "지배 투자, 시장 신설과 이전, 집중 육성 지점 및 도시권."
    link: "/ko/guide/territory"
  - title: "교역·가동·재정 (기본값은 켜짐)"
    details: "월간 예산과 목적별 계좌, 부채·전쟁 제한, 관세, 교역, 폐쇄·보조금, 재정 관리."
    link: "/ko/guide/economy-and-trade"
  - title: "내각(처음에는 꺼짐)"
    details: "위임한 좌석에 최대 20개의 내각 행동을 순서대로 배정하고 공석을 채웁니다."
    link: "/ko/guide/cabinet"
  - title: "해상 장악력(처음에는 꺼짐)"
    details: "해상 장악력 계획, 함대 순찰 또는 직접 적용, 제독 임명, 함선 업그레이드 및 건조."
    link: "/ko/guide/navy"
---

<LangStrip />

<div class="ea-home-section">
  <h2 class="ea-section-title">시스템 구조</h2>
  <p class="ea-section-sub">하나의 설정 창이 EU5 1.4 엔진 위에서 네 가지 자동화 축을 조율합니다.</p>
  <FlowChart kind="architecture" />
</div>

<div class="ea-home-section">
  <ShotShowcase
    spec-lang="korean"
    heading="설정 창 살펴보기"
    subtitle="탭을 클릭해 게임 내 화면을 확인하고, 이미지를 클릭해 전체 화면으로 확대하세요."
    :tabs='[{"id": "overview", "label": "개요", "caption": "개요", "file": "overview_korean.jpg"}, {"id": "buildings", "label": "건물", "caption": "건물", "file": "buildings_korean.jpg"}, {"id": "rgo", "label": "R.G.O.", "caption": "R.G.O.", "file": "rgo_korean.jpg"}, {"id": "urban", "label": "도시화", "caption": "도시화", "file": "urban_korean.jpg"}, {"id": "balance", "label": "재정", "caption": "재정", "file": "balance_korean.jpg"}, {"id": "trade", "label": "교역", "caption": "교역", "file": "trade_korean.jpg"}, {"id": "cabinet", "label": "내각", "caption": "내각", "file": "cabinet_korean.jpg"}, {"id": "navy", "label": "해상 장악력", "caption": "해상 장악력", "file": "navy_korean.jpg"}, {"id": "places", "label": "지점", "caption": "지점", "file": "places_korean.jpg"}]'
  />
</div>

<SystemMatrix prefix="/ko" />
