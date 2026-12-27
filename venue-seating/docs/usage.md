# Venue Seating: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

From initial source, choose Lantern for default guest and Assign: transfer to open place, Garden0/3 and Lantern2/2, total2/5. Undo restores Garden1/3 and Lantern1/2. Do not use real guests or restate character names.

## Exact native interaction walkthrough

1. Select `#table` to `Lantern`. Expect `#summary` text = `2/5 SEATED`.
2. Click `#assign`. Expect `#tables .card:first-child h3` text = `Garden · 0/3`; `#tables .card:last-child h3` text = `Lantern · 2/2`; `#summary` text = `2/5 SEATED`.
3. Click `#undo`. Expect `#tables .card:first-child h3` text = `Garden · 1/3`; `#tables .card:last-child h3` text = `Lantern · 1/2`; `#undo` disabled = `True`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Same table no-op does not push history. Full target rejects even if moving from other; after successful move previous table frees a place. Undo restores snapshot but not native selections. Named fictional character presets reside in runtime itself, so no new registry install even if art omitted. No actual reservation, invitation or file export.

This is a fictional independent stationery and garden model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
