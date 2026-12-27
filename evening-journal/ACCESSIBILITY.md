# Accessibility: Evening Journal

Generated Edit/Delete buttons name numeric record ID; current Save label distinguishes edit mode. Restored record uses original ID, redraw may lose focus.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#date` | `HTMLInputElement` | type=date |
| `#title` | `HTMLInputElement` | maxlength=35 |
| `#body` | `HTMLTextAreaElement` | maxlength=200 |
| `#save` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#export` | `HTMLButtonElement` |  |
| `#notes` | `HTMLDivElement` |  |

Native Tab, button and input semantics remain available. Summary is separate from role=status; do not assume every redraw announces itself. Review keyboard focus after redraw, readable output and 930/390/320 CSS-pixel widths with zoom and reduced motion. These are review criteria, not a claim of complete formal conformance.

[Markup](index.html) · [CSS](evening-journal.css) · [Testing](TESTING.md)
