# Path Tile Reflection: actual DOM state and data contract

[Implementation](../path-tile-reflection.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#color` | select; no declared attributes | read selected palette value on tile click |
| `#mirror` | select; no declared attributes | read selected reflection mode on click |
| `#undo` | button; no declared attributes | click: restore array snapshot |
| `#clear` | button; no declared attributes | click: save snapshot then clear |

- `#color`: Rose (`1`), Indigo (`2`), Gold (`3`), Cream (`0`)
- `#mirror`: Horizontal (`Horizontal`), Vertical (`Vertical`), None (`None`)

## Declared outputs

- `#summary` (span)
- `#tiles` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Sixteen cells start palette index0 cream. Activated cell assigned current native palette value, optional mirror Horizontal (other column same row) or Vertical (other row same column), None paints one. Every click snapshots full array. Summary counts nonzero cells; cream clears even mirrored partner. Undo restores prior array but not select controls. Clear saves snapshot then sets all0.

## Edge behavior

Mirror selection affects future edits only; does not retroactively reflect. Same-color click/no-op still history, Clear empty also history. Undo empty disabled, callback assumes normal guard. This is decorative 4×4 grid, not path navigation, layout construction or physical tile fitting.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
