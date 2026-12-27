# Integrating Event Timeline

Verified GitHub strict v0.1.0 exact original JS/CSS plus package metadata/software license only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, types, media. Requires compatible authorized host markup. GitHub package and named release verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/firefly-event-timeline@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Keep [source markup](index.html) as the native ID contract, load [CSS](event-timeline.css) and deferred [classic script](event-timeline.js) after markup exists. Use independent page/iframe isolation; document-wide IDs make multiple same-document instances unsupported. No runtime imports or custom event API. Existing artwork is source-only.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLInputElement` | maxlength=32 |
| `#start` | `HTMLInputElement` | type=time |
| `#duration` | `HTMLInputElement` | type=range, min=15, max=120 |
| `#add` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

Two fixed invented sessions. Add trims name, uses start and duration; missing name/time or end beyond midnight rejected, overlap is allowed and each strict overlapping pair listed. Adjacent endpoints do not overlap. Chronological display, Undo pops latest inserted session and cannot remove initial two. Earlier error status may remain after accepted add. No actual calendar, invitation or notification.

Host persistence or any other service is explicitly separate. Use invented nonprivate values. [API](API.md) · [Data contract](DATA-CONTRACT.md)
