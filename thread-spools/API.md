# Thread Spools: native DOM API

[Source](index.html) · [Runtime](thread-spools.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#color` | select; no declared attributes | read selected spool on Reserve |
| `#length` | input; type=range; min=1; max=8; value=3 | read toy reserve count |
| `#use` | button; no declared attributes | click: reserve if within remaining |
| `#undo` | button; no declared attributes | click: pop prior used snapshot |

- `#color`: Rose (`Rose`), Gold (`Gold`), Indigo (`Indigo`)

Declared output nodes:

- `#summary` (span)
- `#spools` (div)
- `#total` (p)
- `#status` (p) role=status

Fixed fictional inventory capacities Rose12, Gold10, Indigo9. Selected native length1–8 reserved on button activation if does not exceed remaining. Successful reserve snapshots used object; Undo pops prior snapshot. Bars show remaining/initial fraction, text remaining per category, total reserved. No actual thread, purchase, production or inventory service.

Length and color changes alone do not reserve. Reject before adding snapshot. Undo restores all used counts but not active controls, and old warning not explicitly cleared. Native range/select constrain normal model; no real material measurement, craft guidance, orders or export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
