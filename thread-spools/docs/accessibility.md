# Thread Spools: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native labeled color select and length range, Reserve/Undo. Cards and residual bars rebuilt but persistent fields/buttons. Invalid request status can stay after later success/undo; compare actual remaining count and total. Undo disabled empty. No actual transaction or booking.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Length and color changes alone do not reserve. Reject before adding snapshot. Undo restores all used counts but not active controls, and old warning not explicitly cleared. Native range/select constrain normal model; no real material measurement, craft guidance, orders or export.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
