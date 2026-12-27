# Economy Automation: specification

<div class="ea-glance"><span class="ea-badge is-on">Production Methods: ON</span><span class="ea-badge is-cadence">Weekly PM check</span><span class="ea-badge is-cadence">Daily review (days 1–20)</span><span class="ea-badge is-cadence">Monthly full review</span></div>

<FlowChart kind="loop" />

### At a Glance: Cadence & Production Methods

| System / Rule | Frequency / Threshold | Notes |
| --- | --- | --- |
| **Monthly full review** | 1st of every month | Runs all enabled modules; switches off matching vanilla automation |
| **Daily extra review** | Days 1–20 (`bp_api_cadence_mode = 1`) | Ordinary profitable buildings only; requires `treasury > keep + typical cost` |
| **Production Method scan** | Every 7 days + on enable | Per slot; runs during debt and war |
| **PM switch threshold** | `> max(0.02, 10% × max(|best|, |current|))` | Includes `0`-profit buildings and vanilla-locked methods |
| **PM input shortage gate** | Shortage `> 5%` AND stockpile `< 12 mo` | Stalled buildings may bypass to non-exhausted short inputs |
| **6-table ramp throttle** | Short in any of last 6 monthly tables | Max 1 switch first interval, then capped by spare supply |

<FlowChart kind="pm" />

::: tip Technical Reference
Exact conditions, formulas, thresholds, and edge cases: [Cadence & Production Methods](/reference/conditions-and-formulas#cadence) · [Diagnostics & Troubleshooting](/reference/troubleshooting) · [Compatibility & API (v5)](/reference/api-and-compatibility)
:::

What the mod looks at and when, how it decides and what it does. What each item of the settings window means, and what changes when you change it.

## 1. When it runs and what it does

- It runs only while “Build and improve automatically” is on in the settings window: a full review once a month and, by default, building reviews between months too (next item). When it is off, the mod starts nothing; it only finishes giving back what it took (section 12).
- “Construction Review” adds reviews between months; Daily is the default (Monthly: none; On completion: after a construction finishes; Daily: whenever the previous reading is done). These extra reviews only reconsider ordinary profitable buildings, through day 20, within the same monthly budget and limits. They run only while the treasury is above the gold to keep plus a typical construction cost and what remains of the monthly budget is at least a typical construction cost. R.G.O.s and long-term projects stay monthly; production methods are reviewed every week (section 2). Takes effect from the next month.
- At each monthly review, it switches off the game's “Buildings” and “Auto-Expand Buildings” automation. It also switches off “R.G.O.” and “Auto-Expand R.G.O.” while “R.G.O. Expansion” is on, “Production Methods” while the mod's own production methods are on, and “Close and Open Buildings”, “Subsidize Buildings”, “Balance” (with Automated Minting and the automatic tax rate per estate), “Credit Management”, “Tariffs”, “Cabinet” (and “Cabinet Members” while “Filling Empty Seats” is on) and “Navy construction” while the matching steps of sections 9, 15 and 16 are on (if you switch them on again, it switches them off the next month). Changing a setting does this at once: what the mod now runs is switched off, and what it no longer runs is switched back on, only if the mod itself switched it off. While “What to build” is on “Marked”, it switches off “Auto-Expand R.G.O.” and “R.G.O.” whatever “R.G.O. Expansion” is set to.
- It carries out the steps that are on: production methods, expansion and new buildings, investment in control, new markets and market relocation, and the extra steps you switched on (first buildings in a market, R.G.O.s, R.G.O. enhancement buildings, roads, upgrades, public buildings, monasteries, urbanization, canals and wharfs, tariffs, trade orders, trade in your markets, closing and reopening, subsidies, demolition, finances, credit, cabinet, Maritime Presence, Urban Rights).
- All construction uses the game's own construction; price, time and building materials follow the game's rules.
- With a loan and during war, starts are limited by the rules of section 7. Production methods are still changed.

## 2. Production methods

- For each of your working buildings, the profit of every available production method is read with the game's own function.
- Every week, if the most profitable method earns more than the current one by over 10% of the larger of the two profits (at least 0.02), the building switches to it. There is no monthly limit per type or market. A building whose current method earns 0 is checked too, and switches if a method earns something.
- Buildings with 2 or more method slots are checked slot by slot; a switch changes only that slot. Buildings whose method is locked in the game are switched too; leave out a type with “Methods” under “By Type”, a location with “Excluded Locations”. Your buildings on another country's land are switched too; those can be excluded by type only.
- Waiting for inputs: a method that uses an input short in the market (shortage above 5% and market stockpile below 12 months' worth), which the current method does not use, is left out, and the best of the other methods is taken. Only a building that stands still for lack of an input, and has no better method, may also take one whose input is short but not gone. While the market has no shortage table yet (just after loading), switches wait. The table is made once a month.
- Switching speed: buildings switching to an input that was short in the last 6 tables are limited, per market and good, to 1 between two tables at first, and after that to as many as the spare supply can cover. This keeps many buildings from moving to the same input at once and creating a new shortage.

## 14. What it does not do

::: info
- Removing buildings, except while “Demolish Levels That No Longer Fit” is on (section 9).
- Changing the areas of patrols you made, or commanding fleets you have not delegated (section 16).
- Trade in markets where you have no Trade Capacity (section 9; Trade Orders only import construction materials, and export if you choose so).
- Calming rebellions (satisfaction, integration, conversion), beyond the cabinet tasks you choose (section 15).
:::
