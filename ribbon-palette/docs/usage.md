# Ribbon Palette: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default340/160,45% sat and60% light. Swap gives160/340. Set sat70, light50: same hues, updated attributes. No export performed.

## Exact native interaction walkthrough

1. Click `#swap`. Expect `#values` text = `160° / 340° · 45% saturation · 60% lightness`; `#hue` value = `160`.
2. Fill `#sat` to `70`. Expect `#values` text = `160° / 340° · 70% saturation · 60% lightness`.
3. Fill `#light` to `50`. Expect `#values` text = `160° / 340° · 70% saturation · 50% lightness`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Contrast/perception not measured by opposite hue. Native bounded values only, modulo wraps. JSON is CSS settings, not a picture or recipe; no material or physical color advice. Existing export not executed in review.

This is a fictional independent stationery and garden model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
