# Table Fabric Contrast: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Use Black and white preset: ratio21.00:1, NORMAL TEXT AA. Swap keeps ratio21.00:1. Change ink to black matching current black paper: ratio1.00:1 and LOW CONTRAST. No certification claim.

## Exact native interaction walkthrough

1. Click `#bw`. Expect `#ratio` text = `21.00:1`; `#summary` text = `NORMAL TEXT AA`.
2. Click `#swap`. Expect `#ratio` text = `21.00:1`; `#paper` value = `#000000`; `#ink` value = `#ffffff`.
3. Fill `#ink` to `#000000`. Expect `#ratio` text = `1.00:1`; `#summary` text = `LOW CONTRAST`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Threshold uses full unrounded model ratio, not printed text. Swap invariant even with different foreground/background effect. Native hex values expected; arbitrary strings not accepted calibration inputs. No physical material guidance, standards certification, export or measuring equipment.

This is a fictional independent stationery and garden model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
