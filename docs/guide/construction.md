---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-construction"
chapterGroup: "Specification"
chapterCode: "03"
chapterLead: "Expansions, proven new buildings, RGOs, roads, upgrades, urbanization, canals and wharfs."
glanceKey: "construction"
---

# Buildings, New Construction & RGOs

<FlowChart kind="buildings" />

### At a Glance: Building Gates, Roads, Urbanization & Canals

| Feature | Exact Threshold / Formula | Cap / Limit |
| --- | --- | --- |
| **Building Expansion** | Profitable, full staff, `≥ 3m` record, full-profit payback `≥ price` | `6/mkt`, `1/loc`, `50/mo` |
| **Workers & Promotion** | `unemployed + promotions_within(24 mo) ≥ staffing` | `0` = unemployed today only |
| **Pipeline Saturation** | `max(0.4, scale / (scale + queued))` (`scale ≥ 3`) | Rank-only soft curve |
| **New Buildings (proven)** | Same market, highest control first (`ctrl wt > 0`) | Up to `3` other locations |
| **First Building in Market** | Another market with `0` owned, short output, `0.5×` value | `1/type`, `3/mo`, `3m` cooldown |
| **Roads (3 modes)** | Standard (`MA < 75%`, profit `≥ 0.5`, live speeds, gain `≥ 1`); Best Routes / Whole Mesh ignore payback | Std `1` at a time; others `1–50/mo` (def. `5`) |
| **Town / City / Megalopolis** | Pop `5k` / `30k` / `400k`; save `700 / 2,500 / 8,800d`; cash `1,200 / 4,400 / 16,000d` (`1.1×`) | `1/mo`; `1–4` concurrent (`1`/prov.) |
| **Canals / Wharfs / Bridges** | Canal: City `dev ≥ 20`; Wharf: coastal Town; `control ≥ 30%`; staffed priority | `1/mo`; Bridges default OFF |

<FlowChart kind="urban" />

<ZoomShot src="/screenshots/buildings_english.jpg" alt="Buildings page" caption="Buildings page" />

<ZoomShot src="/screenshots/rgo_english.jpg" alt="R.G.O." caption="R.G.O." />

