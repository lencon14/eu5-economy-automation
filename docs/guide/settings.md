---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-settings"
chapterGroup: "Guide"
chapterCode: "06"
chapterLead: "Overview page of the settings window"
---

# Settings Window & Lists

<ShotShowcase spec-lang="english" :tabs='[{"id": "overview", "label": "Overview", "caption": "Overview", "file": "overview_english.jpg"}, {"id": "buildings", "label": "Buildings", "caption": "Buildings", "file": "buildings_english.jpg"}, {"id": "rgo", "label": "R.G.O.", "caption": "R.G.O.", "file": "rgo_english.jpg"}, {"id": "urban", "label": "Urbanization", "caption": "Urbanization", "file": "urban_english.jpg"}, {"id": "balance", "label": "Balance", "caption": "Balance", "file": "balance_english.jpg"}, {"id": "trade", "label": "Trade", "caption": "Trade", "file": "trade_english.jpg"}, {"id": "cabinet", "label": "Cabinet", "caption": "Cabinet", "file": "cabinet_english.jpg"}, {"id": "navy", "label": "Maritime Presence", "caption": "Maritime Presence", "file": "navy_english.jpg"}, {"id": "places", "label": "Places", "caption": "Places", "file": "places_english.jpg"}]' />

<TemplateCards />

### At a Glance: Core Defaults & Adjustable Ranges

| Setting | Default (Growth) | Range | Template: Balanced / Cautious |
| --- | --- | --- | --- |
| **Longest payback (months)** | `60` | `12–240` (step `12`) | `48` / `36` |
| **Ducats to keep (months)** | `1` | `0–24` | `2` / `3` |
| **Minimum gold floor** | `50` | `50–10,000` | `50` / `50` |
| **Construction budget share** | `10%` | `5–50%` (step `5%`) | `10%` / `5%` |
| **Roads / Markets / Urban / Control** | `6% / 10% / 10% / 4%` | `0–50%` (`1%` to `10%`, then `5%`) | `5/7/7/3%` / `3/5/5/2%` |
| **Non-treasury profit weight** | `100%` | `0–100%` (step `10%`) | `70%` / `30%` |
| **Education / Food / Health / Faith** | `5%` each | `0–30%` (step `5%`) | Edu `10%` / `5%` (rest `5%`) |
| **Cap on all account shares** | `60%` | `30–90%` (step `5%`) | `60%` / `60%` |
| **Starts per market / month** | `6` | `1–20` | `6` / `6` |
| **Months allowed for promotion** | `24` | `0–120` (step `6`) | `24` / `24` |
| **Control payback (years)** | `20` | `5–100` (step `5`) | `20` / `20` |
| **Public buildings / month** | `1` | `0–10` | `1` / `1` |

