# Data contract: Event Timeline

Two fixed invented sessions. Add trims name, uses start and duration; missing name/time or end beyond midnight rejected, overlap is allowed and each strict overlapping pair listed. Adjacent endpoints do not overlap. Chronological display, Undo pops latest inserted session and cannot remove initial two. Earlier error status may remain after accepted add. No actual calendar, invitation or notification.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#timeline` | `HTMLDivElement` |  |
| `#conflicts` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

Data stays in source closure/native input/DOM. No external services, real correspondence, private contact data or persistent records. A shared Blob helper is not evidence of a wired export; only actual explicit Download actions write local data. Input strings are literal text. Reload resets.

[Exact baseline source contract](contracts/component.json) · [Native types](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
