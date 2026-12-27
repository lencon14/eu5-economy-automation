---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-ref-api"
chapterGroup: "기술 참고 문서"
chapterCode: "R3"
chapterLead: "호환성 및 API (v5)"
---

# 모드 호환성 및 외부 API (v5)

<div class="ea-glance">
  <span class="ea-badge is-cadence">bp_api_version = 5</span>
  <span class="ea-badge is-on">동적 상수 읽기</span>
  <span class="ea-badge is-on">궁정 자동화 연동</span>
</div>

## 1. 동적 게임 규칙 및 대형 모드 호환성

경제 자동화는 엔진이 노출하는 밸런스 수치를 최대한 하드코딩하지 않고 실행 중에 읽어 옵니다.

- **실시간 상수(define)**: 교역 역량 유지비, 징집병 만족도 기준, 최대 고유 질병 저항력, 조폐 인플레이션 계수, 내각 능력 보정치, 시장 거리·매력도 규칙, R.G.O. 비용 배율, 해군 손상·수리 기준, 최대 선원 저장량을 `define:` 값에서 동적으로 읽습니다.
- **동적 건물 효과**: 모드 추가 건물과 변경된 바닐라 건물 효과를 실행 시점에 검사(`bp_fx_*`, `bp_wt_*`)해 교육, 식량, 저장, 보건, 신앙, 요새, 해상 장악력, 지배 건물을 자동 분류합니다.
- **등급 인구 기준**: 다른 모드가 소도시 → 도시 승격 인구를 `30,000` 미만으로 낮추면 감지 즉시 동적으로 적용합니다.
- **알려진 제한**: 같은 국고와 건설 슬롯을 놓고 경쟁하는 다른 **자동 건설 모드**와 함께 쓰지 마십시오. **목표** 화면을 바꾸는 모드는 자동 순찰 생성과 충돌할 수 있습니다(순찰 임무를 직접 만들면 위임 함대가 합류합니다).

## 2. 궁정 자동화(Court Automation) 연동

동반 모드 **궁정 자동화**가 함께 활성화되면:

- 결단이 통합 창(**경제와 궁정 자동화: 설정**)을 열며 **궁정** 페이지가 추가됩니다.
- 기반·교육·식량·보건·신앙 계좌와 함께 전용 **궁정** 계좌(기본 **`15%`**, 범위 `0–30%`)가 추가되며 공용 `비수익 비율 상한`(`60%`)을 적용받습니다.
- 궁정 계좌는 궁정 자동화가 자금을 요청(`cau_api_court_want`)할 때만 적립하고, `bp_api_court_budget`을 통해서만 지출합니다.

## 3. 외부 API 참고 (`bp_api_version = 5`)

공개된 `bp_api_*` 이름은 릴리스 간 사전 고지 없이 이름 변경이나 삭제를 하지 않습니다. 목록에 없는 `bp_` 심볼은 내부용이며 예고 없이 바뀔 수 있습니다.

### 트리거

| 이름 | 스코프 | 의미 |
| --- | --- | --- |
| `bp_api_is_active` | `country` | 플레이어 국가에서 경제 자동화가 실행 중(`bp_api_enabled` 설정)일 때 참 |

### 읽기 전용 출력 변수 (`country`)

| 변수 | 의미 |
| --- | --- |
| `bp_api_version` *(script value)* | 현재 API 버전 (`5`) |
| `bp_api_last_built` | 최근 검토에서 시작한 건설 수 |
| `bp_api_last_spent` | 최근 검토에서 쓴 두카트 (기반·공공 계좌 포함) |
| `bp_api_court_on` | 궁정 계좌가 활성 상태일 때 `1` |
| `bp_api_court_bank` | 궁정 계좌 현재 적립 잔액 |
| `bp_api_court_budget` | 궁정 자동화가 지금 지출할 수 있는 금액 (부채·부족 시 `0`) |

### 주요 설정 변수 (`country`)

| 변수 | 기본값 | 의미 |
| --- | --- | --- |
| `bp_api_enabled` | 미설정 (꺼짐) | 최상위 스위치 (존재 시 모드 활성) |
| `bp_api_marked_only` | 미설정 (꺼짐) | `지정만` 자동 확장 모드 |
| `bp_api_cadence_mode` | `1` (일간) | `0` 월간, `1` 일간(1–20일), `2` 건설 완료 시 |
| `bp_api_max_payback_months` | `60` | 기본 회수 기간 상한 (개월, `12–240`) |
| `bp_api_reserve_months` | `1` | 국고에 남길 수입 개월 수 (`0–24`) |
| `bp_api_reserve_min` | `50` | 최소 예비금 하한 (두카트) |
| `bp_api_non_treasury_weight` | `1` | 국고 밖 수익 가중치 (`0–1`, 순위 전용) |
| `bp_api_base_share` | `0.2` | 기반 계좌 적립 비율 |
| `bp_api_edu_share` / `_food_` / `_health_` / `_faith_` | `0.05` | 공공 계좌 적립 비율 (`0–0.3`) |
| `bp_api_frame_cap` | `0.6` | 모든 비수익 계좌 합계 상한 (`0.3–0.9`) |
| `bp_api_stock_months` | `12` | 부족 판정을 면제하는 비축 개월 수 |
| `bp_api_debt_build` | 미설정 (꺼짐) | 대출이 있어도 평소대로 건설 |
| `bp_api_war_prep` | 미설정 (꺼짐) | 군수품 우선 + 전시 유지비 + 성 업그레이드 |
| `bp_api_respect_building_limit` | 미설정 (꺼짐) | 지원 건물 레벨 준수 |
| `bp_api_market_enabled` / `bp_api_market_move_enabled` | 미설정 (꺼짐) | `2` = 추천 보기, 그 외 = 자동 |
| `bp_api_cab_enabled` | 미설정 (꺼짐) | 내각 자동화 활성 |
| `bp_api_navy_enabled` | 미설정 (꺼짐) | 해상 장악력 모듈 활성 |

### 동적 효과 분류 목록 (`bp_fx_*`)

`bp_fx_have = 1`이 되면 채워집니다: `bp_fx_read`, `bp_fx_differs`, `bp_fx_unknown`, `bp_fx_edu`, `bp_fx_food`, `bp_fx_store`, `bp_fx_health`, `bp_fx_life`, `bp_fx_pest`, `bp_fx_faith`, `bp_fx_fort`, `bp_fx_shore`, `bp_fx_lifts`, `bp_fx_control`, `bp_fx_boost`, `bp_fx_hand`, `bp_fx_idle`.
