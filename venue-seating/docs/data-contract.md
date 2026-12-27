# Venue Seating: actual DOM state and data contract

[Implementation](../venue-seating.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#guest` | select; no declared attributes | read existing source preset on Assign |
| `#table` | select; no declared attributes | read fictional table group |
| `#assign` | button; no declared attributes | click: transfer if available |
| `#undo` | button; no declared attributes | click: restore prior seats |

- `#guest`: Satoko (`Satoko`), Shinpei (`Shinpei`), Hana (`Hana`), Ren (`Ren`), Yui (`Yui`)
- `#table`: Garden (`Garden`), Lantern (`Lantern`)

## Declared outputs

- `#summary` (span)
- `#tables` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Two fictional groups Garden capacity3, Lantern capacity2. Five fixed source character presets, initially two assigned. Assign selected guest/table, reject same-table as no-op or full target with status; successful assignment snapshots seat object before update. A move from other table transfers rather than duplicates. Summary count assigned guest keys; Undo restores prior object. Original runtime embeds franchise names, held from strict new distribution. No real booking or seat availability service.

## Edge behavior

Same table no-op does not push history. Full target rejects even if moving from other; after successful move previous table frees a place. Undo restores snapshot but not native selections. Named fictional character presets reside in runtime itself, so no new registry install even if art omitted. No actual reservation, invitation or file export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
