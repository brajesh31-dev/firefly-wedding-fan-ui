# Accessibility: Event Timeline

Native time/name/range and separate overlap text; Undo disabled at initial count.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLInputElement` | maxlength=32 |
| `#start` | `HTMLInputElement` | type=time |
| `#duration` | `HTMLInputElement` | type=range, min=15, max=120 |
| `#add` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

Native Tab, button and input semantics remain available. Summary is separate from role=status; do not assume every redraw announces itself. Review keyboard focus after redraw, readable output and 930/390/320 CSS-pixel widths with zoom and reduced motion. These are review criteria, not a claim of complete formal conformance.

[Markup](index.html) · [CSS](event-timeline.css) · [Testing](TESTING.md)
