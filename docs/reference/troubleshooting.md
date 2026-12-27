---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-ref-diag"
chapterGroup: "Technical Reference"
chapterCode: "R2"
chapterLead: "Exact Thresholds, Defaults & Diagnostics"
---

# Condition → Behavior & Diagnostics

<div class="ea-glance">
  <span class="ea-badge is-cadence">Troubleshooting lookup</span>
  <span class="ea-badge is-on">Quick diagnosis</span>
</div>

Use these tables when you want to know **why** the mod built, skipped, closed, or paused something.

## 1. "Recent Candidates" Status Glossary

Shown on the **Buildings** page under **Recent Candidates** (covers the last review cycle):

| Status label | Exact condition that triggered it | How to change it |
| --- | --- | --- |
| **Cannot build** | Engine construction check rejected the level (max level, missing tech/law, locked slot, or treasury) | Inspect the vanilla build button tooltip at that location |
| **Waiting for profit records** | Fewer than **3 months** of recorded profit exist | Wait until 3 monthly records accumulate |
| **No expected gain** | Expected monthly value (profit minus recent 3-month fall) is `≤ 0` | Switch PMs or address input/demand shortages |
| **Payback too long** | Summed value over `base_payback_months + extension_months` `< price` | Increase `Longest payback (months)`, lower construction cost, or wait for long-term extension |
| **Materials short** | A required construction material is short in the market **and** its stockpile could not be read | Import the material via Trade / Trade Orders |
| **Not enough workers** | `unemployed + promotions_within(promotion_window) < new_level_staffing` | Increase `Months allowed for promotion` (default `24`) or wait for pops |
| **Passed over this month** | Passed every gate, but ran out of monthly budget, market start cap, or global cap (`50/mo`) | Raise starts per market (default `6`), lower reserve, or wait for next month |
| **Started** | Construction was queued during the latest review | — |
| **Under construction** | A level is already being built at this location | — |
| **Building limit / Frontline** | Exceeds Supported Building Levels (`Respect building limit` ON) **or** location is on a war front | Turn off `Respect building limit`, or wait until peace / border shifts |

## 2. "Why isn't the mod building anything right now?"

Check these conditions from top to bottom (first match stops all new starts):

| # | Condition | Effect | Fix / Check |
| --- | --- | --- | --- |
| 1 | Master switch `Build and improve automatically` is **OFF** | Starts nothing; only finishes releasing taken items | Open Settings → toggle top-left gear ON |
| 2 | `debt > 12 × monthly_surplus` OR `(debt > 0 AND balance ≤ 0)` | All new starts paused (PMs still switch) | Repay debt, stabilize balance, or enable `Also build while in debt` |
| 3 | `treasury ≤ gold_to_keep` | Zero spendable funds above reserve (`≥ 50d` or `50d + deficit`) | Lower `Ducats to keep` / `reserve_min` or increase surplus |
| 4 | At war AND military upkeep cannot be read yet | All starts paused until readable | Wait for the next monthly tick |
| 5 | Every candidate is on a **war front** (distance `≤ 50` from enemy border, besieged/occupied, or neighbour) | No starts in frontline locations | Wait until front shifts or war ends |
| 6 | `What to build` is set to **`Marked`** | Ignores all unmarked buildings; waits if no auto-expand marks exist | Mark buildings in vanilla UI or switch back to `All` |
| 7 | `Respect building limit` is **ON** | Blocks levels above Supported Building Levels | Disable option or wait for higher limit |
| 8 | `Months allowed for promotion` is `0` | Requires all workers unemployed **today** | Restore default (`24` months) |

## 3. "Why didn't a Production Method switch?"

| Cause | Exact check |
| --- | --- |
| Improvement below threshold | Gain must exceed **`max(0.02, 10% × max(|best|, |current|))`** |
| Input is short | Input shortage **`> 5%`** AND stockpile **`< 12 months`** (only stalled buildings bypass this) |
| Shortage table missing | Immediately after loading a save, waits for the monthly shortage table |
| Ramp throttle active | Input was short in any of the **last 6 monthly tables** (1 switch first interval, then spare-supply cap) |
| Excluded | Type disabled under **By Type → Methods**, or location in **Excluded Locations** |
| Mod switch OFF | `Production Methods` toggle is off |

## 4. Per-System Diagnostic Quick Reference

| System | Common reason it did not trigger |
| --- | --- |
| **Road** | Another mod-started road is still under construction; `market_access ≥ 75%`; own building profit `< 0.5`; proximity gain `< 1`; payback exceeds `control_payback_years`; lumber/masonry/sand empty; strait crossing |
| **Urbanization** | Any owned Town `< 30k` pop (blocks new Towns); province Town/City ratio full; excluded raw material (gold/silver/iron/lumber/wool/spices/mercury), mountain, low control, or river food RGO; market food would enter deficit; cash gate (`1,200` / `4,400` / `16,000` or `2×` / `1.5×` last cost) not met |
| **New Market** | Switch is `Off` or `Show Recommendations`; region already has `MA ≥ 50%`; fewer than `6` locations join; gain does not beat estimate error; payback exceeds `0.5 × control_payback_years` (when saving); 1-year global or 5-year site cooldown; rebellion `> 50%` & `≥ 10%` pop |
| **Market Relocation** | Switch is `Off` or `Show Recommendations`; capital market; market excluded under `By Market → Relocate`; 5-year market lock or 1-year global cooldown; new market saving within 36-month reach takes priority |
| **Cabinet** | Job hit 1-year stall cooldown (not Urgent, rebellion `< 75%`); seat set to `Exclude` or `Only this action`; `Appease Estate` skipped because estate reaches `25%` at min tax |
| **Maritime Patrol / Build** | At war or `War Preparation` ON; fleet not delegated (`Delegate`); sea marked `Rough seas` without `Priority`; sailor cap (`50%` regen / `50%` reserve) hit; player opened recruitment screen manually |

## 5. Reversibility & Uninstall Matrix

| Action | Immediate effect | Next monthly review |
| --- | --- | --- |
| Turn **Export Tariffs** OFF | Restores pre-mod tariff values (`0` if neither `0` nor cap); restores vanilla `Tariffs` if mod turned it off | — |
| Turn **Close and Reopen** OFF | Removes mod subsidies immediately; begins reopening mod-closed buildings | Retries reopening any blocked building |
| Turn **Subsidies** only OFF | Keeps existing subsidies until next review | Removes mod subsidies |
| Turn **Market Trade** OFF | Returns mod-managed markets to vanilla automation (keeps active trades and manual offs) | — |
| Turn **Trade Orders** OFF | Cancels mod orders; returns adopted player orders as-is (replaced multi-good orders are not rebuilt) | — |
| Turn **Master Switch** OFF | Starts nothing; runs handover restoration | Finishes any pending reopen/return |
| **Remove mod from save** | Always turn the **Master Switch OFF first** — otherwise vanilla automations the mod disabled stay off until re-enabled in the Automation Panel | — |
