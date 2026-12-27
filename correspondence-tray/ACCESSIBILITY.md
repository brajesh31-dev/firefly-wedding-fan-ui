# Accessibility: Correspondence Tray

Native labelled selects/actions and per-folder heading counts. Undo disabled until actual move.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#letter` | `HTMLSelectElement` |  |
| `#folder` | `HTMLSelectElement` |  |
| `#file` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

Native Tab, button and input semantics remain available. Summary is separate from role=status; do not assume every redraw announces itself. Review keyboard focus after redraw, readable output and 930/390/320 CSS-pixel widths with zoom and reduced motion. These are review criteria, not a claim of complete formal conformance.

[Markup](index.html) · [CSS](correspondence-tray.css) · [Testing](TESTING.md)
