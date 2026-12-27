# Paper Logic Grid: native DOM API

[Source](index.html) · [Runtime](paper-logic-grid.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#undo` | button; no declared attributes | click: restore prior matrix |
| `#clear` | button; no declared attributes | click: push snapshot then unknown all |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#matrix` (div)
- `#status` (p) role=status

Three toy items and three places form nine states0 unknown,1 excluded,2 confirmed. Click cycles state mod3, with confirmation setting other cells in same row or column to excluded. Snapshot every click. Summary counts confirmed. Undo restores previous full matrix; Clear pushes snapshot and empties. A local constraint-marking exercise, not investigation, evidence, real assignment or decision support.

Confirmed status automatically overwrites existing conflicting confirmations, not reject. Cycling confirmed back to unknown does not undo other exclusions; use Undo to restore exact snapshot. Clear can be undone; no validation of complete puzzle or underlying factual inference. No export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
