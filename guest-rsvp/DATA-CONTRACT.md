# Data contract: Guest RSVP

Three fixed fictional named franchise records in JS, cyclic Awaiting→Attending→Declined→Awaiting on row button. Add trims and rejects case-insensitive duplicates, default Awaiting, input retained. Export guest-replies.json maps name/reply strings. No actual contact, invitation, attendance or personal records. Held source-only.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#guests` | `HTMLDivElement` |  |
| `#tally` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

Data stays in source closure/native input/DOM. No external services, real correspondence, private contact data or persistent records. A shared Blob helper is not evidence of a wired export; only actual explicit Download actions write local data. Input strings are literal text. Reload resets.

[Exact baseline source contract](contracts/component.json) · [Native types](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
