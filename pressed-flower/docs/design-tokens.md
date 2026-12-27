# Pressed Flower: visual system and customization

[Stylesheet](../pressed-flower.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Bordered original flower SVG max-width300, six-or-more rotated ellipses with rose outline. Preserve summary and selected palette, avoid assuming color uniformity demonstrates material appearance. No real floral output.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Existing decorative SVG uses n4–12 ellipses positioned by transform rotation offset plus i×360/n around a fixed viewBox center. Angle native0–45 step5; selected color fill on all petals. Summary count/rotation. Existing Save serializes current original host SVG only. No plant identification, real flower preparation or material instructions.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
