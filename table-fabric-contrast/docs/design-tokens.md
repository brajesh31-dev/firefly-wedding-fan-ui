# Table Fabric Contrast: visual system and customization

[Stylesheet](../table-fabric-contrast.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Sample region grid centered with double border, inline chosen foreground/background. Color fields native and 44px height, ratio display readable. Preserve separate status and sample feedback; model labels not formal compliance.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Two native color selectors, relative luminance from normalized sRGB channels and model threshold. Ratio=(lighter+.05)/(darker+.05); display two decimals, classification unrounded ≥4.5 label NORMAL TEXT AA else LOW CONTRAST. Swap reverses colors but ratio invariant; preset white/black. Numeric model is not full accessibility compliance, physical textile contrast or lighting evaluation.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
