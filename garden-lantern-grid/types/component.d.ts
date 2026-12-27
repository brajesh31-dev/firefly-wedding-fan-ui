/** Source-only native selector types; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#kind": HTMLSelectElement;
  readonly "#garden": HTMLDivElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#reset": HTMLButtonElement;
  readonly "#stock": HTMLParagraphElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
