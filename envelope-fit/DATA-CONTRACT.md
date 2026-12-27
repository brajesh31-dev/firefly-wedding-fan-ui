# Data contract: Envelope Fit

Four invented dimension sliders and Rotate checkbox swap letter width/height only. Centered SVG rectangles share scale from maximum dimensions; Fits when both letter axes <= envelope axes. Equality fits. This is abstract rectangular geometry, not real postal/product manufacture guidance.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#outer` | `SVGRectElement` |  |
| `#inner` | `SVGRectElement` |  |
| `#fit` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Data stays in source closure/native input/DOM. No external services, real correspondence, private contact data or persistent records. A shared Blob helper is not evidence of a wired export; only actual explicit Download actions write local data. Input strings are literal text. Reload resets.

[Exact baseline source contract](contracts/component.json) · [Native types](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
