# Ribbon Palette: native DOM API

[Source](index.html) · [Runtime](ribbon-palette.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#hue` | input; type=range; min=0; max=359; value=340 | input: choose base hue |
| `#sat` | input; type=range; min=0; max=100; value=45 | input: choose shared saturation |
| `#light` | input; type=range; min=20; max=80; value=60 | input: choose shared lightness |
| `#swap` | button; no declared attributes | click: complement hue |
| `#save` | button; no declared attributes | click: local JSON snapshot |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#base` (div)
- `#other` (div)
- `#values` (p)
- `#status` (p) role=status

Three native HSL ranges hue0–359, sat0–100, light20–80. Complement hue = (h+180) mod360, same saturation/lightness; CSS background pair. Swap sets complement as base; second swap returns initial hue. Existing Save calls draw and serializes hue, complement, saturation, lightness and both CSS strings. Digital model, not actual textiles, material pigment or printing.

Contrast/perception not measured by opposite hue. Native bounded values only, modulo wraps. JSON is CSS settings, not a picture or recipe; no material or physical color advice. Existing export not executed in review.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
