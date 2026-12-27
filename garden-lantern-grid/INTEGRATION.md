# Integrating Garden Lantern Grid

Verified GitHub strict v0.1.0 exact original JS/CSS plus package metadata/software license only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, types, media. Requires compatible authorized host markup. GitHub package and named release verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/firefly-garden-lantern-grid@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Keep [source markup](index.html) as the native ID contract, load [CSS](garden-lantern-grid.css) and deferred [classic script](garden-lantern-grid.js) after markup exists. Use independent page/iframe isolation; document-wide IDs make multiple same-document instances unsupported. No runtime imports or custom event API. Existing artwork is source-only.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#kind` | `HTMLSelectElement` |  |
| `#garden` | `HTMLDivElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

Twelve slots and supply four gold/four rose; clicking uses selected kind or Remove. Same-kind no-op, cap rejection leaves map/history intact; valid placement snapshots prior map, reset also snapshots (even empty), Undo restores prior snapshot. Stock and summary derive from current map, status can remain stale. No real lighting/equipment or construction.

Host persistence or any other service is explicitly separate. Use invented nonprivate values. [API](API.md) · [Data contract](DATA-CONTRACT.md)
