# Paper Logic Grid: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Click first cell twice: unknown→excluded→confirmed. Other two cells in its row and column become excluded; summary1 CONFIRMED. Undo returns only previous excluded state with0 confirmed. Clear empties all; Undo restores the excluded mark.

## Exact native interaction walkthrough

1. Click `#matrix button:first-of-type`. Expect `#matrix button:first-of-type` attribute = `1`; `#summary` text = `0 CONFIRMED`.
2. Click `#matrix button:first-of-type`. Expect `#summary` text = `1 CONFIRMED`; `#matrix button[data-state="1"]` count = `4`.
3. Click `#undo`. Expect `#summary` text = `0 CONFIRMED`; `#matrix button[data-state="1"]` count = `1`.
4. Click `#clear`. Expect `#matrix button[data-state="1"]` count = `0`.
5. Click `#undo`. Expect `#matrix button[data-state="1"]` count = `1`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Confirmed status automatically overwrites existing conflicting confirmations, not reject. Cycling confirmed back to unknown does not undo other exclusions; use Undo to restore exact snapshot. Clear can be undone; no validation of complete puzzle or underlying factual inference. No export.

This is a fictional independent stationery and garden model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
