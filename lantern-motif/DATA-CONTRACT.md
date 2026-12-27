# Data contract: Lantern Motif

Shape Circle/Diamond/Star, 3–9 repeats and shade color rebuild equally positioned SVG motifs. Motif fill fixed, shade color separate. Export current SVG as lantern-art.svg, not physical lantern construction, lighting or other artwork.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#shade` | `HTMLElement` |  |
| `#motifs` | `SVGGElement` |  |
| `#lantern` | `SVGSVGElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Data stays in source closure/native input/DOM. No external services, real correspondence, private contact data or persistent records. A shared Blob helper is not evidence of a wired export; only actual explicit Download actions write local data. Input strings are literal text. Reload resets.

[Exact baseline source contract](contracts/component.json) · [Native types](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
