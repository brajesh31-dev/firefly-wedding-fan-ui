# Venue Estimate: visual system and customization

[Stylesheet](../venue-estimate.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Dashed receipt border, text rows and centered 32px total. Preserve explicit model-point units. No checkout buttons, availability or official price estimate.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Native hours1–6, tables1–5 and decorative lantern checkbox. Fictional model points venue=6×hours, table=3×tables, decor=4 if checked else0. Total sum; draw creates three text rows and existing Save serializes inputs and computed fields. Default3 hours,2 tables, lantern on gives28 points. No currency, pricing quote, reservation, purchase or actual event planning.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
