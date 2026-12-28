---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-territory"
chapterGroup: "Specification"
chapterCode: "04"
chapterLead: "Bailiffs, new markets & relocation, priority locations and Urban Rights."
glanceKey: "territory"
---

# Control, Markets, Places & Urban Rights

<FlowChartOps kind="markets" />

### At a Glance: Control, Markets, Priority Locations & Urban Rights

| Feature | Default | Key Conditions | Limit / Cooldown |
| --- | --- | --- | --- |
| **Bailiffs (Control)** | ON | `ΔTaxBase − Upkeep`, upkeep `≤ 50%` surplus, payback `≤ 20y` | Max `1/mo` |
| **Local / Naval Governors** | **Manual** | Never built by mod; existing ones count in math | Player decides |
| **New Markets** | OFF (3-way) | `MA < 50%`, 8 sites, `≥ 6` locs, `0.5×` payback when saving | `1/yr`, `5y` site, rebel block |
| **Market Relocation** | OFF (3-way) | `800 × (1 + infl)`, never capital, `≥ 6` locs stay | `5y` lock, `1y` global |
| **Grow First / Places to Grow** | None | `× 1.5` rank; rural Grow First waits for Town | `1` slot/mo each (new/ctl/pub) |
| **Urban Rights (6 groups)** | Ind. ON (others Rec.) | `PI ≥ 95`, laws, slots, capital reserve; Ports no auto | Shared `1–4/yr` (def. `1`) |

<ZoomShot src="/screenshots/urban_english.jpg" alt="Urbanization" caption="Urbanization" />

<ZoomShot src="/screenshots/places_english.jpg" alt="Places" caption="Places" />

