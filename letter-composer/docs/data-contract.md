# Letter Composer: actual DOM state and data contract

[Implementation](../letter-composer.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#to` | input; value=Garden friend; maxlength=40 | input: mirror recipient |
| `#body` | textarea; rows=4; maxlength=280 | input: mirror literal body and counts |
| `#from` | input; value=Satoko; maxlength=30 | input: mirror sender |
| `#tone` | select; no declared attributes | input: set background |
| `#save` | button; no declared attributes | click: local plaintext download |

- `#tone`: Cream (`#fff1d0`), Rose (`#f1d9dc`), Mist (`#e0e1ea`)

## Declared outputs

- `#summary` (span)
- `#letter` (article)
- `#salutation` (small)
- `#preview` (p)
- `#sign` (p)
- `#count` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Four native fields provide recipient, body, sender and paper tone. Preview mirrors salutation Dear [recipient], body verbatim, signature From [sender], chosen background. Count uses trimmed whitespace-delimited words, JavaScript UTF-16 body.length and newline split (empty body has0 lines). Summary always LOCAL LETTER; no send, delivery or external communication. Existing explicit local plain-text download concatenates salutation, body, signature; no visual background or artwork included.

## Edge behavior

Count applies to body only, not recipient or signature; whitespace-only body yields0 words but nonzero characters and line count. Native maxlength constrains normal editing, not separate validation. Host HTML default sender includes a fictional character preset; generic original JS reads host field only, so new code-only host supplies neutral fictional sender. No download executed.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
