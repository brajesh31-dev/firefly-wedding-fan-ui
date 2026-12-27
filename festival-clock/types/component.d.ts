/** Source-only native selector types; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#time": HTMLInputElement;
  readonly "#offset": HTMLInputElement;
  readonly "#reset": HTMLButtonElement;
  readonly "#ticks": SVGGElement;
  readonly "#hour": SVGLineElement;
  readonly "#minute": SVGLineElement;
  readonly "#readout": HTMLParagraphElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
