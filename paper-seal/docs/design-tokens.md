# Paper Seal: visual system and customization

[Stylesheet](../paper-seal.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Existing bordered SVG with fixed decorative motif and initials. Keep text contrast and independent shape control. Original source representation only, never imply official seal, permission, document authenticity or printed output.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Existing original decorative SVG motif: Flower creates six rotated ellipses, Diamond one path, Circles five outlined circles. Ink applies selected color; initials string uppercased and copied as text into SVG. Summary always DECORATIVE SEAL. Existing explicit export serializes current SVG, no real stamp, official logo, credential, authority or signature validation.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
