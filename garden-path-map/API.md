# Garden Path Map: native DOM boundary

The existing selectors, native event handlers and observed output are the source interface, not a module API or custom element.

Native endpoints and closed-pond flag recompute shortest route on fixed invented undirected weighted graph; drawing highlights path and mock distance text. Closing pond removes adjacent edges; source=destination remains a zero-distance route even isolated. Unreachable distinct destination displays No route. This is a tiny fictional graph puzzle only, not actual route planning/navigation.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#from` | `HTMLSelectElement` |  |
| `#to` | `HTMLSelectElement` |  |
| `#closed` | `HTMLInputElement` | type=checkbox |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#edges` | `SVGGElement` |  |
| `#nodes` | `SVGGElement` |  |
| `#route` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw may replace generated child nodes; avoid cached references. Assigning a value directly does not dispatch the listener's native event. Use compatible unique markup in a dedicated document.

[Machine-readable contract](contracts/component.json) · [Source-only native selector types](types/component.d.ts) · [Script](garden-path-map.js)
