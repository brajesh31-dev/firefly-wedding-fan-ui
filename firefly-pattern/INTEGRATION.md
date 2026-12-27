# Integrating Firefly Pattern

Verified GitHub strict v0.1.0 exact original JS/CSS plus package metadata/software license only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, types, media. Requires compatible authorized host markup. GitHub package and named release verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/firefly-firefly-pattern@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Keep [source markup](index.html) as the native ID contract, load [CSS](firefly-pattern.css) and deferred [classic script](firefly-pattern.js) after markup exists. Use independent page/iframe isolation; document-wide IDs make multiple same-document instances unsupported. No runtime imports or custom event API. Existing artwork is source-only.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#count` | `HTMLInputElement` | type=range, min=4, max=24 |
| `#spread` | `HTMLInputElement` | type=range, min=30, max=115 |
| `#color` | `HTMLSelectElement` |  |
| `#pause` | `HTMLButtonElement` |  |

Count 4–24, spread and color rebuild deterministic abstract circular dots. Pause toggles field dataset and button label, not count; changing visual values while paused redraws dots and preserves pause flag. CSS animation timing restarts on recreated elements. Not living insects, environmental model or generated sound.

Host persistence or any other service is explicitly separate. Use invented nonprivate values. [API](API.md) · [Data contract](DATA-CONTRACT.md)
