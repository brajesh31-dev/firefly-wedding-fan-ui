# Integrating Lantern Motif

Verified GitHub strict v0.1.0 exact original JS/CSS plus package metadata/software license only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, types, media. Requires compatible authorized host markup. GitHub package and named release verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/firefly-lantern-motif@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Keep [source markup](index.html) as the native ID contract, load [CSS](lantern-motif.css) and deferred [classic script](lantern-motif.js) after markup exists. Use independent page/iframe isolation; document-wide IDs make multiple same-document instances unsupported. No runtime imports or custom event API. Existing artwork is source-only.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#shape` | `HTMLSelectElement` |  |
| `#n` | `HTMLInputElement` | type=range, min=3, max=9 |
| `#shade-color` | `HTMLSelectElement` |  |
| `#save` | `HTMLButtonElement` |  |

Shape Circle/Diamond/Star, 3–9 repeats and shade color rebuild equally positioned SVG motifs. Motif fill fixed, shade color separate. Export current SVG as lantern-art.svg, not physical lantern construction, lighting or other artwork.

Host persistence or any other service is explicitly separate. Use invented nonprivate values. [API](API.md) · [Data contract](DATA-CONTRACT.md)
