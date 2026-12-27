# Guest RSVP: native DOM boundary

The existing selectors, native event handlers and observed output are the source interface, not a module API or custom element.

Three fixed fictional named franchise records in JS, cyclic Awaiting→Attending→Declined→Awaiting on row button. Add trims and rejects case-insensitive duplicates, default Awaiting, input retained. Export guest-replies.json maps name/reply strings. No actual contact, invitation, attendance or personal records. Held source-only.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLInputElement` | maxlength=30 |
| `#add` | `HTMLButtonElement` |  |
| `#save` | `HTMLButtonElement` |  |
| `#guests` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#guests` | `HTMLDivElement` |  |
| `#tally` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

Redraw may replace generated child nodes; avoid cached references. Assigning a value directly does not dispatch the listener's native event. Use compatible unique markup in a dedicated document.

[Machine-readable contract](contracts/component.json) · [Source-only native selector types](types/component.d.ts) · [Script](guest-rsvp.js)
