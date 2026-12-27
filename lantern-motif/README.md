# Lantern Motif

![Existing authorized source illustration](assets/lantern-motif.webp)

Decorate a purely illustrative paper lantern with repeated geometric motifs and color; export the original SVG model, not a real lantern construction guide.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Shape Circle/Diamond/Star, 3–9 repeats and shade color rebuild equally positioned SVG motifs. Motif fill fixed, shade color separate. Export current SVG as lantern-art.svg, not physical lantern construction, lighting or other artwork.

Decorative SVG shade and repeated motif nodes.

Open [index.html](index.html) or serve the authorized source folder. The deferred [classic script](lantern-motif.js) uses document-wide selectors and the page's native controls. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Native controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#shape` | `HTMLSelectElement` |  |
| `#n` | `HTMLInputElement` | type=range, min=3, max=9 |
| `#shade-color` | `HTMLSelectElement` |  |
| `#save` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#shade` | `HTMLElement` |  |
| `#motifs` | `SVGGElement` |  |
| `#lantern` | `SVGSVGElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus package metadata/software license only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, types, media. Requires compatible authorized host markup. GitHub package and named release verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/firefly-lantern-motif@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Invented benign correspondence, garden and decorative models only.
