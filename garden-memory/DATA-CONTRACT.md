# Data contract: Garden Memory

Fixed eight word cards, second distinct reveal increments attempts; matched pair remains visible disabled, mismatch locks all until Close mismatch. Hide disabled for a single reveal; Restart clears attempts/open/matched and retains deck. Pure memory game.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#board` | `HTMLDivElement` |  |
| `#result` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Data stays in source closure/native input/DOM. No external services, real correspondence, private contact data or persistent records. A shared Blob helper is not evidence of a wired export; only actual explicit Download actions write local data. Input strings are literal text. Reload resets.

[Exact baseline source contract](contracts/component.json) · [Native types](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
