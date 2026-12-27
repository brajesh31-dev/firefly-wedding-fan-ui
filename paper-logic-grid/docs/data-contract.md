# Paper Logic Grid: actual DOM state and data contract

[Implementation](../paper-logic-grid.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#undo` | button; no declared attributes | click: restore prior matrix |
| `#clear` | button; no declared attributes | click: push snapshot then unknown all |

No native select options.

## Declared outputs

- `#summary` (span)
- `#matrix` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Three toy items and three places form nine states0 unknown,1 excluded,2 confirmed. Click cycles state mod3, with confirmation setting other cells in same row or column to excluded. Snapshot every click. Summary counts confirmed. Undo restores previous full matrix; Clear pushes snapshot and empties. A local constraint-marking exercise, not investigation, evidence, real assignment or decision support.

## Edge behavior

Confirmed status automatically overwrites existing conflicting confirmations, not reject. Cycling confirmed back to unknown does not undo other exclusions; use Undo to restore exact snapshot. Clear can be undone; no validation of complete puzzle or underlying factual inference. No export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
