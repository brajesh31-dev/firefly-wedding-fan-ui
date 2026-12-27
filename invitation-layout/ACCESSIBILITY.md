# Accessibility: Invitation Layout

Native labels and literal text outputs; orientation/size not communication status, Export explicit local.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#heading` | `HTMLInputElement` | maxlength=40 |
| `#day` | `HTMLInputElement` | type=date |
| `#message` | `HTMLTextAreaElement` | maxlength=120 |
| `#align` | `HTMLSelectElement` |  |
| `#orientation` | `HTMLSelectElement` |  |
| `#size` | `HTMLInputElement` | type=range, min=20, max=40 |
| `#export` | `HTMLButtonElement` |  |

Native Tab, button and input semantics remain available. Summary is separate from role=status; do not assume every redraw announces itself. Review keyboard focus after redraw, readable output and 930/390/320 CSS-pixel widths with zoom and reduced motion. These are review criteria, not a claim of complete formal conformance.

[Markup](index.html) · [CSS](invitation-layout.css) · [Testing](TESTING.md)
