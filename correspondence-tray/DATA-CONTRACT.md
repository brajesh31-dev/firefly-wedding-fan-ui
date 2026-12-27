# Data contract: Correspondence Tray

Four fixed invented letters initially in Inbox/Drafts/Filed. Move changes selected letter folder; same-folder request no-op, not snapshot. Successful move snapshots map; Undo restores prior map, disabled empty. Letter text remains fixed, summary always four. No sending, private email or real correspondence.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#trays` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Data stays in source closure/native input/DOM. No external services, real correspondence, private contact data or persistent records. A shared Blob helper is not evidence of a wired export; only actual explicit Download actions write local data. Input strings are literal text. Reload resets.

[Exact baseline source contract](contracts/component.json) · [Native types](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
