# Moon Reflection: actual DOM state and data contract

[Implementation](../moon-reflection.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#x` | input; type=range; min=45; max=275; value=180 | input: set horizontal toy coordinate |
| `#y` | input; type=range; min=20; max=90; value=55 | input: set vertical offset |
| `#radius` | input; type=range; min=8; max=20; value=15 | input: set abstract radius |
| `#reset` | button; no declared attributes | click: restore sample values |

No native select options.

## Declared outputs

- `#summary` (span)
- `#pond` (svg)
- `#moon` (circle)
- `#reflection` (ellipse)
- `#coords` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Decorative SVG viewBox320×240 with horizontal mirror line y120. Native x, offset y, radius determine circle center (x,120−y), reflection center (x,120+y), reflection rx=r and ry=.55r. Text coordinates use these toy numbers. Reset180,55,15. This is abstract symmetric geometry, not real moon, water reflection, optics, astronomical data or navigation.

## Edge behavior

Mirror center always120, not determined from a real horizon. Ellipse squashing factor is visual styling, not physical reflection behavior. Height offset and radius stay within native ranges; no calibration or data export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
