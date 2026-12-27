# Garden Path Map

![Existing authorized source illustration](assets/garden-path-map.webp)

Find a modeled shortest route between fictional garden landmarks, close a walkway and inspect the actual alternate route.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Native endpoints and closed-pond flag recompute shortest route on fixed invented undirected weighted graph; drawing highlights path and mock distance text. Closing pond removes adjacent edges; source=destination remains a zero-distance route even isolated. Unreachable distinct destination displays No route. This is a tiny fictional graph puzzle only, not actual route planning/navigation.

Fixed fictional nodes, dashed closed edges and highlighted mock route.

Open [index.html](index.html) or serve the authorized source folder. The deferred [classic script](garden-path-map.js) uses document-wide selectors and the page's native controls. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Native controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#from` | `HTMLSelectElement` |  |
| `#to` | `HTMLSelectElement` |  |
| `#closed` | `HTMLInputElement` | type=checkbox |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#edges` | `SVGGElement` |  |
| `#nodes` | `SVGGElement` |  |
| `#route` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus package metadata/software license only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, types, media. Requires compatible authorized host markup. GitHub package and named release verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/firefly-garden-path-map@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Invented benign correspondence, garden and decorative models only.
