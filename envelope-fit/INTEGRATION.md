# Integrating Envelope Fit

Verified GitHub strict v0.1.0 exact original JS/CSS plus package metadata/software license only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, types, media. Requires compatible authorized host markup. GitHub package and named release verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/firefly-envelope-fit@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Keep [source markup](index.html) as the native ID contract, load [CSS](envelope-fit.css) and deferred [classic script](envelope-fit.js) after markup exists. Use independent page/iframe isolation; document-wide IDs make multiple same-document instances unsupported. No runtime imports or custom event API. Existing artwork is source-only.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#ew` | `HTMLInputElement` | type=range, min=80, max=220 |
| `#eh` | `HTMLInputElement` | type=range, min=60, max=180 |
| `#lw` | `HTMLInputElement` | type=range, min=60, max=220 |
| `#lh` | `HTMLInputElement` | type=range, min=50, max=180 |
| `#rotate` | `HTMLInputElement` | type=checkbox |

Four invented dimension sliders and Rotate checkbox swap letter width/height only. Centered SVG rectangles share scale from maximum dimensions; Fits when both letter axes <= envelope axes. Equality fits. This is abstract rectangular geometry, not real postal/product manufacture guidance.

Host persistence or any other service is explicitly separate. Use invented nonprivate values. [API](API.md) · [Data contract](DATA-CONTRACT.md)
