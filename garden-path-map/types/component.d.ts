/** Source-only native selector types; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#from": HTMLSelectElement;
  readonly "#to": HTMLSelectElement;
  readonly "#closed": HTMLInputElement;
  readonly "#edges": SVGGElement;
  readonly "#nodes": SVGGElement;
  readonly "#route": HTMLParagraphElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
