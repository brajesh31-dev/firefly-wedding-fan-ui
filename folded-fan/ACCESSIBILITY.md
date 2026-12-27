# Accessibility: Folded Fan

Native labelled controls; summary gives both quantitative values independent of color. Export explicit local.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#angle` | `HTMLInputElement` | type=range, min=20, max=160 |
| `#ribs-count` | `HTMLInputElement` | type=range, min=3, max=12 |
| `#color` | `HTMLSelectElement` |  |
| `#save` | `HTMLButtonElement` |  |

Native Tab, button and input semantics remain available. Summary is separate from role=status; do not assume every redraw announces itself. Review keyboard focus after redraw, readable output and 930/390/320 CSS-pixel widths with zoom and reduced motion. These are review criteria, not a claim of complete formal conformance.

[Markup](index.html) · [CSS](folded-fan.css) · [Testing](TESTING.md)
