# Letter Replies: actual DOM state and data contract

[Implementation](../letter-replies.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#text` | textarea; rows=3; maxlength=120 | read trimmed fictional reply on Add |
| `#add` | button; no declared attributes | click: append nonempty local string |
| `#undo` | button; no declared attributes | click: remove latest local row |
| `#save` | button; no declared attributes | click: local JSON snapshot |

No native select options.

## Declared outputs

- `#summary` (span)
- `#thread` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Original source begins with one fictional reply and alternating two fixed speaker labels in original runtime. Add trims nonempty text and appends, speaker determined by index parity; Undo pops last entry, including initial row. Existing Save serializes whole ordered array of speaker/text, including empty array. Original runtime contains franchise character labels so remains held from strict package. No real recipient, message delivery or personal correspondence.

## Edge behavior

Blank trimmed reply ignored silently. Same text can repeat. Undo reduces count, speaker recomputed by parity. No editing existing rows individually or persistence. Runtime embeds franchise names even without artwork, so strict code-only release held. No export executed.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
