# Paper Logic Grid: visual system and customization

[Stylesheet](../paper-logic-grid.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Four-column layout with row headings and three cells; square buttons with ·, ×, ✓ and distinct background by data-state. Keep visible state labels and summary instead of relying on color only.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Three toy items and three places form nine states0 unknown,1 excluded,2 confirmed. Click cycles state mod3, with confirmation setting other cells in same row or column to excluded. Snapshot every click. Summary counts confirmed. Undo restores previous full matrix; Clear pushes snapshot and empties. A local constraint-marking exercise, not investigation, evidence, real assignment or decision support.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
