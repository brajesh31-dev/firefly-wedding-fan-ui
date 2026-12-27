# Venue Estimate: native DOM API

[Source](index.html) · [Runtime](venue-estimate.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#hours` | input; type=range; min=1; max=6; value=3 | input: choose toy hours |
| `#tables` | input; type=range; min=1; max=5; value=2 | input: choose toy table count |
| `#lantern` | input; type=checkbox; checked=None | input: fixed decoration points toggle |
| `#save` | button; no declared attributes | click: local JSON snapshot |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#receipt` (div)
- `#total` (p)
- `#status` (p) role=status

Native hours1–6, tables1–5 and decorative lantern checkbox. Fictional model points venue=6×hours, table=3×tables, decor=4 if checked else0. Total sum; draw creates three text rows and existing Save serializes inputs and computed fields. Default3 hours,2 tables, lantern on gives28 points. No currency, pricing quote, reservation, purchase or actual event planning.

Model points not market prices or actual booking rates. Native ranges constrain values; decorative checkbox adds fixed points, not actual equipment requirement. Export JSON includes local hours,tables,lantern,venue,table,decor,total; no real record. No export performed.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
