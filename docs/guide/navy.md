# Maritime Presence

<div class="ea-glance"><span class="ea-badge is-off">OFF by default</span><span class="ea-badge is-manual">Delegated fleets only</span><span class="ea-badge is-cadence">Monthly planning</span><span class="ea-badge is-off">Patrol &amp; Shipbuilding: OFF</span></div>

::: warning Panel Automation Notice
Patrol creation and shipbuilding briefly open and close the game's Military Objectives or recruitment panels for a few seconds. Leave patrols and shipbuilding **OFF** if this interrupts your play.
:::

<FlowChartOps kind="navy" />

### At a Glance: Maritime Presence Defaults & Caps

| Setting / Rule | Default | Notes |
| --- | --- | --- |
| **Target presence / horizon** | `90` / `60 mo` | Fixed horizon; ranks tax base → trade |
| **Damage detach threshold** | Ship `< 50%` / Avg `< 90%` | `0%` disables splitting; calm = full repair, rough = mid-month launch |
| **Admiral score gap** | `0` (don't replace) | Range `10–50` (suggested `20`); ruler & heir excluded by default |
| **Ship weights** | Light `100` / Galley `0` / Heavy `0` | Optional galley fallback; transports never built |
| **Sailor caps** | `50%` monthly regen / `50%` keep | Applies to delegated fleets only |
| **Min navy upkeep (patrols)** | `100%` | Active in peace while delegated fleets patrol & mod sets military upkeep |
| **War / War Preparation** | Suspend all | Removes fleets from mod patrols; pauses builds, upgrades, admirals |

<ZoomShot src="/screenshots/navy_english.jpg" alt="Maritime Presence page" caption="Maritime Presence page" />

::: tip Technical Reference
Exact conditions, formulas, thresholds, and edge cases: [Maritime Presence Targets, Attrition & Caps](/reference/conditions-and-formulas#optional-systems) · [Diagnostics & Troubleshooting](/reference/troubleshooting) · [Compatibility & API (v5)](/reference/api-and-compatibility)
:::

## 16. Maritime Presence (off by default)

The “Maritime Presence” page; “Monthly Review” switches it on. A proposal alone issues no orders and costs nothing.

- <strong>Where</strong>: each month, the sea provinces reachable from your ports are ranked by the Tax Base that better Control would add, then by trade in your own markets (other countries' markets only if you choose). Each row shows the lowest value, the ships needed to raise and to keep it at the target (90), and a proposal. In open sea ships wear down, and those being repaired in port must be replaced, so more ships are needed. New ships are built only for seas expected to bring in more than the ships cost to build and keep, and for seas you mark “First”; “Own ships” marks seas that use only the ships you have. “First” and “Excluded” are yours to set. For a province where ships wear down faster than the ports repair them (“Too rough”), no ships are built unless you mark it “First”; where calm zones remain, only those are held (“Calm zones only”). When there is a better port, it is planned for again. If another mod changes the rules for Maritime Presence or the wear of ships, the mod counts with the changed values.
- <strong>Which fleets</strong>: only those you set to “Delegate”. Fleets you form stay yours until you delegate them; fleets with transports cannot be newly delegated. If you move a delegated fleet, take it off its patrol, give it another mission, split it or merge it, the mod puts it back to work by its rules, by the next month at the latest. The fleets split off and the fleet it merged into are the mod's too. To use a fleet yourself, switch off “Delegate”. “Detach light ships” moves the light ships of a delegated fleet in a home port into a new fleet that the mod manages. Delegation belongs to this save and ends when you switch “Monthly Review” off (it stays when you switch the mod off). The mod never changes mothball status.
- <strong>Patrols</strong>: with “Patrols” (off) switched on, idle delegated fleets patrol the proposed seas in peace. Where a sea has no patrol, the mod creates one. Once a sea reaches its target, spare ships move on to the next sea; a single fleet is split in half. A fleet in a sea that pays only through trade, or not enough for its ships, moves on before the target when a higher sea in the plan needs ships. A damaged fleet left at sea without a patrol is sent to port for repairs. A fleet repaired in port leaves for calm seas once it is whole; for rough seas it leaves in the middle of the month, once it is sound enough to be at sea at the start of the next (Maritime Presence is decided by the fleets at sea then). Switching this off removes only the fleets the mod sent.
- <strong>Damaged ships</strong>: when a delegated fleet has a ship below “Detach ships in shape below” (50%), or its average is below 90%, only the damaged ships are split into a fleet of their own. That fleet is repaired in port and then returns to the patrol of the same sea, while the sound ships stay at sea. 0% never splits.
- <strong>Panels that open by themselves</strong>: to create patrols and prepare ship orders, the mod opens “Objectives” or the recruitment panel for a few seconds, briefly changes the map mode, and closes the panel again. It never moves the mouse or presses keys. It does this only when needed: once the game is resumed after loading, after you switch a step on and close all panels, and at the regular refresh (every year; or every month). While the game is running, a panel you have open may close, and units you have selected are deselected. While it is paused, the mod waits. If you open the recruitment panel yourself, the mod's ship orders stop until it next opens the panel by itself. If this is a problem for you, do not switch on patrols or shipbuilding. If another mod changes the “Objectives” screen, only one of the two takes effect, and patrols may have to be created by hand; delegated fleets still join them. If the panel was closed before it finished, or a fleet needs a new destination, it may open again the next month whatever the interval.
- <strong>Admirals</strong>: “Admirals” (off) fills vacant commands in peace: Diplomatic Ability first, then abilities and traits that help speed, upkeep and repairs at sea. The ruler and the heir are excluded unless you set them to “Allow” or “Prefer”. A fleet under repair gets no admiral until it is sound. With a value in “Replace admirals at a score gap of” (Never), once a year an admiral is replaced when the best candidate is better by that much or more (whoever chose the admiral); 20 is a good start.
- <strong>Upgrades and ports</strong>: “Ship Upgrades” (off) upgrades one ship at a time in a home port, in peace. If no idle fleet has a ship to upgrade, patrolling fleets are called to port one at a time and go back on patrol afterwards. “Prioritize ports and sailors” (off) starts at most one port building a month; when patrols lack sailors, those that add sailors come first.
- <strong>New ships</strong>: with “Shipbuilding” (off) switched on, the ships the patrols lack are ordered in peace in your free shipyard slots, within the gold to keep and the sailor limits. They join the delegated fleet on patrol that needs them most. While this is on, the game's Navy construction is switched off, and given back when you switch this off; the page shows its state. Recruit warships and transports yourself. “Ship suggestions for patrols” weighs the classes: Light Ship 100, Galley 0, Heavy Ship 0; “Allow galleys when light ships cannot be built” (off). Transports are never ordered.
- <strong>Limits</strong>: “Monthly sailor limit” (50% of the monthly replenishment, counting only delegated fleets), “Share of Sailors to keep” (50% after building or upgrading), “Minimum Navy Maintenance while patrolling” (100%; only in peace, while a delegated fleet patrols and the mod sets military maintenance).
- <strong>War</strong>: at war, or while “War Preparation” is on, the fleets the mod added leave those patrols, and no ships are ordered or upgraded and no admirals appointed.
