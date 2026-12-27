# Visual design: Garden Lantern Grid

Twelve decorative plot cells, two stock values and used total.

The [actual stylesheet](garden-lantern-grid.css) defines the quiet paper, rose and lantern-themed color surfaces and panel layout. Inspect final on-file tokens and local overrides before integrating. Preserve visible native controls, text output and focus treatment; decorative images do not replace semantic state.

Generated plot buttons identify position and current kind via aria-label, text stock independent of color; redraw can lose focus.

Test narrow layout and reduced motion in the actual host. [Source demo](index.html) · [Accessibility](ACCESSIBILITY.md)
