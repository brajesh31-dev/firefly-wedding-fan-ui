# Integrating Invitation Layout

Verified GitHub strict v0.1.0 exact original JS/CSS plus package metadata/software license only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, types, media. Requires compatible authorized host markup. GitHub package and named release verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/firefly-invitation-layout@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Keep [source markup](index.html) as the native ID contract, load [CSS](invitation-layout.css) and deferred [classic script](invitation-layout.js) after markup exists. Use independent page/iframe isolation; document-wide IDs make multiple same-document instances unsupported. No runtime imports or custom event API. Existing artwork is source-only.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#heading` | `HTMLInputElement` | maxlength=40 |
| `#day` | `HTMLInputElement` | type=date |
| `#message` | `HTMLTextAreaElement` | maxlength=120 |
| `#align` | `HTMLSelectElement` |  |
| `#orientation` | `HTMLSelectElement` |  |
| `#size` | `HTMLInputElement` | type=range, min=20, max=40 |
| `#export` | `HTMLButtonElement` |  |

Native heading/date/body/align/orientation/size mirror literal text and CSS values. No validation for empty fields, summary fixed PAPER INVITATION. Export currently rendered values as invitation-layout.json with title/date/body/align/orientation/size. It is not sending, booking or publishing an invitation.

Host persistence or any other service is explicitly separate. Use invented nonprivate values. [API](API.md) · [Data contract](DATA-CONTRACT.md)
