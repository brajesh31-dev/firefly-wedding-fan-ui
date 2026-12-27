# Garden Lantern Grid: native DOM boundary

The existing selectors, native event handlers and observed output are the source interface, not a module API or custom element.

Twelve slots and supply four gold/four rose; clicking uses selected kind or Remove. Same-kind no-op, cap rejection leaves map/history intact; valid placement snapshots prior map, reset also snapshots (even empty), Undo restores prior snapshot. Stock and summary derive from current map, status can remain stale. No real lighting/equipment or construction.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#kind` | `HTMLSelectElement` |  |
| `#garden` | `HTMLDivElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#garden` | `HTMLDivElement` |  |
| `#stock` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

Redraw may replace generated child nodes; avoid cached references. Assigning a value directly does not dispatch the listener's native event. Use compatible unique markup in a dedicated document.

[Machine-readable contract](contracts/component.json) · [Source-only native selector types](types/component.d.ts) · [Script](garden-lantern-grid.js)
