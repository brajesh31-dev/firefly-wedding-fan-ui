# Venue Estimate: actual DOM state and data contract

[Implementation](../venue-estimate.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#hours` | input; type=range; min=1; max=6; value=3 | input: choose toy hours |
| `#tables` | input; type=range; min=1; max=5; value=2 | input: choose toy table count |
| `#lantern` | input; type=checkbox; checked=None | input: fixed decoration points toggle |
| `#save` | button; no declared attributes | click: local JSON snapshot |

No native select options.

## Declared outputs

- `#summary` (span)
- `#receipt` (div)
- `#total` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Native hours1–6, tables1–5 and decorative lantern checkbox. Fictional model points venue=6×hours, table=3×tables, decor=4 if checked else0. Total sum; draw creates three text rows and existing Save serializes inputs and computed fields. Default3 hours,2 tables, lantern on gives28 points. No currency, pricing quote, reservation, purchase or actual event planning.

## Edge behavior

Model points not market prices or actual booking rates. Native ranges constrain values; decorative checkbox adds fixed points, not actual equipment requirement. Export JSON includes local hours,tables,lantern,venue,table,decor,total; no real record. No export performed.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
