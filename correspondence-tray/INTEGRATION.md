# Integrating Correspondence Tray

Verified GitHub strict v0.1.0 exact original JS/CSS plus package metadata/software license only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, types, media. Requires compatible authorized host markup. GitHub package and named release verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/firefly-correspondence-tray@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Keep [source markup](index.html) as the native ID contract, load [CSS](correspondence-tray.css) and deferred [classic script](correspondence-tray.js) after markup exists. Use independent page/iframe isolation; document-wide IDs make multiple same-document instances unsupported. No runtime imports or custom event API. Existing artwork is source-only.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#letter` | `HTMLSelectElement` |  |
| `#folder` | `HTMLSelectElement` |  |
| `#file` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

Four fixed invented letters initially in Inbox/Drafts/Filed. Move changes selected letter folder; same-folder request no-op, not snapshot. Successful move snapshots map; Undo restores prior map, disabled empty. Letter text remains fixed, summary always four. No sending, private email or real correspondence.

Host persistence or any other service is explicitly separate. Use invented nonprivate values. [API](API.md) · [Data contract](DATA-CONTRACT.md)
