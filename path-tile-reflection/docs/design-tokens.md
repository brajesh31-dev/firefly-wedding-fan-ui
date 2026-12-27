# Path Tile Reflection: visual system and customization

[Stylesheet](../path-tile-reflection.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Four-column square grid with cream/rose/indigo/gold via data-color and border. Preserve accessible names, count and focus outline. No real map or craft material instruction.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Sixteen cells start palette index0 cream. Activated cell assigned current native palette value, optional mirror Horizontal (other column same row) or Vertical (other row same column), None paints one. Every click snapshots full array. Summary counts nonzero cells; cream clears even mirrored partner. Undo restores prior array but not select controls. Clear saves snapshot then sets all0.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
