---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-ref-api"
chapterGroup: "技術リファレンス"
chapterCode: "R3"
chapterLead: "互換性と API (v6)"
refBadges: [{"cls": "is-cadence", "text": "bp_api_version = 6"}, {"cls": "is-on", "text": "define 値の動的読込"}, {"cls": "is-on", "text": "宮廷の自動化対応"}]
---

# MOD 互換性と外部 API (v6)


## 1. ゲームルール・大型 MOD との互換性

経済の自動化は、エンジンが公開している値を極力ハードコードせずに参照します。

- **ライブ define 値**：交易許容量の維持費、徴集兵の満足度しきい値、固有疾病耐性の上限、貨幣鋳造インフレ係数、内閣能力補正、市場距離・魅力ルール、街道の伝播速度、RGO コスト係数、海軍の損耗・修理しきい値、最大水兵貯蔵量を `define:` 経由で動的に読み取ります。
- **建造物効果の動的分類**：MOD で追加された建造物や変更されたバニラ効果も、実行時に `bp_fx_*` / `bp_wt_*` で解析し、教育・食糧・貯蔵・衛生・信仰・要塞・海洋プレゼンス・支配度の建造物へ自動分類します。
- **都市ランクの人口条件**：他 MOD が街 → 都の人口条件を `30,000` 未満に下げている場合、確認次第動的に追従します。
- **既知の注意点**：同じ国庫や建設枠を奪い合うほかの **自動建設** MOD との併用は避けてください。**軍事目標** パネルを改変する MOD とは自動巡視作成が競合する場合があります（その場合は手動で巡視を作れば委任艦隊が参加します）。

## 2. 「宮廷の自動化」との連携

連携 MOD **宮廷の自動化（Court Automation）** が有効な場合：

- 決断から統合ウィンドウ（**経済と宮廷の自動化: 設定**）が開き、**宮廷** ページが追加されます。
- 街道・市場・都市化・支配度・教育・食糧・衛生・信仰に並び、専用の **宮廷** 口座（既定 **`15%`**、範囲 `0–30%`）が追加されます（合計上限 `60%` の対象）。
- 宮廷口座は `cau_api_court_want` が要求されている間だけ積み立てられ、`bp_api_court_budget` 経由で同 MOD の支払いにのみ使われます。

## 3. 外部 API リファレンス（`bp_api_version = 6`）

公開済みの `bp_api_*` 名は、バージョン更新で黙って改名・削除されないことが保証されています。一覧にない `bp_` 記号は内部用であり、予告なく変更されることがあります。

### トリガー

| 名前 | スコープ | 意味 |
| --- | --- | --- |
| `bp_api_is_active` | `country` | プレイヤー国で経済の自動化が有効（`bp_api_enabled` が設定済み）なら真 |

### 読み取り専用の出力変数（`country`）

| 変数 | 意味 |
| --- | --- |
| `bp_api_version` *（script value）* | 現在の API バージョン（`6`） |
| `bp_api_base_sum` *（script value）* | 街道・市場・都市化・支配度の 4 割合の合計 |
| `bp_api_last_built` | 直近の見直しで着工した建設数 |
| `bp_api_last_spent` | 直近の見直しで使ったダカット（目的別口座・公共口座を含む） |
| `bp_api_court_on` | 宮廷口座が有効な時 `1` |
| `bp_api_court_bank` | 現在の宮廷口座の残高 |
| `bp_api_court_budget` | 宮廷の自動化が今使える金額（借金・不足時は `0`） |

### 主な設定変数（`country`）

