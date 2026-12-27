# Accessibility: Garden Lantern Grid

Generated plot buttons identify position and current kind via aria-label, text stock independent of color; redraw can lose focus.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#kind` | `HTMLSelectElement` |  |
| `#garden` | `HTMLDivElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

Native Tab, button and input semantics remain available. Summary is separate from role=status; do not assume every redraw announces itself. Review keyboard focus after redraw, readable output and 930/390/320 CSS-pixel widths with zoom and reduced motion. These are review criteria, not a claim of complete formal conformance.

[Markup](index.html) · [CSS](garden-lantern-grid.css) · [Testing](TESTING.md)
