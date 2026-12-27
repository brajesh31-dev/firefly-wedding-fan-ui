# Lantern Motif: native DOM boundary

The existing selectors, native event handlers and observed output are the source interface, not a module API or custom element.

Shape Circle/Diamond/Star, 3–9 repeats and shade color rebuild equally positioned SVG motifs. Motif fill fixed, shade color separate. Export current SVG as lantern-art.svg, not physical lantern construction, lighting or other artwork.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#shape` | `HTMLSelectElement` |  |
| `#n` | `HTMLInputElement` | type=range, min=3, max=9 |
| `#shade-color` | `HTMLSelectElement` |  |
| `#save` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#shade` | `HTMLElement` |  |
| `#motifs` | `SVGGElement` |  |
| `#lantern` | `SVGSVGElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw may replace generated child nodes; avoid cached references. Assigning a value directly does not dispatch the listener's native event. Use compatible unique markup in a dedicated document.

[Machine-readable contract](contracts/component.json) · [Source-only native selector types](types/component.d.ts) · [Script](lantern-motif.js)