::: tip Technical Reference
Exact conditions, formulas, thresholds, and edge cases: [Exact Thresholds, Defaults & Diagnostics](/reference/conditions-and-formulas#cadence) · [Diagnostics & Troubleshooting](/reference/troubleshooting) · [Compatibility & API (v6)](/reference/api-and-compatibility)
:::

## 12. The settings window

Opened from the country panel: Content tab (book icon) → “Decisions” → “Economy Automation: settings”. With the separate mod Court Automation in the game, it is opened with “Economy and Court Automation: settings”, and the same window has the page “Court” too. It hides while the game's menu is open and comes back when the menu is closed.

- The gear at the top left, “Build and improve automatically” (off), turns the whole mod on or off. A line says whether it is running and whether debt holds construction back; while only marked ones are built, it also says how many marks were last read.
- Each page has its items on the left and “Explanation” on the right. A gold gear means the item is left to the mod; press it to switch the item on or off. The label beside it says who does the work now (the mod or the game). Press an item to see its explanation, its settings and what is left out of it on the right. The gear in a page's name is gold when the mod does work of that page.
- “Use the recommended settings” puts the switches and numbers back to the recommended values and ends all fleet delegations. The settings by type, by building and by good, who decides each cabinet seat, and the places (locations to grow and their conditions, excluded locations and markets, the sea provinces marked “First” or “Excluded”) stay. The game's automation is switched off for work the mod now does, and given back for work it no longer does. “Restore game automation” appears only when some game automation switched off by a previous version is still off.
- Switching the mod off gives back what it took: the game's automation it switched off, the markets, the export tariffs, the closed buildings and its subsidies. “Delegate” stays set for each fleet, and the mod goes on with them when you switch it on again.
- Settings of saves that already used an earlier version do not change, except: “Borrow when the Treasury falls below” goes from 50 to “Automatic”, your own trade orders are left to the mod too where “Trade Orders” is on, and Governors are no longer built. “Market Relocation” starts with the value “New Markets” had. The share “Base” becomes “Roads”, “Markets”, “Urbanization” and “Control”; if you had changed it, the page “Balance” says once how it was divided.

In brackets below: the recommended value and the range you can set with −/+.

### Overview

- “State Now”: one line per item with who does it now and what was started this month; press a line to open its page. “Construction Now”: while debt stops or limits construction, the reason and when it goes back to normal.
- “Template”: Growth (payback 60 months, keep 1 month, construction budget share 10%, roads 6%, markets 10%, urbanization 10%, control 4%, Value of Profit outside the Treasury 100%), Balanced (48, 2, 10%, 5%, 7%, 7%, 3%, 70%), Cautious (36, 3, 5%, 3%, 5%, 5%, 2%, 30%). Pressing one fills in these 8 numbers and the shares for education (5%, 10%, 5%), food, health and faith (5% each), 12 numbers in all, and the card where all of them match is marked “In use”. When they differ from every template, “Custom” is shown. The recommended values are those of Growth.
- “Custom 1” to “Custom 3”: “Save” records the current settings in a slot and “Load” brings them back (kept in the save). Recorded: the switches and numbers, the location to grow first, the locations to grow and their conditions, the excluded locations and markets, the sea provinces marked “First” or “Excluded”, and the type and goods lists (older slots still load, and settings they do not hold stay as they are). Not recorded: the buildings excluded one by one, who decides each cabinet seat, the culture and religion chosen for the cabinet, and which fleets are delegated.
- “Export” writes a slot outside the save (the game's pin_collections.txt), and “Import” reads it into a slot, even from another save. Exported: the numbers, switches and the type and goods lists. Not exported: the places (the location to grow first, the locations to grow, the location and kind of a range condition, the excluded locations and markets, the sea provinces marked “First” or “Excluded”) and the slot's name; loading keeps your current places. A slot marked “(no lists)” (from an older version) keeps your current lists; “(no type lists)” (written with other building types) loads only the goods lists. What was exported stays there even after the mod is removed; it does no harm.
- “Results”: constructions started and ducats spent so far this month (of which R.G.O. expansions and roads). Below it, the starts by hand (public projects, control, upgrades, urbanizations, markets, canals, wharfs and bridges). Then the ducats spent on construction in the last 12 months, split into profitable buildings and the rest, and how much those profitable buildings were expected to add per month to their profit and to the Tax Base when they were started (estimates, not what they have earned; switching the mod off starts the count again).

### Buildings

*(off stops only that item; the lists on the right are in section 13)*

- “Expansion” always runs (section 3). “New Buildings” and “First Building in a Market” (on): section 4. “Upgrades” (on): section 8.
- “Investment in Control” (on) with its “Investments in Control: payback (years)” (20; 5–100, steps of 5): section 5. Control projects, standard roads and moving markets must pay back within this time. New markets can use the full time when already funded, or half when saving up. The other road modes ignore payback.
- “Canals and Wharfs” (on) with “Bridges” (off), “Monasteries” (on) with “Religious Influence to keep” (0; 0–1000, steps of 10), and “Per month” of “Public Buildings” (1; 0–10): section 8.
- “Production Methods” (on): section 2. “Close and Reopen”, “Subsidies” and “Demolish Levels That No Longer Fit” (on): section 9.
- “Conditions to Build”: “What to build” (All; Marked): section 3. “Construction Review” (Daily; Monthly, When work ends): section 1. Also reviews when building work ends, including cancellation.
- “Longest payback (months)” (60; 12–240, steps of 12): longer also builds buildings that take longer to pay back. The automatic extension is in section 7.
- “Starts per market and month” (6; 1–20): expansions, new buildings, public buildings, R.G.O.s and upgrades count.
- “Months allowed for promotion” (24; 0–120, steps of 6): longer also builds where the unemployed are not yet enough. 0 counts only today's unemployed.
- “Respect building limit” (off): section 3.
- “Order of Candidates”: the weights below decide which of the candidates that pass comes first; for ordinary buildings, payback and safety checks are not changed.
- “Value of Profit outside the Treasury” (100%; 0–100%): 100% ranks by the whole building profit, 0% only by the income that reaches the treasury. For ordinary buildings, R.G.O.s and investment in control it affects only the order; payback is judged on the whole value (section 3). For R.G.O. enhancement buildings it applies to the value itself.
- “Value of Control” (70%; 0–100%): 100% ranks by value × control, 0% ignores control.
- “Value of relieving shortages” (0%; 0–100%), “Value of employment” (0%; 0–100%), “Material and stock balance” (off): section 3.

### R.G.O.

- “What to expand” of “R.G.O. Expansion” (on) (Upstream only; Growth and food), and “R.G.O. Enhancement Buildings” (off): section 8.
- “By Raw Good”: with the gear of a raw good off, the mod does not expand its R.G.O.s.

### Urbanization

- Town and city upgrades and the three road modes are covered in section 8. See section 11 for the six independent groups of rights.
- Settings of “Town and City Upgrades”: “Urbanize from population” (5; 5–50, in thousands), “Urbanize from control” (0%; 0–100%; 0% does not look at it), “Value of a river” (0.5; 0–3), “Value of a harbor” (1; 0–4), “Keep R.G.O. value” (1; 0–3), “Near the population capacity” (“As the others”; also “Later” and “First”), “Keep raw goods the market lacks” (on), “Reset to the recommended values” (puts only these values back).

### Balance

- Overall Balance (OFF) · Credit Management (ON) · Diplomatic Spending / Other Maintenance / Military Maintenance  ·  “War Preparation” (off): while on, buildings that make goods your units use and the market lacks rank higher (× 1.5), as they do at war, and military maintenance is held at the shares for war, in peace too.
- “Ducats to keep (months of income)” (1; 0–24): section 7. Higher keeps more gold and leaves less to spend. “Least Ducats to keep” (50; 50–10000): the gold to keep is never below this.
- “Construction budget share” (10%; 5–50%, steps of 5%): the price cap for upgrades, canals and wharfs, and the room for public buildings and urbanization (section 7).
- “Spend early in a deficit (months)” (0 = never; 0–240, steps of 12): section 7. More buildings, but debt comes earlier and grows larger.
- “Also build while in debt” (off): on skips the debt rules of section 7 and builds as usual even with debt.
- “Shares for Other Than Profit”: “Roads” (6%), “Markets” (10%), “Urbanization” (10%), “Control” (4%; each 0–50%, steps of 1% up to 10%, then 5%), “Education”, “Food”, “Health”, “Faith” (5% each; 0–30%) and “Cap on all account shares” (60%; 30–90%), the rest in steps of 5%: the accounts of section 7. 0 sets nothing aside. With Court Automation in the game, “Court” (15%; 0–30%) is there too. Below the first four stand the gold saved and the target, what it is for (the button beside it shows the place on the map), how long it will still take, and why nothing is saved or started; Towns and Cities have a line each. Below the cap: the shares set aside this month, added up.

### Trade

- “New Markets” and “Market Relocation” (Off; Show Recommendations, Automatic): section 6. “Market Trade”, “Trade Orders” and “Export Tariffs” (on): section 9.
- Settings of “Trade Orders”: “Leave my own trade orders to this mod as well” (on): section 9. “Import ahead of the mod's constructions” (on): orders the materials of a building just started before its demand reaches the market. “Lock the imports short for constructions” (off): while they are short, other trades do not push these imports out.
- “Also make export trade orders” (off): also makes export orders for goods with a surplus that does not come from imports and at least 3 months of local demand in stock. They use “Lowest profit of export orders” (0.25; −0.5 to 1), “Food share for food exports” (50%; 0–100%) and “Months of stock for war exports” (6; 0–24).
- “By Goods”: choose for each good its “Tariff Purpose” (changes with each click) and whether to “Order” it (construction goods only). A column can be changed only while an item that uses it is on. Goods with “Export” off are not sent out of your own markets by the mod's trade (between your own markets they still move), and the mod makes no export orders for them. “Import” does the same for goods coming into your own markets from other markets, and for import orders.
- “By Market”: for each market, “Run by” (who runs its trade) and the gears “Trade” and “Relocate”. A market with a gear off is left out of that item.

### Cabinet

[section 15.](./cabinet)

### Maritime Presence

[section 16.](./navy)

### Places

- “Grow First”, “Places to Grow” and “Grow by Conditions”: section 10.
- “Excluded Locations”: the mod keeps out of the locations you choose on the map (construction, R.G.O.s, roads, markets, urbanization, Urban Rights, production methods, closing, cabinet work). At the next monthly review it reopens the buildings it closed there and ends its own subsidies.

## 13. Settings by type and by building, and the latest candidates

The three lists on the right of the page “Buildings”.

- “By Type”: the building types you own. Filter by name, by category button (only that category) and with “Changed only”. The gears “Expand”, “New”, “Upgrade”, “Methods” and “Close” leave a type out of one item at a time (a column is shown while its item is on).
- “How to Build”, producing types: “Automatic” → “First” → “Excluded”. “First” expands this type before the other candidates that pass; “Excluded” keeps this type out of all automatic construction (expansion, upgrades, new buildings). “Group” gives every type of the same category this type's settings.
- Control and infrastructure types (Bailiffs and the like): “Automatic” ⇔ “Excluded”. Local and Naval Governors are listed with “Manual” instead of a button: the mod never builds them.
- Public (non-producing) types: “Not allowed” → “Allowed” → “Priority” → “Excluded” (all Not allowed by default). With “Not allowed”, the education, food, health and faith accounts (section 7) still build their types; with “Excluded”, they do not either. Section 8. An explicit army or port setting also permits eligible recruitment buildings, still subject to exclusions.
- “Closing, Subsidies and Demolition” under “By Building” (while “Close and Reopen” or “Demolish Levels That No Longer Fit” is on): your buildings that are “Closed”, “Subsidized” or “Unprofitable”. With the button on “Excluded”, this building type in this location is not closed, reopened, subsidized or demolished. The mod reopens the one it closed and takes back its own subsidy.
- “Buildings Left Out”: the buildings kept out of automatic construction one by one. “Remove” puts one back. “Types Left Out Where No Building Is Left”: types you excluded at a location where that building no longer stands (nothing of that type is built there); click one to put it back.
- “Latest Candidates”: the buildings of the latest decision and their result. Buildings under construction are listed too. New types at a location, R.G.O.s, roads, canals and other works are not listed. The button on a row, “Automatic” ⇔ “Excluded”, applies only to this building type in this location.
- Results: Cannot be built (the game's check) / Waiting for records / No expected value (value 0 or less) / Payback too long / Goods short / Workers short / Held this month (passed, but the budget, the count per market or parallel constructions left no room) / Started / Under construction / Building limit (“Respect building limit” is on, or the location is on the front).

## [Research](./research)

Open the advances list to see a suggestion or let the MOD update your queue.
