---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-cabinet"
chapterGroup: "Optional Systems"
chapterCode: "07"
chapterLead: "Assign up to 20 ordered actions to delegated seats and fill vacant minister positions."
glanceKey: "cabinet"
---

# Cabinet

<FlowChartOps kind="cabinet" />

### At a Glance: Default 17-Action Priority Order

| # | Action | Start | Stop | Urgent / Cap |
| --- | --- | --- | --- | --- |
| 1 | Strengthen Government | `< 52` *(tribes `< 36`)* | `56` *(tribes `44`)* | Rush `30` *(tribes `20`)* |
| 2 | Stabilize Country | `< 0` | `2` | Rush `-25` |
| 3 | Recovery Effort | Prosperity `≤ -10%` | `0%` | Cap `2` seats |
| 4 | Rebel Crackdown | Progress `≥ 50%` | `40%` | No rest `≥ 75%` |
| 5 | Appease Estate | Satisfaction `< 45%` | `50%` | `< 25%` at min tax if mod taxes |
| 6 | Integrate Province | Conquered | Integrated | Cap `10` seats |
| 7 | Increase Control | `max − ctrl ≥ 10%` | Max reached | Cap `1` *(country)* |
| 8 | Settle Tribesmen | `≥ 1,000` | `< 500` | Omitted for nomads |
| 9 | Promote Culture | Non-core | Core / `95%` | Cap `1` seat |
| 10 | Promote Religion | Below target | `95%` | Cap `2` seats |
| 11 | Reduce War Exhaustion | `3` war / `6` peace | `< 2` | Rush `8` |
| 12 | Reduce Inflation | `≥ 2%` | `1%` | 1-yr stall rest |
| 13–17 | Concerns / Institutions / Urban / Dip / Develop | Available | — | Develop cap `10` |

<ZoomShot src="/screenshots/cabinet_english.jpg" alt="Cabinet" caption="Cabinet" />

::: tip Technical Reference
Exact conditions, formulas, thresholds, and edge cases: [Default 17-Action Cabinet Table & Cooldowns](/reference/conditions-and-formulas#optional-systems) · [Diagnostics & Troubleshooting](/reference/troubleshooting) · [Compatibility & API (v6)](/reference/api-and-compatibility)
:::

## 15. Cabinet (off by default)

With “Cabinet Work” (off) on the page “Cabinet” switched on, the mod gives the cabinet its work. While it is off, “Who decides while the mod does not” offers “Game” (its “Cabinet” automation) or “By hand”.

- With the mod, this page holds the seats and the priorities. For each seat you choose “Mod” (it follows the priorities), “Only this task” (one task of your choice) or “Excluded” (left alone). If you change the work of a “Mod” seat, the mod decides it again by the priorities at the start of the next month. Work that is not among the priorities is stopped, including work with a fixed term; set the seat to “Excluded” to keep it. No member is ever replaced. Only 12 seats can be delegated. Later seats remain manual.
- Priorities: up to 20 of the game's 81 cabinet actions, in your order. Once a month the tasks are filled from the top; one that is not needed now leaves its seat to the next. Actions your country cannot use yet can be chosen in advance. For many of them you can change when they start and stop, the number of seats and “Places” (which places come first), and you can choose the culture to assimilate into and the religion to spread. Encourage Migration sends people either to the Town nearest to the 30 thousand a City needs, one Town after another (“Towns close to a City first”; a Town that got there, hardly grew in a year or can no longer become a City rests for 5 years), or to where the room in population capacity and Control is largest (“Most room for people first”).
- Recommended order, with when each starts and stops. Soon done, but not mended without a seat: Strengthen Government (Government Power below 52, until 56; tribes 36 and 44); Stabilize Country (Stability below 0, until 2); Recovery Effort (a location at −10% Prosperity or lower, until 0); Rebel Crackdown (rebels at 50%, until 40%); Appease Estate (satisfaction below 45%, until 50%). Long work that does not move without a seat: Integrate Province (conquered provinces); Increase Province Control; Settle Tribesmen (from 1,000 tribesmen in a province, until fewer than 500); Assimilate Pops into our Culture; Convert Province. What comes by itself in time: Reduce War Exhaustion (from 3 at war or 6 in peace, until below 2); Reduce Inflation (from 2%, until 1%); Alleviate Concerns; Foster Institutions. Last: Encourage Urbanization; Diplomatic Endeavors; Develop Province (your locations to grow first, then the best provinces).
- Sharing the seats: every task with something to do gets one seat, in order, before any gets a second one (“One seat for each work first”, on). On the first of each month all tasks are looked at anew. When a higher task has something to do, it takes an idle member first, then a second seat, then the seat of the lowest task. What was reached stays, but a conversion cannot begin again past 95%. Past its “Urgent at” value (Government Power 30, tribes 20; War Exhaustion 8; Stability −25) a task takes a seat before the order.
- Strengthen Government, Stabilize Country, Rebel Crackdown, Reduce War Exhaustion and Reduce Inflation rest for a year when a year with a seat did not help. They do not rest past the urgent value or while the rebels are at 75% or more.
- Increase Province Control: the seat goes to a province whose Control is at least 10 points (“Room to rise”) below its own Maximum Control and would not get there by itself within a year. At the maximum the seat is given back; “Keep the seat” leaves it there.
- Appease Estate: while the mod sets the tax rates, only an estate that even the lowest tax does not bring to 25% satisfaction gets a seat. “Only this task” does not follow this rule.
- “How far”: assimilation goes on until the place becomes a core or up to a share you choose, conversion up to a share (95%). Both can be set from 50% to 100%.
- A task goes to the member who is best at the ability it uses; personal Cabinet Efficiency counts too.
- Assimilation and conversion leave out a province with an excluded location, and stop if you exclude one later. Other work stops when the locations you leave to the mod in that province or area no longer need it (work with a fixed term runs to its end). A province where the share hardly moves in a year rests for 5 years. Nobody is sent away from a province with a location to grow or an excluded one.
- “Filling Empty Seats” (on): a seat without a member gets the best available character (traits count too; generals and admirals keep their posts). If nobody can serve, a courtier is hired, at most one a month, while you have 30 Political Influence or more. “Prefer Crown characters” (off) compares eligible Crown characters first.
- Older saves: a cabinet order you never changed becomes the new recommended order; one you changed stays, with 10 more places to fill.
