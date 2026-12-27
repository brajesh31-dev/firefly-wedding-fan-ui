# Letter Composer: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Set recipient Paper friend and sender Garden club. Replace body with two invented lines: Paper note and Garden card. Four words, 22 characters including newline, two lines. Clear body for0 words,0 characters,0 lines. Change paper tone independently; no real message sent.

## Exact native interaction walkthrough

1. Fill `#to` to `Paper friend`. Expect `#salutation` text = `Dear Paper friend,`.
2. Fill `#from` to `Garden club`. Expect `#sign` text = `From Garden club`.
3. Fill `#body` to `Paper note
Garden card`. Expect `#count` text = `4 words · 22 characters · 2 lines`.
4. Fill `#body` to ``. Expect `#count` text = `0 words · 0 characters · 0 lines`.
5. Select `#tone` to `#f1d9dc`. Expect `#summary` text = `LOCAL LETTER`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Count applies to body only, not recipient or signature; whitespace-only body yields0 words but nonzero characters and line count. Native maxlength constrains normal editing, not separate validation. Host HTML default sender includes a fictional character preset; generic original JS reads host field only, so new code-only host supplies neutral fictional sender. No download executed.

This is a fictional independent stationery and garden model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
