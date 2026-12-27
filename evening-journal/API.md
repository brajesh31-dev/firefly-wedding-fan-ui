# Evening Journal: native DOM boundary

The existing selectors, native event handlers and observed output are the source interface, not a module API or custom element.

Add requires date and trimmed title/body, IDs monotonic. Sort visible rows by date then ID. Edit loads fields, Save modifies same record and returns Add mode; deletion pushes record to history and cancels edit if same record. Undo restores most recent deleted record only, not additions/edits. Export evening-journal.json sorted array; empty export allowed. Earlier validation status can persist. Fictional notes only.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#date` | `HTMLInputElement` | type=date |
| `#title` | `HTMLInputElement` | maxlength=35 |
| `#body` | `HTMLTextAreaElement` | maxlength=200 |
| `#save` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#export` | `HTMLButtonElement` |  |
| `#notes` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#notes` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

Redraw may replace generated child nodes; avoid cached references. Assigning a value directly does not dispatch the listener's native event. Use compatible unique markup in a dedicated document.

[Machine-readable contract](contracts/component.json) · [Source-only native selector types](types/component.d.ts) · [Script](evening-journal.js)
