# Evening Journal

![Existing authorized source illustration](assets/evening-journal.webp)

Create fictional garden journal entries with date, title and text; sort by date, edit, delete, restore and export current notes.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Add requires date and trimmed title/body, IDs monotonic. Sort visible rows by date then ID. Edit loads fields, Save modifies same record and returns Add mode; deletion pushes record to history and cancels edit if same record. Undo restores most recent deleted record only, not additions/edits. Export evening-journal.json sorted array; empty export allowed. Earlier validation status can persist. Fictional notes only.

Dated cards with literal title/body and explicit actions.

Open [index.html](index.html) or serve the authorized source folder. The deferred [classic script](evening-journal.js) uses document-wide selectors and the page's native controls. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Native controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#date` | `HTMLInputElement` | type=date |
| `#title` | `HTMLInputElement` | maxlength=35 |
| `#body` | `HTMLTextAreaElement` | maxlength=200 |
| `#save` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#export` | `HTMLButtonElement` |  |
| `#notes` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#notes` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus package metadata/software license only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, types, media. Requires compatible authorized host markup. GitHub package and named release verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/firefly-evening-journal@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Invented benign correspondence, garden and decorative models only.
