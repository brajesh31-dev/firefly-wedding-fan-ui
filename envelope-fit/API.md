# Envelope Fit: native DOM boundary

The existing selectors, native event handlers and observed output are the source interface, not a module API or custom element.

Four invented dimension sliders and Rotate checkbox swap letter width/height only. Centered SVG rectangles share scale from maximum dimensions; Fits when both letter axes <= envelope axes. Equality fits. This is abstract rectangular geometry, not real postal/product manufacture guidance.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#ew` | `HTMLInputElement` | type=range, min=80, max=220 |
| `#eh` | `HTMLInputElement` | type=range, min=60, max=180 |
| `#lw` | `HTMLInputElement` | type=range, min=60, max=220 |
| `#lh` | `HTMLInputElement` | type=range, min=50, max=180 |
| `#rotate` | `HTMLInputElement` | type=checkbox |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#outer` | `SVGRectElement` |  |
| `#inner` | `SVGRectElement` |  |
| `#fit` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw may replace generated child nodes; avoid cached references. Assigning a value directly does not dispatch the listener's native event. Use compatible unique markup in a dedicated document.

[Machine-readable contract](contracts/component.json) · [Source-only native selector types](types/component.d.ts) · [Script](envelope-fit.js)
