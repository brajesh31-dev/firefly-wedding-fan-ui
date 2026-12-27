# Letter Replies: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native textarea and Add/Undo/Save; bubbles show speaker and text and alternate visual side. Existing summary indicates next speaker, but count can be verified from bubble nodes. Undo native disabled empty. Text area not cleared on Add. No personalized real message or live external chat.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Blank trimmed reply ignored silently. Same text can repeat. Undo reduces count, speaker recomputed by parity. No editing existing rows individually or persistence. Runtime embeds franchise names even without artwork, so strict code-only release held. No export executed.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
