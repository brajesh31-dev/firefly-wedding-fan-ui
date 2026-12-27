# Firefly Pattern: native DOM boundary

The existing selectors, native event handlers and observed output are the source interface, not a module API or custom element.

Count 4–24, spread and color rebuild deterministic abstract circular dots. Pause toggles field dataset and button label, not count; changing visual values while paused redraws dots and preserves pause flag. CSS animation timing restarts on recreated elements. Not living insects, environmental model or generated sound.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#count` | `HTMLInputElement` | type=range, min=4, max=24 |
| `#spread` | `HTMLInputElement` | type=range, min=30, max=115 |
| `#color` | `HTMLSelectElement` |  |
| `#pause` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#dots` | `SVGGElement` |  |
| `#field` | `SVGSVGElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw may replace generated child nodes; avoid cached references. Assigning a value directly does not dispatch the listener's native event. Use compatible unique markup in a dedicated document.

[Machine-readable contract](contracts/component.json) · [Source-only native selector types](types/component.d.ts) · [Script](firefly-pattern.js)
