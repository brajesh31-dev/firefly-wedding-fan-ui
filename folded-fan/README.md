# Folded Fan

![Existing authorized source illustration](assets/folded-fan.webp)

Open a decorative fan with adjustable angle, rib count and paper color; export the exact geometric design.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Angle 20–160, rib count 3–12 and color rebuild a decorative SVG sector and evenly placed lines. Summary reports angle and ribs; Export current fan outerHTML as folded-fan.svg. No physical manufacturing or material guidance.

SVG colored sector with line ribs and separate summary.

Open [index.html](index.html) or serve the authorized source folder. The deferred [classic script](folded-fan.js) uses document-wide selectors and the page's native controls. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Native controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#angle` | `HTMLInputElement` | type=range, min=20, max=160 |
| `#ribs-count` | `HTMLInputElement` | type=range, min=3, max=12 |
| `#color` | `HTMLSelectElement` |  |
| `#save` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#paper` | `SVGPathElement` |  |
| `#ribs` | `SVGGElement` |  |
| `#fan` | `SVGSVGElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus package metadata/software license only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, types, media. Requires compatible authorized host markup. GitHub package and named release verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/firefly-folded-fan@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Invented benign correspondence, garden and decorative models only.
