# Envelope Fit

![Existing authorized source illustration](assets/envelope-fit.webp)

Compare a fictional unfolded letter’s width and height with a paper envelope’s interior and determine whether it fits, including optional 90° rotation.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Four invented dimension sliders and Rotate checkbox swap letter width/height only. Centered SVG rectangles share scale from maximum dimensions; Fits when both letter axes <= envelope axes. Equality fits. This is abstract rectangular geometry, not real postal/product manufacture guidance.

Two centered SVG rectangles with shared scale, text fit/size outputs.

Open [index.html](index.html) or serve the authorized source folder. The deferred [classic script](envelope-fit.js) uses document-wide selectors and the page's native controls. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Native controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#ew` | `HTMLInputElement` | type=range, min=80, max=220 |
| `#eh` | `HTMLInputElement` | type=range, min=60, max=180 |
| `#lw` | `HTMLInputElement` | type=range, min=60, max=220 |
| `#lh` | `HTMLInputElement` | type=range, min=50, max=180 |
| `#rotate` | `HTMLInputElement` | type=checkbox |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#outer` | `SVGRectElement` |  |
| `#inner` | `SVGRectElement` |  |
| `#fit` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus package metadata/software license only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, types, media. Requires compatible authorized host markup. GitHub package and named release verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/firefly-envelope-fit@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Invented benign correspondence, garden and decorative models only.
