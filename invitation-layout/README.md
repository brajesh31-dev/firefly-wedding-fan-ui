# Invitation Layout

![Existing authorized source illustration](assets/invitation-layout.webp)

Compose a fictional garden invitation on a model paper card, change orientation and typography, and export the exact layout parameters.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Native heading/date/body/align/orientation/size mirror literal text and CSS values. No validation for empty fields, summary fixed PAPER INVITATION. Export currently rendered values as invitation-layout.json with title/date/body/align/orientation/size. It is not sending, booking or publishing an invitation.

Paper preview uses align, data-orientation and title font size.

Open [index.html](index.html) or serve the authorized source folder. The deferred [classic script](invitation-layout.js) uses document-wide selectors and the page's native controls. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Native controls and outputs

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

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus package metadata/software license only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, types, media. Requires compatible authorized host markup. GitHub package and named release verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/firefly-invitation-layout@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Invented benign correspondence, garden and decorative models only.
