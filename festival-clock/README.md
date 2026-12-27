# Festival Clock

![Existing authorized source illustration](assets/festival-clock.webp)

Shift a simulated fictional lantern festival clock by a chosen minute offset and calculate midnight rollover.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Native time and offset -180..180 minutes determine mock time modulo one day; textual previous/same/next day and decorative hands update. Blank time returns without redraw, so previous readout stays visible. Restore sets 23:45 and +30. Not current local time, timezone system or real scheduling prediction.

Fixed decorative clock ticks, rotating SVG hands, readout.

Open [index.html](index.html) or serve the authorized source folder. The deferred [classic script](festival-clock.js) uses document-wide selectors and the page's native controls. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Native controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#time` | `HTMLInputElement` | type=time |
| `#offset` | `HTMLInputElement` | type=range, min=-180, max=180 |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#ticks` | `SVGGElement` |  |
| `#hour` | `SVGLineElement` |  |
| `#minute` | `SVGLineElement` |  |
| `#readout` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus package metadata/software license only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, types, media. Requires compatible authorized host markup. GitHub package and named release verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/firefly-festival-clock@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Invented benign correspondence, garden and decorative models only.
