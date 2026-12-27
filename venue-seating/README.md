# Venue Seating

![Original fan-inspired decorative folio illustration](assets/venue-seating.webp)

Assign fictional guests to two tables with individual seat capacities, prevent duplicates, move guests and undo the latest assignment.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Two fictional groups Garden capacity3, Lantern capacity2. Five fixed source character presets, initially two assigned. Assign selected guest/table, reject same-table as no-op or full target with status; successful assignment snapshots seat object before update. A move from other table transfers rather than duplicates. Summary count assigned guest keys; Undo restores prior object. Original runtime embeds franchise names, held from strict new distribution. No real booking or seat availability service.

## Worked interaction

From initial source, choose Lantern for default guest and Assign: transfer to open place, Garden0/3 and Lantern2/2, total2/5. Undo restores Garden1/3 and Lantern1/2. Do not use real guests or restate character names.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](venue-seating.js), [stylesheet](venue-seating.css) and its source illustration path. This is a fictional independent stationery and garden model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/firefly-venue-seating@0.1.0`. This component is held from the strict code-only v0.1.0 candidate because original JS contains named franchise characters. Existing illustrated source and historical neutral stage are unchanged; no new package is offered. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; no publication asserted.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.
