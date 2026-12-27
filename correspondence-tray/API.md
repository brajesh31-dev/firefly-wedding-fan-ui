# Correspondence Tray: native DOM boundary

The existing selectors, native event handlers and observed output are the source interface, not a module API or custom element.

Four fixed invented letters initially in Inbox/Drafts/Filed. Move changes selected letter folder; same-folder request no-op, not snapshot. Successful move snapshots map; Undo restores prior map, disabled empty. Letter text remains fixed, summary always four. No sending, private email or real correspondence.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#letter` | `HTMLSelectElement` |  |
| `#folder` | `HTMLSelectElement` |  |
| `#file` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#trays` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw may replace generated child nodes; avoid cached references. Assigning a value directly does not dispatch the listener's native event. Use compatible unique markup in a dedicated document.

[Machine-readable contract](contracts/component.json) · [Source-only native selector types](types/component.d.ts) · [Script](correspondence-tray.js)
