# Data contract: Invitation Layout

Native heading/date/body/align/orientation/size mirror literal text and CSS values. No validation for empty fields, summary fixed PAPER INVITATION. Export currently rendered values as invitation-layout.json with title/date/body/align/orientation/size. It is not sending, booking or publishing an invitation.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#card` | `HTMLElement` |  |
| `#title` | `HTMLHeadingElement` |  |
| `#date` | `HTMLParagraphElement` |  |
| `#body` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Data stays in source closure/native input/DOM. No external services, real correspondence, private contact data or persistent records. A shared Blob helper is not evidence of a wired export; only actual explicit Download actions write local data. Input strings are literal text. Reload resets.

[Exact baseline source contract](contracts/component.json) · [Native types](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
