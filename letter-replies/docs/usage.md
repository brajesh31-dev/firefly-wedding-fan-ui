# Letter Replies: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Add an invented neutral text Paper note. Two bubbles with second data-side1. Undo returns initial one, Undo again empty. Do not send or export real conversation. New fixture avoids reproducing character names or initial text.

## Exact native interaction walkthrough

1. Fill `#text` to `Paper note.`. Expect `#thread .bubble` count = `1`.
2. Click `#add`. Expect `#thread .bubble` count = `2`; `#thread .bubble:last-child` attribute = `1`; `#thread .bubble:last-child p` text = `Paper note.`.
3. Click `#undo`. Expect `#thread .bubble` count = `1`.
4. Click `#undo`. Expect `#thread .bubble` count = `0`; `#undo` disabled = `True`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Blank trimmed reply ignored silently. Same text can repeat. Undo reduces count, speaker recomputed by parity. No editing existing rows individually or persistence. Runtime embeds franchise names even without artwork, so strict code-only release held. No export executed.

This is a fictional independent stationery and garden model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