::: tip Technical Reference
Exact conditions, formulas, thresholds, and edge cases: [Control, Markets, Relocation & Urban Rights](/reference/conditions-and-formulas#territory) · [Diagnostics & Troubleshooting](/reference/troubleshooting) · [Compatibility & API (v6)](/reference/api-and-compatibility)
:::

## 5. Investing in control

- Builds Bailiffs (raise maximum control in a rural location). Bailiffs are not built while they are set to “Excluded” under “By Type”. The mod never builds Local and Naval Governors, also in a save where an earlier version was set to build them: where they go is a decision about the whole country, so you decide it and build them yourself. Governors you have built count in the calculations of control, roads and markets.
- Value = the tax base added by higher control − maintenance. The part that does not reach the country counts at “Value of Profit outside the Treasury” in the order; whether it pays back is judged on the whole value. The maintenance must also fit half of the monthly surplus. At most one a month.
- Money is checked last: among the buildings that lack only money, the one with the highest value per price becomes the target of the control account (section 7), and money is saved for it. With an account, only the money in that account is used; without one (“Control” of “Shares for Other Than Profit” at 0), at most half of the treasury above the gold to keep.
- Built only where the price comes back within “Investments in Control: payback (years)”. The configured period is the base; the automatic extension is described in section 7.

## 6. New markets and relocation (off by default)

- Candidates: your towns and cities, and locations with market access below 25%. Places with a treaty on Market Attraction with the owner of their current market are excluded (as in the game's own action).
- A new market is for locations of yours that no market serves well (market access below 50%). These areas are looked at one after another, a few months each: up to eight candidate sites, with the market access from each worked out from every step, as for a relocation. Value of a site = what those locations gain in Tax Base × Control × Market Access, less all that any of your locations lose; what well-served locations gain is not counted, and the choice of “Grow First” has no part in it. The gain must be more than the estimate may be off by, and at least six locations must join the market.
- Estimated cost = (250 + 5 × monthly national income) × (1 + Inflation) × market access (minimum 10%). The game's own price is what is actually paid.
- The best site of the area is built when the added income pays the price back within half of “Investments in Control: payback (years)” (within all of it when the gold is already there). At most one a year, one at a time. The money comes from the market account (section 7). While the mod saves for one, it keeps looking at the other areas, and changes over when another one adds more for its price. Below the explanation of “New Markets” you see for each area where a market will come, or why not yet.
- After a paid market start in a location, the same country normally does not start there again for 5 years. If market access falls from 25% or more to below 25%, the site is reconsidered; the restriction does not carry over to another country.
- Not built where supporters of a rebellion past 50% progress are 10% or more of the people, nor on a war front: in a place with low control a market raises the tax the country cannot collect, and that speeds the rebellion up.
- <strong>Market Relocation</strong> (off; a switch of its own): moves the centre of a market to the Town (or larger) in it from where the market access does the most for your country: the sum of Tax Base × Control × Market Access over all your locations, with those the market would win from its neighbours and lose to them. The mod looks at your markets one after another, two to four months each, and works out the market access from every step (terrain, roads, rivers, coasts, ports). It moves the centre when the gain is more than the estimate may be off by, the added income pays back the price and the market buildings that are lost within “Investments in Control: payback (years)”, at least six locations stay in the market, and the market account holds the game's price (with “Markets” at 0 there is no account: the gold above the gold to keep must be at least twice the price). The market of the capital is never moved; one just made or moved stays for five years, and the place a market left gets no new one for five years. Neither end may be on the front or an excluded location; for a year after a new market or a move, neither is done. “By Market” says for each market why it stays or where it goes; one excluded there with “Relocate” is not moved (this is kept in custom slots, but not written outside the save). The cost counts toward this month's spending. The market account saves while either of the two switches is on. With both on, the one that adds more income for its price is saved for first, however long that takes, and saving goes on in the year after a new market or a move. Where relocating a market will serve an area, the relocation goes before a new market there.
- Each of the two is set to “Off” (at first), “Show Recommendations” or “Automatic” (what this section calls on). With “Show Recommendations” the mod counts in the same way and shows the place, the added income, the price and the years until it is paid back; it saves nothing and pays nothing, and what is only recommended holds nothing else up. Once you have done it yourself, the mod counts again on the new map.

## 10. Location to grow first and locations to grow

### Location to grow first

*(“Grow First” on the page “Places”)*

“Choose on Map” picks one of your locations. It then comes first for raising to Town and City and new buildings, and is raised and gets wharfs and canals even when “Town and City Upgrades” or “Canals and Wharfs” is off (bridges only when they are on; section 8). A rural location builds nothing else until it is a Town (while the game allows the step and the urbanization account can pay for it, and not while in debt), and becoming a Town comes before Bailiffs. “Remove” takes the choice off. The capital is never moved.

### Locations to grow

*(“Places to Grow”)*

“Choose on Map” picks any number of your locations; choosing one again takes it off, and “Clear all” empties the list. With “Grow by Conditions”, your locations that meet every condition you set are added at the start of each month: Integration, Rural Settlement or Town / City, Control below, Market Access below, population below or at least, and the same Province, Area, Region or Market as a location you choose (all off at first; taken land that meets them comes in by itself). The mod never picks them itself. From the next month, new buildings, Bailiffs and public buildings each keep one place a month for these locations, and they count 1.5 times as much in the order; a building must still pay for itself in the same time. Locations at the front and excluded locations start nothing for now. Where rebels past half their progress hold a tenth of the people, this preference and the cabinet's work for growth pause, but ordinary construction can continue (the mark stays). The list shows each location's Control and Market Access, its state (“Building”, “Waiting”, “Front line”, “Held: rebels”, “Not yours”), what the mod started there this month and paid, and how far its building candidates got; below it, the month's total. “View on Map” switches to the “Places to grow” map mode.

## 11. Urban Rights

- <strong>Urban Rights</strong> Choose automatic grants, recommendations or off independently for industry, markets, R.G.O.s, food and education. Ports have recommendations or off. Initially only industry is automatic. All the others show recommendations.
- Automatic grants spend Political Influence, respect laws, available slots and the capital’s reservation, and never revoke existing rights. The shared yearly limit is 1–4 grants, initially 1.
- <strong>Recommended Urban Rights</strong> Viewing or refreshing the list spends nothing. Granting an available right by hand pays the game’s price separately and does not use the automatic quota.
