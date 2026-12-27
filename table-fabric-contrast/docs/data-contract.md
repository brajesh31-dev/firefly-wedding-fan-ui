# Table Fabric Contrast: actual DOM state and data contract

[Implementation](../table-fabric-contrast.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#paper` | input; type=color; value=#f0d2d8 | input: native background color |
| `#ink` | input; type=color; value=#353854 | input: native foreground color |
| `#swap` | button; no declared attributes | click: swap selected values |
| `#bw` | button; no declared attributes | click: set white paper black ink |

No native select options.

## Declared outputs

- `#summary` (span)
- `#sample` (div)
- `#ratio` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Two native color selectors, relative luminance from normalized sRGB channels and model threshold. Ratio=(lighter+.05)/(darker+.05); display two decimals, classification unrounded ≥4.5 label NORMAL TEXT AA else LOW CONTRAST. Swap reverses colors but ratio invariant; preset white/black. Numeric model is not full accessibility compliance, physical textile contrast or lighting evaluation.

## Edge behavior

Threshold uses full unrounded model ratio, not printed text. Swap invariant even with different foreground/background effect. Native hex values expected; arbitrary strings not accepted calibration inputs. No physical material guidance, standards certification, export or measuring equipment.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
