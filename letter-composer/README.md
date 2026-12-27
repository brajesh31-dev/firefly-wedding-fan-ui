# Letter Composer

![Original fan-inspired decorative folio illustration](assets/letter-composer.webp)

Compose a fictional stationery letter with live line and word counts, select a paper tone, and download the actual plain text.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Four native fields provide recipient, body, sender and paper tone. Preview mirrors salutation Dear [recipient], body verbatim, signature From [sender], chosen background. Count uses trimmed whitespace-delimited words, JavaScript UTF-16 body.length and newline split (empty body has0 lines). Summary always LOCAL LETTER; no send, delivery or external communication. Existing explicit local plain-text download concatenates salutation, body, signature; no visual background or artwork included.

## Worked interaction

Set recipient Paper friend and sender Garden club. Replace body with two invented lines: Paper note and Garden card. Four words, 22 characters including newline, two lines. Clear body for0 words,0 characters,0 lines. Change paper tone independently; no real message sent.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](letter-composer.js), [stylesheet](letter-composer.css) and its source illustration path. This is a fictional independent stationery and garden model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/firefly-letter-composer@0.1.0`. The verified code-only GitHub v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release are verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/firefly-letter-composer@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only with compatible independently authorized host markup. Artwork, HTML, and new source-only declarations are excluded. Public npm submission remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
