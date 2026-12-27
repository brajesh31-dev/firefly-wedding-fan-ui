# Thread Spools: actual DOM state and data contract

[Implementation](../thread-spools.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#color` | select; no declared attributes | read selected spool on Reserve |
| `#length` | input; type=range; min=1; max=8; value=3 | read toy reserve count |
| `#use` | button; no declared attributes | click: reserve if within remaining |
| `#undo` | button; no declared attributes | click: pop prior used snapshot |

- `#color`: Rose (`Rose`), Gold (`Gold`), Indigo (`Indigo`)

## Declared outputs

- `#summary` (span)
- `#spools` (div)
- `#total` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Fixed fictional inventory capacities Rose12, Gold10, Indigo9. Selected native length1–8 reserved on button activation if does not exceed remaining. Successful reserve snapshots used object; Undo pops prior snapshot. Bars show remaining/initial fraction, text remaining per category, total reserved. No actual thread, purchase, production or inventory service.

## Edge behavior

Length and color changes alone do not reserve. Reject before adding snapshot. Undo restores all used counts but not active controls, and old warning not explicitly cleared. Native range/select constrain normal model; no real material measurement, craft guidance, orders or export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
