/** Source-only native selector types; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#heading": HTMLInputElement;
  readonly "#day": HTMLInputElement;
  readonly "#message": HTMLTextAreaElement;
  readonly "#align": HTMLSelectElement;
  readonly "#orientation": HTMLSelectElement;
  readonly "#size": HTMLInputElement;
  readonly "#export": HTMLButtonElement;
  readonly "#card": HTMLElement;
  readonly "#title": HTMLHeadingElement;
  readonly "#date": HTMLParagraphElement;
  readonly "#body": HTMLParagraphElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
