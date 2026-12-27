# Paper Seal: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Enter neutral initials AB. Choose Diamond for one path in motif and same textual initials. Select Circles for five circles. Change ink to indigo and inspect selected fill. No export performed or real seal created.

## Exact native interaction walkthrough

1. Fill `#name` to `ab`. Expect `#initial` text = `AB`.
2. Select `#shape` to `Diamond`. Expect `#motif path` count = `1`; `#motif ellipse` count = `0`.
3. Select `#shape` to `Circles`. Expect `#motif circle` count = `5`.
4. Select `#ink` to `#494b73`. Expect `#initial` attribute = `#494b73`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Native max length4 constrains text field but uppercase conversion can expand some Unicode strings; no trim or authenticity check. Selecting shape rebuilds motif children; existing initials text remains separately. Export local original SVG only, no raster art, no signing or identity proof; no file produced here.

This is a fictional independent stationery and garden model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
