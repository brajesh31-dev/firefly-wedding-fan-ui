# Path Tile Reflection: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default rose and Horizontal: click tile1, two colored. Select Vertical, click tile2: four colored. Choose None then cream and click tile1 clears one to3. Undo restores4. Clear0, undo4.

## Exact native interaction walkthrough

1. Click `#tiles button:first-child`. Expect `#summary` text = `2 COLORED`.
2. Select `#mirror` to `Vertical`. Expect `#summary` text = `2 COLORED`.
3. Click `#tiles button:nth-child(2)`. Expect `#summary` text = `4 COLORED`.
4. Select `#mirror` to `None`. Expect `#summary` text = `4 COLORED`.
5. Select `#color` to `0`. Expect `#summary` text = `4 COLORED`.
6. Click `#tiles button:first-child`. Expect `#summary` text = `3 COLORED`.
7. Click `#undo`. Expect `#summary` text = `4 COLORED`.
8. Click `#clear`. Expect `#summary` text = `0 COLORED`.
9. Click `#undo`. Expect `#summary` text = `4 COLORED`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Mirror selection affects future edits only; does not retroactively reflect. Same-color click/no-op still history, Clear empty also history. Undo empty disabled, callback assumes normal guard. This is decorative 4×4 grid, not path navigation, layout construction or physical tile fitting.

This is a fictional independent stationery and garden model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
