# Thread Spools: visual system and customization

[Stylesheet](../thread-spools.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Card per spool with double left border, 18px residual bar and name/count text. Preserve count independent of color; review keyboard, not physical meters or textile calibration.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Fixed fictional inventory capacities Rose12, Gold10, Indigo9. Selected native length1–8 reserved on button activation if does not exceed remaining. Successful reserve snapshots used object; Undo pops prior snapshot. Bars show remaining/initial fraction, text remaining per category, total reserved. No actual thread, purchase, production or inventory service.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
