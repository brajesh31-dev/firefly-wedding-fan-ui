# Firefly Pattern

![Existing authorized source illustration](assets/firefly-pattern.webp)

Arrange a decorative field of glowing firefly dots by count, hue and spread; pause or resume purely visual animation, respecting reduced motion.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Count 4–24, spread and color rebuild deterministic abstract circular dots. Pause toggles field dataset and button label, not count; changing visual values while paused redraws dots and preserves pause flag. CSS animation timing restarts on recreated elements. Not living insects, environmental model or generated sound.

SVG circles, staggered glow delay and visual density.

Open [index.html](index.html) or serve the authorized source folder. The deferred [classic script](firefly-pattern.js) uses document-wide selectors and the page's native controls. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Native controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#count` | `HTMLInputElement` | type=range, min=4, max=24 |
| `#spread` | `HTMLInputElement` | type=range, min=30, max=115 |
| `#color` | `HTMLSelectElement` |  |
| `#pause` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#dots` | `SVGGElement` |  |
| `#field` | `SVGSVGElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus package metadata/software license only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, types, media. Requires compatible authorized host markup. GitHub package and named release verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/firefly-firefly-pattern@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Invented benign correspondence, garden and decorative models only.
