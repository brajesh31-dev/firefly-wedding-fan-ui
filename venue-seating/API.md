# Venue Seating: native DOM API

[Source](index.html) · [Runtime](venue-seating.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#guest` | select; no declared attributes | read existing source preset on Assign |
| `#table` | select; no declared attributes | read fictional table group |
| `#assign` | button; no declared attributes | click: transfer if available |
| `#undo` | button; no declared attributes | click: restore prior seats |

- `#guest`: Satoko (`Satoko`), Shinpei (`Shinpei`), Hana (`Hana`), Ren (`Ren`), Yui (`Yui`)
- `#table`: Garden (`Garden`), Lantern (`Lantern`)

Declared output nodes:

- `#summary` (span)
- `#tables` (div)
- `#status` (p) role=status

Two fictional groups Garden capacity3, Lantern capacity2. Five fixed source character presets, initially two assigned. Assign selected guest/table, reject same-table as no-op or full target with status; successful assignment snapshots seat object before update. A move from other table transfers rather than duplicates. Summary count assigned guest keys; Undo restores prior object. Original runtime embeds franchise names, held from strict new distribution. No real booking or seat availability service.

Same table no-op does not push history. Full target rejects even if moving from other; after successful move previous table frees a place. Undo restores snapshot but not native selections. Named fictional character presets reside in runtime itself, so no new registry install even if art omitted. No actual reservation, invitation or file export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
