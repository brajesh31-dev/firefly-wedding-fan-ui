/** Source-only native selector types; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#board": HTMLDivElement;
  readonly "#hide": HTMLButtonElement;
  readonly "#reset": HTMLButtonElement;
  readonly "#result": HTMLParagraphElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
