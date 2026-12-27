# Ribbon Palette: visual system and customization

[Stylesheet](../ribbon-palette.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Two-column ribbon samples, minimum150px, double border, centered white text with shadow. Keep readable BASE/COMPLEMENT labels and numeric readout, review real text contrast under chosen palette.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Three native HSL ranges hue0–359, sat0–100, light20–80. Complement hue = (h+180) mod360, same saturation/lightness; CSS background pair. Swap sets complement as base; second swap returns initial hue. Existing Save calls draw and serializes hue, complement, saturation, lightness and both CSS strings. Digital model, not actual textiles, material pigment or printing.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
