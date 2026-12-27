# Accessibility: Firefly Pattern

Native sliders/select and Pause/Resume label; text count. Confirm pause and reduced-motion styles rather than claiming animation universally stopped.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#count` | `HTMLInputElement` | type=range, min=4, max=24 |
| `#spread` | `HTMLInputElement` | type=range, min=30, max=115 |
| `#color` | `HTMLSelectElement` |  |
| `#pause` | `HTMLButtonElement` |  |

Native Tab, button and input semantics remain available. Summary is separate from role=status; do not assume every redraw announces itself. Review keyboard focus after redraw, readable output and 930/390/320 CSS-pixel widths with zoom and reduced motion. These are review criteria, not a claim of complete formal conformance.

[Markup](index.html) · [CSS](firefly-pattern.css) · [Testing](TESTING.md)
