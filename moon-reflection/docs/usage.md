# Moon Reflection: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default centers180,65 and180,175. Set x200, offset40 gives200,80 and200,160. Set radius20 changes moon r and reflected ellipse radii, coordinates unchanged. Reset defaults.

## Exact native interaction walkthrough

1. Fill `#x` to `200`. Expect `#coords` text = `Moon (200, 65) · reflected (200, 175)`.
2. Fill `#y` to `40`. Expect `#coords` text = `Moon (200, 80) · reflected (200, 160)`.
3. Fill `#radius` to `20`. Expect `#moon` attribute = `20`; `#reflection` attribute = `11`.
4. Click `#reset`. Expect `#coords` text = `Moon (180, 65) · reflected (180, 175)`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Mirror center always120, not determined from a real horizon. Ellipse squashing factor is visual styling, not physical reflection behavior. Height offset and radius stay within native ranges; no calibration or data export.

This is a fictional independent stationery and garden model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
