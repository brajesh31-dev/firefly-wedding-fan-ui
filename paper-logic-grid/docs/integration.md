# Paper Logic Grid: standalone integration and software distribution

[Source](../index.html) · [DOM contract](data-contract.md) · [Package manifest](../package.json)

Serve collection on loopback HTTP and open `/paper-logic-grid/index.html`.

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

```html
<iframe src="paper-logic-grid/index.html" title="Paper Logic Grid interactive panel"></iframe>
```

The illustrated source has sibling HTML, JS, CSS and raster assets. It is not a reusable module or custom element: its private IIFE queries the whole document. Use independent iframe documents for multiple instances, unique IDs, same-origin access for inspected fixture DOM only, and native events rather than global state writes. No cross-origin message bridge.

## Original code-only candidate

Reserved name `@brajesh31-dev/firefly-paper-logic-grid`, source manifest v0.1.0. The illustrated manifest includes assets and is not proof of publication. A separately reviewed v0.1.0 exact original JS/CSS candidate must omit artwork, neutral SVG, HTML, examples and generated docs/type files unless independently approved. New `types/component.d.ts` here is a source-only selector contract, not runtime or automatically packaged API. Supply independently authorized host markup and decoration. Candidate package exports script `.` or `./script.js`, CSS `./style.css` only if verified in the actual artifact; no class or auto-mount export.

Only after that exact eligible artifact is visibly published and access is available:

```sh
npm install @brajesh31-dev/firefly-paper-logic-grid@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Conditional command, not a claim of successful registry installation. Public npm submission deferred. Preserve the existing original source and its rights notice. No registry write made here.

## Host-specific constraints

Confirmed status automatically overwrites existing conflicting confirmations, not reject. Cycling confirmed back to unknown does not undo other exclusions; use Undo to restore exact snapshot. Clear can be undone; no validation of complete puzzle or underlying factual inference. No export.

The [scenario](../tests/fixtures/scenario.json) describes the exact initial and post-action observations expected from a compatible isolated native host.
