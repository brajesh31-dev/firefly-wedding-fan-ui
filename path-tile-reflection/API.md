# Path Tile Reflection: native DOM API

[Source](index.html) · [Runtime](path-tile-reflection.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#color` | select; no declared attributes | read selected palette value on tile click |
| `#mirror` | select; no declared attributes | read selected reflection mode on click |
| `#undo` | button; no declared attributes | click: restore array snapshot |
| `#clear` | button; no declared attributes | click: save snapshot then clear |

- `#color`: Rose (`1`), Indigo (`2`), Gold (`3`), Cream (`0`)
- `#mirror`: Horizontal (`Horizontal`), Vertical (`Vertical`), None (`None`)

Declared output nodes:

- `#summary` (span)
- `#tiles` (div)
- `#status` (p) role=status

Sixteen cells start palette index0 cream. Activated cell assigned current native palette value, optional mirror Horizontal (other column same row) or Vertical (other row same column), None paints one. Every click snapshots full array. Summary counts nonzero cells; cream clears even mirrored partner. Undo restores prior array but not select controls. Clear saves snapshot then sets all0.

Mirror selection affects future edits only; does not retroactively reflect. Same-color click/no-op still history, Clear empty also history. Undo empty disabled, callback assumes normal guard. This is decorative 4×4 grid, not path navigation, layout construction or physical tile fitting.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
