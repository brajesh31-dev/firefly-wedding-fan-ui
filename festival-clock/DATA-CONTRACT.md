# Data contract: Festival Clock

Native time and offset -180..180 minutes determine mock time modulo one day; textual previous/same/next day and decorative hands update. Blank time returns without redraw, so previous readout stays visible. Restore sets 23:45 and +30. Not current local time, timezone system or real scheduling prediction.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#ticks` | `SVGGElement` |  |
| `#hour` | `SVGLineElement` |  |
| `#minute` | `SVGLineElement` |  |
| `#readout` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Data stays in source closure/native input/DOM. No external services, real correspondence, private contact data or persistent records. A shared Blob helper is not evidence of a wired export; only actual explicit Download actions write local data. Input strings are literal text. Reload resets.

[Exact baseline source contract](contracts/component.json) · [Native types](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
