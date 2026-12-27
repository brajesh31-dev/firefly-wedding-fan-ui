# Visual design: Evening Journal

Dated cards with literal title/body and explicit actions.

The [actual stylesheet](evening-journal.css) defines the quiet paper, rose and lantern-themed color surfaces and panel layout. Inspect final on-file tokens and local overrides before integrating. Preserve visible native controls, text output and focus treatment; decorative images do not replace semantic state.

Generated Edit/Delete buttons name numeric record ID; current Save label distinguishes edit mode. Restored record uses original ID, redraw may lose focus.

Test narrow layout and reduced motion in the actual host. [Source demo](index.html) · [Accessibility](ACCESSIBILITY.md)
