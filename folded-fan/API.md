# Folded Fan: native DOM boundary

The existing selectors, native event handlers and observed output are the source interface, not a module API or custom element.

Angle 20–160, rib count 3–12 and color rebuild a decorative SVG sector and evenly placed lines. Summary reports angle and ribs; Export current fan outerHTML as folded-fan.svg. No physical manufacturing or material guidance.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#angle` | `HTMLInputElement` | type=range, min=20, max=160 |
| `#ribs-count` | `HTMLInputElement` | type=range, min=3, max=12 |
| `#color` | `HTMLSelectElement` |  |
| `#save` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#paper` | `SVGPathElement` |  |
| `#ribs` | `SVGGElement` |  |
| `#fan` | `SVGSVGElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw may replace generated child nodes; avoid cached references. Assigning a value directly does not dispatch the listener's native event. Use compatible unique markup in a dedicated document.

[Machine-readable contract](contracts/component.json) · [Source-only native selector types](types/component.d.ts) · [Script](folded-fan.js)
