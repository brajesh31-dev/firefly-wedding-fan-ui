# Table Fabric Contrast: native DOM API

[Source](index.html) · [Runtime](table-fabric-contrast.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#paper` | input; type=color; value=#f0d2d8 | input: native background color |
| `#ink` | input; type=color; value=#353854 | input: native foreground color |
| `#swap` | button; no declared attributes | click: swap selected values |
| `#bw` | button; no declared attributes | click: set white paper black ink |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#sample` (div)
- `#ratio` (p)
- `#status` (p) role=status

Two native color selectors, relative luminance from normalized sRGB channels and model threshold. Ratio=(lighter+.05)/(darker+.05); display two decimals, classification unrounded ≥4.5 label NORMAL TEXT AA else LOW CONTRAST. Swap reverses colors but ratio invariant; preset white/black. Numeric model is not full accessibility compliance, physical textile contrast or lighting evaluation.

Threshold uses full unrounded model ratio, not printed text. Swap invariant even with different foreground/background effect. Native hex values expected; arbitrary strings not accepted calibration inputs. No physical material guidance, standards certification, export or measuring equipment.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
