/** Source-only native selector types; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#name": HTMLInputElement;
  readonly "#start": HTMLInputElement;
  readonly "#duration": HTMLInputElement;
  readonly "#add": HTMLButtonElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#timeline": HTMLDivElement;
  readonly "#conflicts": HTMLParagraphElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
