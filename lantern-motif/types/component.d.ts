/** Source-only native selector types; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#shape": HTMLSelectElement;
  readonly "#n": HTMLInputElement;
  readonly "#shade-color": HTMLSelectElement;
  readonly "#save": HTMLButtonElement;
  readonly "#shade": HTMLElement;
  readonly "#motifs": SVGGElement;
  readonly "#lantern": SVGSVGElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
