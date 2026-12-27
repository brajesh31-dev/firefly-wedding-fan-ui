# Correspondence Tray

![Existing authorized source illustration](assets/correspondence-tray.webp)

File sample sealed correspondence into three trays, preserve the total letter count, and undo the latest filing.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Four fixed invented letters initially in Inbox/Drafts/Filed. Move changes selected letter folder; same-folder request no-op, not snapshot. Successful move snapshots map; Undo restores prior map, disabled empty. Letter text remains fixed, summary always four. No sending, private email or real correspondence.

Three folder cards, envelope rows and folder counts.

Open [index.html](index.html) or serve the authorized source folder. The deferred [classic script](correspondence-tray.js) uses document-wide selectors and the page's native controls. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Native controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#letter` | `HTMLSelectElement` |  |
| `#folder` | `HTMLSelectElement` |  |
| `#file` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#trays` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus package metadata/software license only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, types, media. Requires compatible authorized host markup. GitHub package and named release verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/firefly-correspondence-tray@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Invented benign correspondence, garden and decorative models only.
