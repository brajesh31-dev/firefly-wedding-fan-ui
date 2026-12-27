# Moon Reflection

![Original fan-inspired decorative folio illustration](assets/moon-reflection.webp)

Mirror an illustrative moon disk across a purely decorative pond line, adjust its vertical position and calculate the matching reflected coordinate.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Decorative SVG viewBox320×240 with horizontal mirror line y120. Native x, offset y, radius determine circle center (x,120−y), reflection center (x,120+y), reflection rx=r and ry=.55r. Text coordinates use these toy numbers. Reset180,55,15. This is abstract symmetric geometry, not real moon, water reflection, optics, astronomical data or navigation.

## Worked interaction

Default centers180,65 and180,175. Set x200, offset40 gives200,80 and200,160. Set radius20 changes moon r and reflected ellipse radii, coordinates unchanged. Reset defaults.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](moon-reflection.js), [stylesheet](moon-reflection.css) and its source illustration path. This is a fictional independent stationery and garden model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/firefly-moon-reflection@0.1.0`. The verified code-only GitHub v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release are verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/firefly-moon-reflection@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only with compatible independently authorized host markup. Artwork, HTML, and new source-only declarations are excluded. Public npm submission remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
