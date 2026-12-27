# Moon Reflection: native DOM API

[Source](index.html) · [Runtime](moon-reflection.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#x` | input; type=range; min=45; max=275; value=180 | input: set horizontal toy coordinate |
| `#y` | input; type=range; min=20; max=90; value=55 | input: set vertical offset |
| `#radius` | input; type=range; min=8; max=20; value=15 | input: set abstract radius |
| `#reset` | button; no declared attributes | click: restore sample values |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#pond` (svg)
- `#moon` (circle)
- `#reflection` (ellipse)
- `#coords` (p)
- `#status` (p) role=status

Decorative SVG viewBox320×240 with horizontal mirror line y120. Native x, offset y, radius determine circle center (x,120−y), reflection center (x,120+y), reflection rx=r and ry=.55r. Text coordinates use these toy numbers. Reset180,55,15. This is abstract symmetric geometry, not real moon, water reflection, optics, astronomical data or navigation.

Mirror center always120, not determined from a real horizon. Ellipse squashing factor is visual styling, not physical reflection behavior. Height offset and radius stay within native ranges; no calibration or data export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
