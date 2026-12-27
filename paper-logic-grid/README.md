# Paper Logic Grid

![Original fan-inspired decorative folio illustration](assets/paper-logic-grid.webp)

Mark three fictional garden items and locations in a logic grid, cycle unknown/excluded/confirmed, and undo constraint propagation.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Three toy items and three places form nine states0 unknown,1 excluded,2 confirmed. Click cycles state mod3, with confirmation setting other cells in same row or column to excluded. Snapshot every click. Summary counts confirmed. Undo restores previous full matrix; Clear pushes snapshot and empties. A local constraint-marking exercise, not investigation, evidence, real assignment or decision support.

## Worked interaction

Click first cell twice: unknown→excluded→confirmed. Other two cells in its row and column become excluded; summary1 CONFIRMED. Undo returns only previous excluded state with0 confirmed. Clear empties all; Undo restores the excluded mark.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](paper-logic-grid.js), [stylesheet](paper-logic-grid.css) and its source illustration path. This is a fictional independent stationery and garden model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/firefly-paper-logic-grid@0.1.0`. The verified code-only GitHub v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release are verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/firefly-paper-logic-grid@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only with compatible independently authorized host markup. Artwork, HTML, and new source-only declarations are excluded. Public npm submission remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
