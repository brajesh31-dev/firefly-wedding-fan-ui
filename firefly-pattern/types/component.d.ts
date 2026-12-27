/** Source-only native selector types; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#count": HTMLInputElement;
  readonly "#spread": HTMLInputElement;
  readonly "#color": HTMLSelectElement;
  readonly "#pause": HTMLButtonElement;
  readonly "#dots": SVGGElement;
  readonly "#field": SVGSVGElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
