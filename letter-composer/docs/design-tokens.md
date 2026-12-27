# Letter Composer: visual system and customization

[Stylesheet](../letter-composer.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Letter panel has double border and inline tone, preview white-space:pre-wrap with min-height100, signature right-align italic. Preserve wrapping and labels; no physical stationery export or real correspondence.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Four native fields provide recipient, body, sender and paper tone. Preview mirrors salutation Dear [recipient], body verbatim, signature From [sender], chosen background. Count uses trimmed whitespace-delimited words, JavaScript UTF-16 body.length and newline split (empty body has0 lines). Summary always LOCAL LETTER; no send, delivery or external communication. Existing explicit local plain-text download concatenates salutation, body, signature; no visual background or artwork included.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
