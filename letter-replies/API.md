# Letter Replies: native DOM API

[Source](index.html) · [Runtime](letter-replies.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#text` | textarea; rows=3; maxlength=120 | read trimmed fictional reply on Add |
| `#add` | button; no declared attributes | click: append nonempty local string |
| `#undo` | button; no declared attributes | click: remove latest local row |
| `#save` | button; no declared attributes | click: local JSON snapshot |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#thread` (div)
- `#status` (p) role=status

Original source begins with one fictional reply and alternating two fixed speaker labels in original runtime. Add trims nonempty text and appends, speaker determined by index parity; Undo pops last entry, including initial row. Existing Save serializes whole ordered array of speaker/text, including empty array. Original runtime contains franchise character labels so remains held from strict package. No real recipient, message delivery or personal correspondence.

Blank trimmed reply ignored silently. Same text can repeat. Undo reduces count, speaker recomputed by parity. No editing existing rows individually or persistence. Runtime embeds franchise names even without artwork, so strict code-only release held. No export executed.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
