# Paper Seal: actual DOM state and data contract

[Implementation](../paper-seal.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#name` | input; value=SK; maxlength=4 | input: update uppercased initials |
| `#shape` | select; no declared attributes | input: select decorative motif |
| `#ink` | select; no declared attributes | input: select approved palette option |
| `#save` | button; no declared attributes | click: local SVG request |

- `#shape`: Flower (`Flower`), Diamond (`Diamond`), Circles (`Circles`)
- `#ink`: Dusty rose (`#9a5668`), Indigo (`#494b73`)

## Declared outputs

- `#summary` (span)
- `#seal` (svg)
- `#motif` (g)
- `#initial` (text)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Existing original decorative SVG motif: Flower creates six rotated ellipses, Diamond one path, Circles five outlined circles. Ink applies selected color; initials string uppercased and copied as text into SVG. Summary always DECORATIVE SEAL. Existing explicit export serializes current SVG, no real stamp, official logo, credential, authority or signature validation.

## Edge behavior

Native max length4 constrains text field but uppercase conversion can expand some Unicode strings; no trim or authenticity check. Selecting shape rebuilds motif children; existing initials text remains separately. Export local original SVG only, no raster art, no signing or identity proof; no file produced here.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
