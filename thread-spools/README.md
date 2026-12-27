# Thread Spools

![Original fan-inspired decorative folio illustration](assets/thread-spools.webp)

Allocate lengths of fictional embroidery thread across three decorative colors, prevent using more than the modeled stock, and undo.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Fixed fictional inventory capacities Rose12, Gold10, Indigo9. Selected native length1–8 reserved on button activation if does not exceed remaining. Successful reserve snapshots used object; Undo pops prior snapshot. Bars show remaining/initial fraction, text remaining per category, total reserved. No actual thread, purchase, production or inventory service.

## Worked interaction

Reserve default Rose3 giving3 reserved, Rose9 left. Choose length8, Reserve gives11 reserved, Rose1 left. Repeat Reserve8 rejected. Undo returns3 reserved; choose Gold and length2, Reserve gives5 reserved. Fictional count only.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](thread-spools.js), [stylesheet](thread-spools.css) and its source illustration path. This is a fictional independent stationery and garden model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/firefly-thread-spools@0.1.0`. The verified code-only GitHub v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release are verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/firefly-thread-spools@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only with compatible independently authorized host markup. Artwork, HTML, and new source-only declarations are excluded. Public npm submission remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