| 変数 | 既定値 | 意味 |
| --- | --- | --- |
| `bp_api_enabled` | 未設定（オフ） | 大元のスイッチ（存在すれば有効） |
| `bp_api_marked_only` | 未設定（オフ） | 「印だけ」自動拡張モード |
| `bp_api_cadence_mode` | `1`（日次） | `0` 月次、`1` 日次（1〜20日）、`2` 仕事が終わった時 |
| `bp_api_max_payback_months` | `60` | 基本の回収上限（月、`12–240`） |
| `bp_api_reserve_months` | `1` | 国庫に残す収入の月数（`0–24`） |
| `bp_api_reserve_min` | `50` | 残す最低のダカット |
| `bp_api_non_treasury_weight` | `1` | 国庫に入らない利益の評価（`0–1`、順位のみ） |
| `bp_api_road_share` | `0.06` | 街道の口座割合（`0–0.5`、成長の既定） |
| `bp_api_market_share` | `0.1` | 市場の口座割合（`0–0.5`、成長の既定） |
| `bp_api_urban_share` | `0.1` | 都市化の口座割合（`0–0.5`、成長の既定） |
| `bp_api_control_share` | `0.04` | 支配度の口座割合（`0–0.5`、成長の既定） |
| `bp_api_base_share` | `0.2` | 互換維持用の旧合計割合（4 割合に追従） |
| `bp_api_edu_share` / `_food_` / `_health_` / `_faith_` | `0.05` | 各公共口座の割合（`0–0.3`） |
| `bp_api_frame_cap` | `0.6` | 利益以外への割合の合計上限（`0.3–0.9`） |
| `bp_api_road_mode` | `1`（標準） | `1` 標準、`2` 最適なルート、`3` 網の目 |
| `bp_api_road_max` | `5` | 最適なルート／網の目の月間上限（`1–50`） |
| `bp_api_road_upgrade` | `1` | 上位種解禁時に既存の街道を張り替える（`0` = 新区間のみ） |
| `bp_api_tr_turns` | `1` | 都市特権の自動付与の共通年上限（`1–4`） |
| `bp_api_tr_ind_off` / `_mkt_off` / `_port_off` | 未設定 | 工業・市場・港の区分設定（無効・モード切替） |
| `bp_api_tr_rgo_enabled` / `_off`、`_food_enabled` / `_off`、`_edu_enabled` / `_off` | 未設定（おすすめ） | RGO・食糧・教育の自動付与／オフ切替 |
| `bp_api_stock_months` | `12` | 不足判定から除外する在庫月数 |
| `bp_api_debt_build` | 未設定（オフ） | 借金があっても通常どおり建てる |
| `bp_api_war_prep` | 未設定（オフ） | 戦争の準備（軍需品優先・戦時維持費・城強化）。軍費の変更には「収支全体」と「軍の維持費」の両方の委任が必要です。|
| `bp_api_respect_building_limit` | 未設定（オフ） | 建造物レベル上限を守る |
| `bp_api_market_enabled` / `bp_api_market_move_enabled` | 未設定（オフ） | `2` = おすすめを表示、それ以外の値 = 自動 |
| `bp_api_cab_enabled` | 未設定（オフ） | 内閣の自動化を有効化 |
| `bp_api_navy_enabled` | 未設定（オフ） | 海洋プレゼンスを有効化 |
| `bp_nv_direct` | 未設定（通常巡視） | 海上の巡視ではなく自国港から直接加算 |
| `bp_nv_all_seas` | 未設定（得のある海） | 巡視できる海を全部、目標まで上げて保つ |
| `bp_rf_army` | 未設定（オフ） | 正規軍の補充に向けた人的資源施設を建設 |
| `bp_rf_target` | `0`（自動） | 正規軍の目標人数（`0–5,000,000`。自動基準を上書き） |
| `bp_rf_factor` | `1` | 自動時の先行投資倍率（`0–3×`） |
| `bp_rf_sea_share` | `1` | 巡視に足りない船のうち港・水兵施設で備える割合（`0–1`） |

### 動的効果分類リスト（`bp_fx_*`）

`bp_fx_have = 1` の後に生成：`bp_fx_read`, `bp_fx_differs`, `bp_fx_unknown`, `bp_fx_edu`, `bp_fx_food`, `bp_fx_store`, `bp_fx_health`, `bp_fx_life`, `bp_fx_pest`, `bp_fx_faith`, `bp_fx_fort`, `bp_fx_shore`, `bp_fx_lifts`, `bp_fx_control`, `bp_fx_boost`, `bp_fx_hand`, および `bp_fx_idle`。
