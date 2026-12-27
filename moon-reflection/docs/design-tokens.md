# Moon Reflection: visual system and customization

[Stylesheet](../moon-reflection.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

SVG pond double border and existing moon/reflected shapes. Preserve viewBox, coordinate text and visible input focus. No real sky/water imagery or procedural optics.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Decorative SVG viewBox320×240 with horizontal mirror line y120. Native x, offset y, radius determine circle center (x,120−y), reflection center (x,120+y), reflection rx=r and ry=.55r. Text coordinates use these toy numbers. Reset180,55,15. This is abstract symmetric geometry, not real moon, water reflection, optics, astronomical data or navigation.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
