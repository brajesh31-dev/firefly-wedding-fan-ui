# Invitation Layout: native DOM boundary

The existing selectors, native event handlers and observed output are the source interface, not a module API or custom element.

Native heading/date/body/align/orientation/size mirror literal text and CSS values. No validation for empty fields, summary fixed PAPER INVITATION. Export currently rendered values as invitation-layout.json with title/date/body/align/orientation/size. It is not sending, booking or publishing an invitation.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#heading` | `HTMLInputElement` | maxlength=40 |
| `#day` | `HTMLInputElement` | type=date |
| `#message` | `HTMLTextAreaElement` | maxlength=120 |
| `#align` | `HTMLSelectElement` |  |
| `#orientation` | `HTMLSelectElement` |  |
| `#size` | `HTMLInputElement` | type=range, min=20, max=40 |
| `#export` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#card` | `HTMLElement` |  |
| `#title` | `HTMLHeadingElement` |  |
| `#date` | `HTMLParagraphElement` |  |
| `#body` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw may replace generated child nodes; avoid cached references. Assigning a value directly does not dispatch the listener's native event. Use compatible unique markup in a dedicated document.

[Machine-readable contract](contracts/component.json) · [Source-only native selector types](types/component.d.ts) · [Script](invitation-layout.js)
