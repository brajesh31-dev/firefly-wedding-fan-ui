# Accessibility: Envelope Fit

Native range labels and Rotate checkbox, textual fit independent of rectangles.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#ew` | `HTMLInputElement` | type=range, min=80, max=220 |
| `#eh` | `HTMLInputElement` | type=range, min=60, max=180 |
| `#lw` | `HTMLInputElement` | type=range, min=60, max=220 |
| `#lh` | `HTMLInputElement` | type=range, min=50, max=180 |
| `#rotate` | `HTMLInputElement` | type=checkbox |

Native Tab, button and input semantics remain available. Summary is separate from role=status; do not assume every redraw announces itself. Review keyboard focus after redraw, readable output and 930/390/320 CSS-pixel widths with zoom and reduced motion. These are review criteria, not a claim of complete formal conformance.

[Markup](index.html) · [CSS](envelope-fit.css) · [Testing](TESTING.md)
