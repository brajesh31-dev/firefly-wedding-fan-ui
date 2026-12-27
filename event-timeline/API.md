# Event Timeline: native DOM boundary

The existing selectors, native event handlers and observed output are the source interface, not a module API or custom element.

Two fixed invented sessions. Add trims name, uses start and duration; missing name/time or end beyond midnight rejected, overlap is allowed and each strict overlapping pair listed. Adjacent endpoints do not overlap. Chronological display, Undo pops latest inserted session and cannot remove initial two. Earlier error status may remain after accepted add. No actual calendar, invitation or notification.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLInputElement` | maxlength=32 |
| `#start` | `HTMLInputElement` | type=time |
| `#duration` | `HTMLInputElement` | type=range, min=15, max=120 |
| `#add` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#timeline` | `HTMLDivElement` |  |
| `#conflicts` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

Redraw may replace generated child nodes; avoid cached references. Assigning a value directly does not dispatch the listener's native event. Use compatible unique markup in a dedicated document.

[Machine-readable contract](contracts/component.json) · [Source-only native selector types](types/component.d.ts) · [Script](event-timeline.js)
