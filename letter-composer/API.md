# Letter Composer: native DOM API

[Source](index.html) · [Runtime](letter-composer.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#to` | input; value=Garden friend; maxlength=40 | input: mirror recipient |
| `#body` | textarea; rows=4; maxlength=280 | input: mirror literal body and counts |
| `#from` | input; value=Satoko; maxlength=30 | input: mirror sender |
| `#tone` | select; no declared attributes | input: set background |
| `#save` | button; no declared attributes | click: local plaintext download |

- `#tone`: Cream (`#fff1d0`), Rose (`#f1d9dc`), Mist (`#e0e1ea`)

Declared output nodes:

- `#summary` (span)
- `#letter` (article)
- `#salutation` (small)
- `#preview` (p)
- `#sign` (p)
- `#count` (p)
- `#status` (p) role=status

Four native fields provide recipient, body, sender and paper tone. Preview mirrors salutation Dear [recipient], body verbatim, signature From [sender], chosen background. Count uses trimmed whitespace-delimited words, JavaScript UTF-16 body.length and newline split (empty body has0 lines). Summary always LOCAL LETTER; no send, delivery or external communication. Existing explicit local plain-text download concatenates salutation, body, signature; no visual background or artwork included.

Count applies to body only, not recipient or signature; whitespace-only body yields0 words but nonzero characters and line count. Native maxlength constrains normal editing, not separate validation. Host HTML default sender includes a fictional character preset; generic original JS reads host field only, so new code-only host supplies neutral fictional sender. No download executed.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
