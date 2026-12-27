/** Source-only native selector types; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#letter": HTMLSelectElement;
  readonly "#folder": HTMLSelectElement;
  readonly "#file": HTMLButtonElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#trays": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
