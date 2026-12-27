/** Source-only native selector types; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#angle": HTMLInputElement;
  readonly "#ribs-count": HTMLInputElement;
  readonly "#color": HTMLSelectElement;
  readonly "#save": HTMLButtonElement;
  readonly "#paper": SVGPathElement;
  readonly "#ribs": SVGGElement;
  readonly "#fan": SVGSVGElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
