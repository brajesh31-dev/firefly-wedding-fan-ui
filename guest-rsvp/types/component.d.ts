/** Source-only native selector types; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#name": HTMLInputElement;
  readonly "#add": HTMLButtonElement;
  readonly "#save": HTMLButtonElement;
  readonly "#guests": HTMLDivElement;
  readonly "#tally": HTMLParagraphElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
