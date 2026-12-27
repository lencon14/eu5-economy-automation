---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-ref-api"
chapterGroup: "技術リファレンス"
chapterCode: "R3"
chapterLead: "互換性と外部 API (v5)"
---

# MOD 互換性と外部 API (v5)

<div class="ea-glance">
  <span class="ea-badge is-cadence">bp_api_version = 5</span>
  <span class="ea-badge is-on">define 値の動的読込</span>
  <span class="ea-badge is-on">宮廷の自動化対応</span>
</div>

## 1. ゲームルール・大型 MOD との互換性

経済の自動化は、エンジンが公開している値を極力ハードコードせずに参照します。

- **ライブ define 値**：交易許容量の維持費、徴集兵の満足度しきい値、固有疾病耐性の上限、貨幣鋳造インフレ係数、内閣能力補正、市場距離・魅力ルール、RGO コスト係数、海軍の損耗・修理しきい値、最大水兵貯蔵量を `define:` 経由で動的に読み取ります。
- **建造物効果の動的分類**：MOD で追加された建造物や変更されたバニラ効果も、実行時に `bp_fx_*` / `bp_wt_*` で解析し、教育・食糧・貯蔵・衛生・信仰・要塞・海洋プレゼンス・支配度の建造物へ自動分類します。
- **都市ランクの人口条件**：他 MOD が街 → 都の人口条件を `30,000` 未満に下げている場合、確認次第動的に追従します。
- **既知の注意点**：同じ国庫や建設枠を奪い合うほかの **自動建設** MOD との併用は避けてください。**軍事目標** パネルを改変する MOD とは自動巡視作成が競合する場合があります（その場合は手動で巡視を作れば委任艦隊が参加します）。

## 2. 「宮廷の自動化」との連携

連携 MOD **宮廷の自動化（Court Automation）** が有効な場合：

- 決断から統合ウィンドウ（**経済と宮廷の自動化: 設定**）が開き、**宮廷** ページが追加されます。
- 基盤・教育・食糧・衛生・信仰に並び、専用の **宮廷** 口座（既定 **`15%`**、範囲 `0–30%`）が追加されます（合計上限 `60%` の対象）。
- 宮廷口座は `cau_api_court_want` が要求されている間だけ積み立てられ、`bp_api_court_budget` 経由で同 MOD の支払いにのみ使われます。

## 3. 外部 API リファレンス（`bp_api_version = 5`）

公開済みの `bp_api_*` 名は、バージョン更新で黙って改名・削除されないことが保証されています。一覧にない `bp_` 記号は内部用であり、予告なく変更されることがあります。

### トリガー

| 名前 | スコープ | 意味 |
| --- | --- | --- |
| `bp_api_is_active` | `country` | プレイヤー国で経済の自動化が有効（`bp_api_enabled` が設定済み）なら真 |

### 読み取り専用の出力変数（`country`）

| 変数 | 意味 |
| --- | --- |
| `bp_api_version` *（script value）* | 現在の API バージョン（`5`） |
| `bp_api_last_built` | 直近の見直しで着工した建設数 |
| `bp_api_last_spent` | 直近の見直しで使ったダカット（基盤口座・公共口座を含む） |
| `bp_api_court_on` | 宮廷口座が有効な時 `1` |
| `bp_api_court_bank` | 現在の宮廷口座の残高 |
| `bp_api_court_budget` | 宮廷の自動化が今使える金額（借金・不足時は `0`） |

### 主な設定変数（`country`）

| 変数 | 既定値 | 意味 |
| --- | --- | --- |
| `bp_api_enabled` | 未設定（オフ） | 大元のスイッチ（存在すれば有効） |
| `bp_api_marked_only` | 未設定（オフ） | 「印だけ」自動拡張モード |
| `bp_api_cadence_mode` | `1`（日次） | `0` 月次、`1` 日次（1〜20日）、`2` 完了時 |
| `bp_api_max_payback_months` | `60` | 基本の回収上限（月、`12–240`） |
| `bp_api_reserve_months` | `1` | 国庫に残す収入の月数（`0–24`） |
| `bp_api_reserve_min` | `50` | 残す最低のダカット |
| `bp_api_non_treasury_weight` | `1` | 国庫に入らない利益の評価（`0–1`、順位のみ） |
| `bp_api_base_share` | `0.2` | 月の予算のうち基盤口座へ積む割合 |
| `bp_api_edu_share` / `_food_` / `_health_` / `_faith_` | `0.05` | 各公共口座の割合（`0–0.3`） |
| `bp_api_frame_cap` | `0.6` | 利益以外への割合の合計上限（`0.3–0.9`） |
| `bp_api_stock_months` | `12` | 不足判定から除外する在庫月数 |
| `bp_api_debt_build` | 未設定（オフ） | 借金があっても通常どおり建てる |
| `bp_api_war_prep` | 未設定（オフ） | 戦争の準備（軍需品優先・戦時維持費・城強化） |
| `bp_api_respect_building_limit` | 未設定（オフ） | 建造物レベル上限を守る |
| `bp_api_market_enabled` / `bp_api_market_move_enabled` | 未設定（オフ） | `2` = おすすめを表示、それ以外の値 = 自動 |
| `bp_api_cab_enabled` | 未設定（オフ） | 内閣の自動化を有効化 |
| `bp_api_navy_enabled` | 未設定（オフ） | 海洋プレゼンスを有効化 |

### 動的効果分類リスト（`bp_fx_*`）

`bp_fx_have = 1` の後に生成：`bp_fx_read`, `bp_fx_differs`, `bp_fx_unknown`, `bp_fx_edu`, `bp_fx_food`, `bp_fx_store`, `bp_fx_health`, `bp_fx_life`, `bp_fx_pest`, `bp_fx_faith`, `bp_fx_fort`, `bp_fx_shore`, `bp_fx_lifts`, `bp_fx_control`, `bp_fx_boost`, `bp_fx_hand`, および `bp_fx_idle`。
