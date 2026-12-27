# Data contract: Garden Lantern Grid

Twelve slots and supply four gold/four rose; clicking uses selected kind or Remove. Same-kind no-op, cap rejection leaves map/history intact; valid placement snapshots prior map, reset also snapshots (even empty), Undo restores prior snapshot. Stock and summary derive from current map, status can remain stale. No real lighting/equipment or construction.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#garden` | `HTMLDivElement` |  |
| `#stock` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

Data stays in source closure/native input/DOM. No external services, real correspondence, private contact data or persistent records. A shared Blob helper is not evidence of a wired export; only actual explicit Download actions write local data. Input strings are literal text. Reload resets.

[Exact baseline source contract](contracts/component.json) · [Native types](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
