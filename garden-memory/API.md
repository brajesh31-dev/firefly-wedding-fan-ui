# Garden Memory: native DOM boundary

The existing selectors, native event handlers and observed output are the source interface, not a module API or custom element.

Fixed eight word cards, second distinct reveal increments attempts; matched pair remains visible disabled, mismatch locks all until Close mismatch. Hide disabled for a single reveal; Restart clears attempts/open/matched and retains deck. Pure memory game.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#board` | `HTMLDivElement` |  |
| `#hide` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#board` | `HTMLDivElement` |  |
| `#result` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw may replace generated child nodes; avoid cached references. Assigning a value directly does not dispatch the listener's native event. Use compatible unique markup in a dedicated document.

[Machine-readable contract](contracts/component.json) · [Source-only native selector types](types/component.d.ts) · [Script](garden-memory.js)
