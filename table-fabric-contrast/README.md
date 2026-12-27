# Table Fabric Contrast

![Original fan-inspired decorative folio illustration](assets/table-fabric-contrast.webp)

Compare a digital place-card ink and paper color using an exact WCAG contrast ratio and live text specimen.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Two native color selectors, relative luminance from normalized sRGB channels and model threshold. Ratio=(lighter+.05)/(darker+.05); display two decimals, classification unrounded ≥4.5 label NORMAL TEXT AA else LOW CONTRAST. Swap reverses colors but ratio invariant; preset white/black. Numeric model is not full accessibility compliance, physical textile contrast or lighting evaluation.

## Worked interaction

Use Black and white preset: ratio21.00:1, NORMAL TEXT AA. Swap keeps ratio21.00:1. Change ink to black matching current black paper: ratio1.00:1 and LOW CONTRAST. No certification claim.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](table-fabric-contrast.js), [stylesheet](table-fabric-contrast.css) and its source illustration path. This is a fictional independent stationery and garden model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/firefly-table-fabric-contrast@0.1.0`. The verified code-only GitHub v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release are verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/firefly-table-fabric-contrast@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only with compatible independently authorized host markup. Artwork, HTML, and new source-only declarations are excluded. Public npm submission remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
