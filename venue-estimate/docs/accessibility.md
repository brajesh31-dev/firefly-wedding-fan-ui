# Venue Estimate: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native labelled ranges and checkbox input update on input, static receipt rows rebuilt. Text total and components separate from art; no state announcements via actual service. Existing export explicit; no real payment or transaction.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Model points not market prices or actual booking rates. Native ranges constrain values; decorative checkbox adds fixed points, not actual equipment requirement. Export JSON includes local hours,tables,lantern,venue,table,decor,total; no real record. No export performed.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
