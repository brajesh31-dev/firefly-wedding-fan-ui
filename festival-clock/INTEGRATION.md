# Integrating Festival Clock

Verified GitHub strict v0.1.0 exact original JS/CSS plus package metadata/software license only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, types, media. Requires compatible authorized host markup. GitHub package and named release verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/firefly-festival-clock@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Keep [source markup](index.html) as the native ID contract, load [CSS](festival-clock.css) and deferred [classic script](festival-clock.js) after markup exists. Use independent page/iframe isolation; document-wide IDs make multiple same-document instances unsupported. No runtime imports or custom event API. Existing artwork is source-only.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#time` | `HTMLInputElement` | type=time |
| `#offset` | `HTMLInputElement` | type=range, min=-180, max=180 |
| `#reset` | `HTMLButtonElement` |  |

Native time and offset -180..180 minutes determine mock time modulo one day; textual previous/same/next day and decorative hands update. Blank time returns without redraw, so previous readout stays visible. Restore sets 23:45 and +30. Not current local time, timezone system or real scheduling prediction.

Host persistence or any other service is explicitly separate. Use invented nonprivate values. [API](API.md) · [Data contract](DATA-CONTRACT.md)
