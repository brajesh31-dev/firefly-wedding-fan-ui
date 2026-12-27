# Accessibility: Festival Clock

Time/range labels, readable day offset and digital time independent of hand angles.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#time` | `HTMLInputElement` | type=time |
| `#offset` | `HTMLInputElement` | type=range, min=-180, max=180 |
| `#reset` | `HTMLButtonElement` |  |

Native Tab, button and input semantics remain available. Summary is separate from role=status; do not assume every redraw announces itself. Review keyboard focus after redraw, readable output and 930/390/320 CSS-pixel widths with zoom and reduced motion. These are review criteria, not a claim of complete formal conformance.

[Markup](index.html) · [CSS](festival-clock.css) · [Testing](TESTING.md)
