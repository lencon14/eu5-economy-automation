---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-ref-api"
chapterGroup: "技术参考"
chapterCode: "R3"
chapterLead: "兼容性与 API（v6）"
refBadges: [{"cls": "is-cadence", "text": "bp_api_version = 6"}, {"cls": "is-on", "text": "动态定义读取"}, {"cls": "is-on", "text": "兼容宫廷自动化"}]
---

# 模组兼容性与外部 API（v6）


## 1. 动态游戏规则与大型改造兼容性

只要引擎暴露了对应数值，经济自动操作都会避免硬编码平衡参数：

- **动态 define**：贸易容量维护费、征召满意度门槛、固有疾病抗性上限、铸币通胀系数、内阁技能修正、市场距离与吸引力规则、原产造价缩放、海军损耗/维修门槛以及最大水手储量均通过 `define:` 动态读取。
- **动态建筑效果**：运行时检查新增或修改的建筑类型效果（`bp_fx_*`、`bp_wt_*`），自动识别教育、食物、储备、卫生、信仰、要塞、海上存在与控制力建筑。
- **城市等级门槛**：如果其他模组将集镇升格为城市的人口门槛降至 `30,000` 以下，模组在观测到后会自动适配。
- **已知限制**：避免与其他**自动建造**模组同时使用，以免争夺相同的国库与建造槽位。修改**目标（Military Objectives）**面板的模组可能与自动创建巡逻冲突（你仍可手动建立巡逻，委托舰队会自动加入）。

## 2. 宫廷自动化联动

同时启用配套模组**宫廷自动化**时：

- 决议会打开合并窗口（**经济与宫廷自动操作：设置**），并增加 **宫廷** 页面。
- 在基础、教育、食物、卫生、信仰账户之外增加独立的 **宫廷** 账户（默认 **`15%`**，范围 `0–30%`），共同受 `非盈利比例上限`（`60%`）约束。
- 宫廷账户仅在宫廷自动化请求资金（`cau_api_court_want`）期间积存，且仅通过 `bp_api_court_budget` 为该模组付款。

## 3. 外部 API 参考（`bp_api_version = 6`）

已发布的 `bp_api_*` 名称保证不会在版本更新中被静默重命名或移除。未列出的 `bp_` 符号属于内部实现，可能随时变更。

### 触发器（Trigger）

| 名称 | 作用域 | 含义 |
| --- | --- | --- |
| `bp_api_is_active` | `country` | 当经济自动操作正在为人类玩家国家运行时为真（已设置 `bp_api_enabled`） |

### 只读输出变量（`country`）

| 变量 | 含义 |
| --- | --- |
| `bp_api_version` *（脚本值）* | 当前 API 版本号（`6`） |
| `bp_api_base_sum` *（脚本值）* | `道路`、`市场`、`城市化`与`控制力`四项预算比例之和 |
| `bp_api_last_built` | 最近一次评估开工的建设数量 |
| `bp_api_last_spent` | 最近一次评估花费的杜卡特（含专项与公共账户） |
| `bp_api_court_on` | 宫廷账户处于启用状态时为 `1` |
| `bp_api_court_bank` | 宫廷账户当前积存余额 |
| `bp_api_court_budget` | 宫廷自动化当前可花费金额（负债/短缺时为 `0`） |

### 核心配置变量（`country`）

| 变量 | 默认 | 含义 |
| --- | --- | --- |
| `bp_api_enabled` | 未设置（关） | 总开关（变量存在即开启模组） |
| `bp_api_marked_only` | 未设置（关） | `仅已标记` 自动扩建模式 |
| `bp_api_cadence_mode` | `1`（每日） | `0` 每月、`1` 每日（1–20日）、`2` 工程结束时 |
| `bp_api_max_payback_months` | `60` | 基础回本上限月数（`12–240`） |
| `bp_api_reserve_months` | `1` | 国库保留收入月数（`0–24`） |
| `bp_api_reserve_min` | `50` | 最低保留杜卡特 |
| `bp_api_non_treasury_weight` | `1` | 国库之外利润权重（`0–1`，仅影响排名） |
| `bp_api_road_share` | `0.06` | 道路账户比例（`0–0.5`，增长默认） |
| `bp_api_market_share` | `0.1` | 市场账户比例（`0–0.5`，增长默认） |
| `bp_api_urban_share` | `0.1` | 城市化账户比例（`0–0.5`，增长默认） |
| `bp_api_control_share` | `0.04` | 控制力账户比例（`0–0.5`，增长默认） |
| `bp_api_base_share` | `0.2` | 兼容用旧合计比例（自动同步） |
| `bp_api_edu_share` / `_food_` / `_health_` / `_faith_` | `0.05` | 公共账户比例（`0–0.3`） |
| `bp_api_frame_cap` | `0.6` | 所有非盈利账户的合计比例上限（`0.3–0.9`） |
| `bp_api_stock_months` | `12` | 免于判为短缺的储备月数 |
| `bp_api_debt_build` | 未设置（关） | 负债期间也照常建造 |
| `bp_api_war_prep` | 未设置（关） | 军需品优先 + 战争维护比例 + 城堡升级。只有同时开启“整体财政”和“军队维护费”，模组才会调整军费。|
| `bp_api_respect_building_limit` | 未设置（关） | 遵守 Supported Building Levels |
| `bp_api_market_enabled` / `bp_api_market_move_enabled` | 未设置（关） | `2` = 仅显示推荐，其他值 = 自动 |
| `bp_api_cab_enabled` | 未设置（关） | 启用内阁自动化 |
| `bp_api_navy_enabled` | 未设置（关） | 启用海上存在模块 |
| `bp_api_road_mode` | `1`（标准） | `1` 标准、`2` 最佳路线、`3` 完整路网 |
| `bp_api_road_max` | `5` | 最佳路线 / 完整路网每月上限（`1–50`） |
| `bp_api_road_upgrade` | `1` | 替换旧道路（`0` = 仅新路段） |
| `bp_api_tr_turns` | `1` | 城镇特权自动授予年度共享上限（`1–4`） |
| `bp_api_tr_ind_off` / `_mkt_off` / `_port_off` | 未设置 | 关闭 / 切换工业、市场或港口特权 |
| `bp_api_tr_rgo_enabled` / `_off`, `_food_enabled` / `_off`, `_edu_enabled` / `_off` | 未设置（推荐） | 开启自动或关闭原产、粮食或教育特权 |
| `bp_nv_direct` | 未设置（舰队巡逻） | 从本国港口“直接分配”海上存在 |
| `bp_nv_all_seas` | 未设置（仅限有收益） | 将所有可巡逻海域提升并维持至目标 |
| `bp_rf_army` | 未设置（关） | 为常备军补充建造人力设施 |
| `bp_rf_target` | `0`（自动） | 显式兵力目标（`0–5,000,000`） |
| `bp_rf_factor` | `1` | 自动人力投资倍率（`0–3×`） |
| `bp_rf_sea_share` | `1` | 缺船中纳入港口/水手设施规划的比例（`0–1`） |

### 动态效果分类列表（`bp_fx_*`）

当 `bp_fx_have = 1` 后填充：`bp_fx_read`、`bp_fx_differs`、`bp_fx_unknown`、`bp_fx_edu`、`bp_fx_food`、`bp_fx_store`、`bp_fx_health`、`bp_fx_life`、`bp_fx_pest`、`bp_fx_faith`、`bp_fx_fort`、`bp_fx_shore`、`bp_fx_lifts`、`bp_fx_control`、`bp_fx_boost`、`bp_fx_hand` 与 `bp_fx_idle`。
