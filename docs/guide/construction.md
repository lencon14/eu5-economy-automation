# Buildings, New Construction & RGOs

<div class="ea-glance"><span class="ea-badge is-on">Expansion &amp; New: ON</span><span class="ea-badge is-on">R.G.O.: ON</span><span class="ea-badge is-off">R.G.O. Enhancement: OFF</span><span class="ea-badge is-off">Bridges: OFF</span><span class="ea-badge is-cadence">Up to 50 starts / month</span></div>

<FlowChart kind="buildings" />

### At a Glance: Building Gates, Roads, Urbanization & Canals

| Feature | Exact Threshold / Formula | Cap / Limit |
| --- | --- | --- |
| **Building Expansion** | Profitable, full staff, `≥ 3m` record, full-profit payback `≥ price` | `6/mkt`, `1/loc`, `50/mo` |
| **Workers & Promotion** | `unemployed + promotions_within(24 mo) ≥ staffing` | `0` = unemployed today only |
| **Pipeline Saturation** | `max(0.4, scale / (scale + queued))` (`scale ≥ 3`) | Rank-only soft curve |
| **New Buildings (proven)** | Same market, highest control first (`ctrl wt > 0`) | Up to `3` other locations |
| **First Building in Market** | Another market with `0` owned, short output, `0.5×` value | `1/type`, `3/mo`, `3m` cooldown |
| **Roads** | `MA < 75%`, profit `≥ 0.5`, edge cost `16 / 18.3 / 21.3 / 32`, gain `≥ 1` | `1/mo`, no strait crossings |
| **Town / City / Megalopolis** | Pop `30k` / `400k`; cash gate `1,200 / 4,400 / 16,000d` (10y) | No Town `< 30k` for new Towns |
| **Canals / Wharfs / Bridges** | Canal: City `dev ≥ 20`; Wharf: coastal Town; `control ≥ 30%` | `1/mo`; Bridges default OFF |

<FlowChart kind="urban" />

<ZoomShot src="/screenshots/buildings_english.jpg" alt="Buildings page" caption="Buildings page" />

::: tip Technical Reference
Exact conditions, formulas, thresholds, and edge cases: [Building Gates, Ranking Formula & Extra Construction](/reference/conditions-and-formulas#buildings) · [Diagnostics & Troubleshooting](/reference/troubleshooting) · [Compatibility & API (v5)](/reference/api-and-compatibility)
:::

## 3. Expanding buildings

### Candidates

your producing buildings that are profitable, fully staffed, below their maximum level, with no construction underway and three months of profit records. The game's auto-expand mark on a building changes nothing here, except with “Marked” of the next paragraph.

### Only what you marked

with “What to build” on “Marked” (page “Buildings”, “Conditions to Build”; “All” at first), the mod starts only the buildings and R.G.O.s you set to auto-expand in the game, within the gold to keep, workers and the month's budget. They need no profit; payback and starts per market are not checked. The marks are read at the reviews only while “Marked” is chosen, and building starts with the review after that. Nothing else is built: no unmarked expansions or new buildings, no control, markets, roads, urbanization, upgrades, canals and wharfs, public buildings or demolition. The accounts of section 7 save nothing, and what they held is free again. Marked R.G.O.s are then built by the mod even while “R.G.O. Expansion” is off, and a rural location to grow first does not wait to become a Town. Production methods, trade, tariffs, orders, closing and reopening, the Treasury steps and automatic Urban Rights keep working as set. The game may warn that its own auto-expand is turned off: leave it off. Going back to “All” gives every step back its own setting, and the marks then count for nothing.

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
- <strong>Roads</strong>: one road a month, and none while a road the mod started is still being built. Candidates are locations with market access below 75%, at least 0.5 profit from your buildings, and a neighbouring location of yours with higher market access (never one across a strait). They are ranked by how much a road to that neighbour improves the lower Proximity of the two (higher − 16 − lower; more than 16 is taken off on hills, wetlands, plateaus and in mountains; not built below 1) × the tax base of the lower one ÷ the distance. A road is built, and saved for, only when its expected price comes back within “Investments in Control: payback (years)”, counted as for Bailiffs (section 5). A road waits while its market is short of lumber, masonry or sand, and where steel is missing or short, the next lower kind of road is built instead of a railroad. The money comes from the road account (section 7), and the estimate is corrected with the amounts actually paid. Without an account, only with 100 ducats or more above the gold to keep.
- <strong>Upgrades</strong>: one upgrade a month to the next type, highest level first, if the price fits above the gold to keep and within the construction budget share and what remains of the month's budget, and the next type's materials are not short. Not valued by profit. Types set to “Excluded” are not upgraded. Defensive Buildings (Stockade to Castle and on) are upgraded only while “War Preparation” is on: they earn nothing and cost upkeep.
- <strong>Public buildings</strong> (buildings without profit): only the types set to “Allowed” or “Priority” under “By Type”, new or expanded where the game allows it, up to “Per month” (1; 0–10). “Priority” types are considered before profitable buildings; “Allowed” types use the funds that remain. They share the overall construction limit and budget, and none start while the monthly balance is negative or there are loans. The maintenance of a started public building is deducted from the monthly margin until it is finished. Council Halls set to “Allowed” or “Priority” are judged as control investments (section 5) and count toward this limit. Not valued by profit.
- <strong>Monasteries</strong>: builds Orthodox Monasteries and Miaphysite Monasteries (paid in Religious Influence, not gold), one at a time. Only when there is enough for the price plus “Religious Influence to keep”. Counts toward “Per month” of “Public Buildings”.
- <strong>Town and City Upgrades</strong>: one location at a time, one step (Rural Settlement → Town → City; the capital as a City at the Market Center → Megalopolis). Points for market access, Proximity, a river, a Natural Harbor, flat land and a Town that can become a City; the R.G.O. profit lost counts against. The province's food counts in the points; it never urbanizes when the market's food would go into deficit. A new Town is founded only while none of your Towns is below 30 thousand people, and only while its Province has fewer than one Town or City per five Locations (rounded up; twice as many if its Locations average 40 thousand people or more, none if they average below 10 thousand). A Town becomes a City at 30 thousand people, a City a Megalopolis at 400 thousand. Locations with gold, silver, iron, lumber, wool, spices or mercury, mountains, low control, and food R.G.O.s by a river are not urbanized, nor (except the location to grow first) Rural Settlements with a Bailiff or with a profitable building a Town would lose. The money comes from the urbanization account (section 7). The treasury apart from the gold to keep and the accounts, plus the urbanization account, must also hold 1,200 for a Town, 4,400 for a City or 16,000 for a Megalopolis while that step was not paid for in the last 10 years (or twice its last cost, if that is more), and otherwise 1.5 times its last cost (the account saves what is missing), so that a cost above the account does not take the gold to keep.
- <strong>Canals and Wharfs</strong>: one a month: a Pound Lock Canal in a City with development 20 or more by a river, a lake or the coast, and a Wharf in a coastal Town, closest to the capital and with the best market access first (wharfs also by harbor quality). Only with 30% local control and a price within the construction budget share. Bridges are off by default; with “Bridges” chosen (page “Buildings”, “Canals and Wharfs”), they are also built at locations on a river with a road.
