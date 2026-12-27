# Paper Seal: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native labelled text and selects, actual input events. Existing motif SVG not interactive; accessible initials are text and shape select names. Summary describes decorative scope, not validation or certification. Provide only neutral original initials, not identifying or official symbols.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Native max length4 constrains text field but uppercase conversion can expand some Unicode strings; no trim or authenticity check. Selecting shape rebuilds motif children; existing initials text remains separately. Export local original SVG only, no raster art, no signing or identity proof; no file produced here.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
