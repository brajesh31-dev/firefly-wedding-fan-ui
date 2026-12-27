# Data contract: Evening Journal

Add requires date and trimmed title/body, IDs monotonic. Sort visible rows by date then ID. Edit loads fields, Save modifies same record and returns Add mode; deletion pushes record to history and cancels edit if same record. Undo restores most recent deleted record only, not additions/edits. Export evening-journal.json sorted array; empty export allowed. Earlier validation status can persist. Fictional notes only.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#notes` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

Data stays in source closure/native input/DOM. No external services, real correspondence, private contact data or persistent records. A shared Blob helper is not evidence of a wired export; only actual explicit Download actions write local data. Input strings are literal text. Reload resets.

[Exact baseline source contract](contracts/component.json) · [Native types](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
