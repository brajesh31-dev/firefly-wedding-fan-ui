# Thread Spools: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Reserve default Rose3 giving3 reserved, Rose9 left. Choose length8, Reserve gives11 reserved, Rose1 left. Repeat Reserve8 rejected. Undo returns3 reserved; choose Gold and length2, Reserve gives5 reserved. Fictional count only.

## Exact native interaction walkthrough

1. Click `#use`. Expect `#total` text = `3 reserved units`; `#spools .card:first-child h3` text = `Rose · 9 left`.
2. Fill `#length` to `8`. Expect `#total` text = `3 reserved units`.
3. Click `#use`. Expect `#total` text = `11 reserved units`; `#spools .card:first-child h3` text = `Rose · 1 left`.
4. Click `#use`. Expect `#total` text = `11 reserved units`; `#status` text = `Length exceeds remaining thread.`.
5. Click `#undo`. Expect `#total` text = `3 reserved units`.
6. Select `#color` to `Gold`. Expect `#total` text = `3 reserved units`.
7. Fill `#length` to `2`. Expect `#total` text = `3 reserved units`.
8. Click `#use`. Expect `#total` text = `5 reserved units`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Length and color changes alone do not reserve. Reject before adding snapshot. Undo restores all used counts but not active controls, and old warning not explicitly cleared. Native range/select constrain normal model; no real material measurement, craft guidance, orders or export.

This is a fictional independent stationery and garden model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
