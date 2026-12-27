# Integrating Garden Path Map

Verified GitHub strict v0.1.0 exact original JS/CSS plus package metadata/software license only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, types, media. Requires compatible authorized host markup. GitHub package and named release verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/firefly-garden-path-map@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Keep [source markup](index.html) as the native ID contract, load [CSS](garden-path-map.css) and deferred [classic script](garden-path-map.js) after markup exists. Use independent page/iframe isolation; document-wide IDs make multiple same-document instances unsupported. No runtime imports or custom event API. Existing artwork is source-only.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#from` | `HTMLSelectElement` |  |
| `#to` | `HTMLSelectElement` |  |
| `#closed` | `HTMLInputElement` | type=checkbox |

Native endpoints and closed-pond flag recompute shortest route on fixed invented undirected weighted graph; drawing highlights path and mock distance text. Closing pond removes adjacent edges; source=destination remains a zero-distance route even isolated. Unreachable distinct destination displays No route. This is a tiny fictional graph puzzle only, not actual route planning/navigation.

Host persistence or any other service is explicitly separate. Use invented nonprivate values. [API](API.md) · [Data contract](DATA-CONTRACT.md)
