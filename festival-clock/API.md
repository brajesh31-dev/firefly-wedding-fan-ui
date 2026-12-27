# Festival Clock: native DOM boundary

The existing selectors, native event handlers and observed output are the source interface, not a module API or custom element.

Native time and offset -180..180 minutes determine mock time modulo one day; textual previous/same/next day and decorative hands update. Blank time returns without redraw, so previous readout stays visible. Restore sets 23:45 and +30. Not current local time, timezone system or real scheduling prediction.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#time` | `HTMLInputElement` | type=time |
| `#offset` | `HTMLInputElement` | type=range, min=-180, max=180 |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#ticks` | `SVGGElement` |  |
| `#hour` | `SVGLineElement` |  |
| `#minute` | `SVGLineElement` |  |
| `#readout` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw may replace generated child nodes; avoid cached references. Assigning a value directly does not dispatch the listener's native event. Use compatible unique markup in a dedicated document.

[Machine-readable contract](contracts/component.json) · [Source-only native selector types](types/component.d.ts) · [Script](festival-clock.js)
