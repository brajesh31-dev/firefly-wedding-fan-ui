/** Source-only native selector types; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#date": HTMLInputElement;
  readonly "#title": HTMLInputElement;
  readonly "#body": HTMLTextAreaElement;
  readonly "#save": HTMLButtonElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#export": HTMLButtonElement;
  readonly "#notes": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
