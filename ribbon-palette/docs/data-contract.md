# Ribbon Palette: actual DOM state and data contract

[Implementation](../ribbon-palette.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#hue` | input; type=range; min=0; max=359; value=340 | input: choose base hue |
| `#sat` | input; type=range; min=0; max=100; value=45 | input: choose shared saturation |
| `#light` | input; type=range; min=20; max=80; value=60 | input: choose shared lightness |
| `#swap` | button; no declared attributes | click: complement hue |
| `#save` | button; no declared attributes | click: local JSON snapshot |

No native select options.

## Declared outputs

- `#summary` (span)
- `#base` (div)
- `#other` (div)
- `#values` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Three native HSL ranges hue0–359, sat0–100, light20–80. Complement hue = (h+180) mod360, same saturation/lightness; CSS background pair. Swap sets complement as base; second swap returns initial hue. Existing Save calls draw and serializes hue, complement, saturation, lightness and both CSS strings. Digital model, not actual textiles, material pigment or printing.

## Edge behavior

Contrast/perception not measured by opposite hue. Native bounded values only, modulo wraps. JSON is CSS settings, not a picture or recipe; no material or physical color advice. Existing export not executed in review.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
