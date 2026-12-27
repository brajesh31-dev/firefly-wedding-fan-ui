# Paper Seal: native DOM API

[Source](index.html) · [Runtime](paper-seal.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#name` | input; value=SK; maxlength=4 | input: update uppercased initials |
| `#shape` | select; no declared attributes | input: select decorative motif |
| `#ink` | select; no declared attributes | input: select approved palette option |
| `#save` | button; no declared attributes | click: local SVG request |

- `#shape`: Flower (`Flower`), Diamond (`Diamond`), Circles (`Circles`)
- `#ink`: Dusty rose (`#9a5668`), Indigo (`#494b73`)

Declared output nodes:

- `#summary` (span)
- `#seal` (svg)
- `#motif` (g)
- `#initial` (text)
- `#status` (p) role=status

Existing original decorative SVG motif: Flower creates six rotated ellipses, Diamond one path, Circles five outlined circles. Ink applies selected color; initials string uppercased and copied as text into SVG. Summary always DECORATIVE SEAL. Existing explicit export serializes current SVG, no real stamp, official logo, credential, authority or signature validation.

Native max length4 constrains text field but uppercase conversion can expand some Unicode strings; no trim or authenticity check. Selecting shape rebuilds motif children; existing initials text remains separately. Export local original SVG only, no raster art, no signing or identity proof; no file produced here.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
