# Paper Logic Grid: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Nine generated buttons have accessible names combining item, place and current state. Grid headings and visible symbols complement color. Rebuild replaces buttons without explicit focus restoration; Undo/Clear persist. Manual keyboard review is needed after each action.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Confirmed status automatically overwrites existing conflicting confirmations, not reject. Cycling confirmed back to unknown does not undo other exclusions; use Undo to restore exact snapshot. Clear can be undone; no validation of complete puzzle or underlying factual inference. No export.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