::: tip Technical Reference
Exact conditions, formulas, thresholds, and edge cases: [Building Gates, Ranking Formula & Extra Construction](/reference/conditions-and-formulas#buildings) · [Diagnostics & Troubleshooting](/reference/troubleshooting) · [Compatibility & API (v6)](/reference/api-and-compatibility)
:::

## 3. Expanding buildings

### Candidates

your producing buildings that are profitable, fully staffed, below their maximum level, with no construction underway and three months of profit records. The game's auto-expand mark on a building changes nothing here, except with “Marked” of the next paragraph.

### Only what you marked

with “What to build” on “Marked” (page “Buildings”, “Conditions to Build”; “All” at first), the mod starts only the buildings and R.G.O.s you set to auto-expand in the game, within the gold to keep, workers and the month's budget. They need no profit; payback and starts per market are not checked. The marks are read at the reviews only while “Marked” is chosen, and building starts with the review after that. Nothing else is built: no unmarked expansions or new buildings, no control, markets, roads, urbanization, upgrades, canals and wharfs, public buildings or demolition. All except the court account in section 7 stop saving and release their balances. Marked R.G.O.s are then built by the mod even while “R.G.O. Expansion” is off, and a rural location to grow first does not wait to become a Town. Production methods, trade, tariffs, orders, closing and reopening, the Treasury steps and automatic Urban Rights keep working as set. The game may warn that its own auto-expand is turned off: leave it off. Going back to “All” gives every step back its own setting, and the marks then count for nothing.

### Value

*(expected gain per month)*

the building's profit. If the profit fell over the last three months, it is reduced by that fall.

<strong>A level is started only if all of these hold</strong>:

- The game allows the construction (maximum level, treasury and the game's other checks). The location's maximum level for that type still has room, counting construction underway.
- “Respect building limit” (off by default): no new levels beyond the location's Supported Building Levels, counting construction underway. Existing excess buildings are not removed; upgrades replacing a level and non-building investments work as before.
- Payback: the value summed over “Longest payback (months)” reaches the price. The value is the whole profit, not discounted by “Value of Profit outside the Treasury”. The configured period is the base; the automatic extension is described in section 7.
- Inputs: at least one production method of the building has all its inputs in sufficient supply in the market, and none of your working buildings of that type in the same market stands without profit for lack of inputs. Buildings started under “Marked” are not checked for this.
- Building materials: a building waits only when a material is short in the market and its stockpile could not be read. With a stockpile reading it goes ahead (construction draws on the stockpile).
- Workers: the unemployed of the location, plus those promoted within “Months allowed for promotion”, fill the new level.
- Budget: the price fits above the gold to keep and within what remains of this month's budget (section 7).
- Counts: at most the configured starts per market, 1 per location, and 50 a month in all.
- Place: the location is still yours and not on a war front (section 7).

### Order

candidates that pass are started in the order of value per 1 ducat of price, multiplied by:

- Part reaching the treasury: rank × (share reaching the treasury + share of the rest × “Value of Profit outside the Treasury”). The part reaching the treasury is profit × control × the location's rate.
- Control: rank × control, weighted by “Value of Control”.
- Shortage: rank × (1 + “Value of relieving shortages” × the shortage share of the good it makes).
- Employment: rank × (1 + “Value of employment” × the share of unemployed who could work there; the highest among this month's candidates counts as full).
- “Material and stock balance” (off by default): favors profitable projects that supply construction materials under pressure, and lowers the rank of goods already overstocked or of buildings needing expensive scarce inputs. Payback, workers and budget checks do not change.
- Location to grow first (section 10): rank × 1.5.
- At war, or while “War Preparation” is on: rank × 1.5 for buildings that make goods your units use and the market lacks.
- Projects already queued in the same market lower the rank of similar ones (never below 40%), and buildings that would take scarce workers rank lower. The checks do not change.
- Types set to “First” come before the others. Types set to “Excluded”, and buildings excluded one by one, are not candidates.

## 4. New buildings

### Proven types

*(“New Buildings”, on by default)*

a profitable, fully staffed building with three months of records in a market is taken as proof that its type pays in that market, also when it cannot be expanded (at its maximum level, or expanding switched off for its type or for that building). The same type becomes a candidate in up to three other locations of yours in the same market that have the workers. Its value is that building's real profit per 1 level, at most what the game expects in the new location; the checks and order are those of expansion. When “Value of Control” is not 0%, locations with higher control are searched first.

### First building in a market

*(“First Building in a Market”, on by default)*

a type proven in one market becomes a candidate to be built as your first 1 of that type in another market where you have no building of that type (other countries' buildings may be there). Only when, with the production method of the proven building, its output is short in that market and its inputs are sufficient. 1 place per type, at most 3 a month. The value is half the proven profit per 1 level (up to what the game expects in the new location); the checks are those of expansion. In that market, no further first building of the same type is built until 3 months after this one is finished; other types do not wait.

## 8. Extra construction steps (on by default, except R.G.O. enhancement buildings, bridges and allowing public buildings)

- <strong>R.G.O. Expansion</strong> (on; “What to expand” is “Upstream only” or “Growth and food”): Upstream only expands your R.G.O.s that produce an input your buildings lack in the market, where they are full and peasants are unemployed. Growth and food also considers profitable R.G.O.s and food shortages. Eligible expansions compete with buildings for the same monthly budget, workers and construction slots. The part reaching the treasury is the income per level the game shows, and the rest of the profit counts at “Value of Profit outside the Treasury” in the order; whether it pays back is judged on the whole profit. When it is off, the mod starts no R.G.O. and leaves the game's two R.G.O. automation settings as you set them; the game then expands R.G.O.s if they are on. With “What to build” on “Marked”, see section 3.
- <strong>R.G.O. Enhancement Buildings</strong> (off): dedicated investments such as Lumbermills, valued by the real output of the R.G.O., full workers, upkeep, supply and construction delay. Same budget and ranking as other buildings; independent of “R.G.O. Expansion”.
- <strong>Roads · Standard</strong>: one road at a time; while a road the mod started is being built, the next one is chosen and saved for. Candidates are locations with market access below 75%, at least 0.5 profit from your buildings, and a neighbouring location of yours with higher market access (never one across a strait). They are ranked by how much a road to that neighbour improves the lower Proximity of the two (using current terrain, road type and propagation speed, with a minimum gain of 1) × the tax base of the lower one ÷ the distance. A road is built, and saved for, only when its expected price comes back within “Investments in Control: payback (years)”, counted as for Bailiffs (section 5). A road waits while its market is short of lumber, masonry or sand, and where steel is missing or short, the next lower kind of road is built instead of a railroad. The money comes from the road account (section 7), and the estimate is corrected with the amounts actually paid. Without an account, only with 100 ducats or more above the gold to keep. <strong>Best Routes</strong> Lays every road on the routes that give the best Proximity from the capital, governors and other sources, and the best Market Access from the market centers, whether or not a road is worth its cost. <strong>Whole Mesh</strong> Lays the “Best Routes” first, then a road between every other pair of your neighbouring locations. The last two modes ignore payback. The monthly limit defaults to 5 sections and can be set from 1 to 50. Replacement of older roads can be disabled.
- <strong>Upgrades</strong>: one upgrade a month to the next type, highest level first, if the price fits above the gold to keep and within the construction budget share and what remains of the month's budget, and the next type's materials are not short. Not valued by profit. Types set to “Excluded” are not upgraded. Defensive Buildings (Stockade to Castle and on) are upgraded only while “War Preparation” is on: they earn nothing and cost upkeep.
- <strong>Public buildings</strong> Allowed and Priority types share a monthly limit of 0–10 starts (default 1), including councils paid from the control account. Priority goes before profit projects. Other permits use remaining funds. Education, food, health and faith accounts can start their own types without individual permission even at 0. Excluding a type blocks these too. All share the total cap, workers and funds, including upkeep committed to unfinished projects. <strong>Build for manpower</strong> (off by default) Automatic uses tax base and estimated manpower costs, even with no regulars. Set the investment factor to 1× for the game's reference or 0× to cover the current army only. Setting a troop count replaces this reference. Construction is considered after two months of shortage, subject to workers, supplies, exclusions and budget. Recruitment remains yours.
- <strong>Monasteries</strong>: builds Orthodox Monasteries and Miaphysite Monasteries (paid in Religious Influence, not gold), one at a time. Only when there is enough for the price plus “Religious Influence to keep”. Counts toward “Per month” of “Public Buildings”.
- <strong>Town and City Upgrades</strong>: raises a location by one step (Rural Settlement → Town → City; the capital as a City at the Market Center → Megalopolis). At most one is started a month; one can be under way, plus one per 100 locations you own (at most four), and one per Province. A Town becomes a City at 30 thousand people, a City a Megalopolis at 400 thousand, but only once no Town can become a City or none could begin for a year. The order for Towns: the number of building levels the place has room for (people, development, market access), less the gold a month that goes with the change (the R.G.O. levels a Town has no room for, and the buildings only rural places have; 1 ducat counts as 1 level), plus a river and a Natural Harbor; places whose Province would then lack food come after the others. The order for Cities: market access, places below 65% after the others. A Province gets at most one Town or City per five Locations (rounded up; twice as many if its Locations average 40 thousand people or more, none if they average below 10 thousand). The market's food must cover what is lost, by its average of the last 12 months, and its stock must last 24 months. Places whose market has the glass, masonry and lumber come first; then those with at least half of them, then the rest. A market short of them gets one at a time. An upgrade that has stood still for 6 months, or takes twice its time, no longer counts among those under way. Except for the location to grow first, these stay rural: Rural Settlements with gold, silver, horses or iron; those with a Bailiff; those where a Town would have room for less than one building level; those that would lose at least as much as they bring; and those whose raw good the market lacks, or would lack with a Town there (only goods that constructions, buildings, roads or units use; a stock that lasts 12 months is enough). The page “Urbanization” says for each place what it waits for or why it stays. The place whose turn is near gets no new buildings until then (for at most 24 months). The location to grow first comes before all others and may go one over the limit. The money comes from the accounts for Towns and for Cities (section 7), so the savings never mix; when only one more may start, it goes to the account that did not start the last one. A Town is started with 700 saved, a City with 2,500 and a Megalopolis with 8,800, or with 1.1 times what that step last cost; with less where the game already allows the step at a lower price. The treasury apart from the gold to keep and the other accounts must also hold 1,200, 4,400 or 16,000 (or 1.1 times the last cost; the account saves what is missing), so that a cost above the account does not take the gold to keep.
- <strong>Canals and Wharfs</strong>: one a month: a Pound Lock Canal in a City with development 20 or more by a river, a lake or the coast, and a Wharf in a coastal Town, closest to the capital and with the best market access first (wharfs also by harbor quality). Only with 30% local control and a price within the construction budget share. Bridges are off by default; with “Bridges” chosen (page “Buildings”, “Canals and Wharfs”), they are also built at locations on a river with a road. This is the usual order. Projects take priority if expected staffing and shorter routes yield enough additional tax base to cover construction and upkeep. If the first choice has no workers in prospect, another staffed option comes first. Your focus locations keep their priority.
