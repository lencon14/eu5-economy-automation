---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-research"
chapterGroup: "Optional Systems"
chapterCode: "09"
chapterLead: "Open the advances list to see a suggestion or let the MOD update your queue."
---

# Research

[Settings Window & Lists](./settings) → **Research**

This feature is off by default. Turn on the master switch, then choose a research mode. Research never opens a window on its own.

| Research mode | Research Queue |
| --- | --- |
| **Off** | Hide suggestions and leave the queue unchanged. |
| **Suggestions only** | <span class="ea-control-label">Open advances list</span><br>Open Advances to see suggestions. You choose what to queue. |
| **Queue on request** | <span class="ea-control-label">Open list and queue batch</span><br>Use this button in settings to open the list and queue a batch based on your current options. |
| **Queue on opening** | <span class="ea-control-label">Open list and update queue</span><br>Each time you open Advances, keep current and protected research in order and reconsider the remaining MOD entries. |

Both batch modes pause the game’s automatic research. When you stop delegating, the MOD restores it only if it was the one that turned it off. If you switch automatic research back on while delegating, the MOD pauses it again at the next check.

## Queue target {#batch}

The default target is 3 in total. With one advance in progress and one queued by hand, there is room for one more. If you already have four, all four stay.

::: tip Suggested after the queue
When the queue is full, suggestion mode still shows one option for later. The order and number of entries stay the same.
:::

Includes current and manual research. Lowering the target never cuts protected entries.

## Research Queue {#queue}

All inherited entries are protected, including current research and prerequisites for manual entries.

<span class="ea-control-label">Remove</span> → <span class="ea-control-label">Open list and remove</span>

Removing a prerequisite also removes entries that depend on it. The next calculation may choose them again.

## Priority goals {#priority}

Choose an age in the tree, close it and return to settings. Select a name to see prerequisites and estimated time. Confirm your choice with this button.

<span class="ea-control-label">Open advances tree</span> → <span class="ea-control-label">Research</span> → <span class="ea-control-label">Search</span> → <span class="ea-control-label">Add priority</span>

::: warning Open advances tree
Clicking an advance in the native tree queues it. Set priorities here.
:::

Goals and their prerequisites take priority in this order. Blocked goals stay on the list while the next goal is tried.

<span class="ea-control-label">Unpin</span> · Remove this priority and keep the current queue.

## Age range {#age-range}

Finish the age first · Up to 1 age ahead · Up to 2 ages ahead · Through the current age

Start at the oldest age with available or queued advances. Blocked advances, including those waiting for institutions, are skipped until eligible.

**Only explicit goals and their prerequisites can exceed your age limit.** After embracing an institution, open the list or request a new batch to check the updated conditions.

## Research priorities {#fields}

Economy · Army · Maritime · Internal affairs · Diplomacy · Learning

Economy starts in first place. You can adjust each field’s multiplier and decide which national conditions to take into account. Select a rank to choose a field. Weights are ×4, ×2 and ×1. Unranked fields get ×0.5. Clear all ranks for equal weights.

## Earlier advances {#earlier}

Best value only · Earlier every third pick · Favor older advances · Oldest available first

All ages through the current one are eligible by default. The initial catch-up rule multiplies value by 1.5 per age of difference. Every third regular pick favors the oldest eligible age at least two ages behind, if any.

Age gaps count back from today. Only completed regular MOD picks count towards the interval.

::: info Open advances list
Could not verify the list. Clear search and filters, then reopen it.
:::
