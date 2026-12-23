# Firefly Wedding – Unofficial Fan UI

25 independent functional stationery, garden, venue and puzzle instruments. Inspired by Firefly Wedding (Hotaru no Yomeiri), ranked #4 on [Anime Trending December 20 2026](https://www.animetrending.com/charts/top-anime/2026-12-20) and #1 on [Anime Corner Fall 2026 Week 11](https://animecorner.me/fall-2026-anime-rankings-week-11/). This is a fan project, not an official product. All anime IP rights remain with their owners. MIT covers original software only and not anime IP or fan artwork. Original generated unofficial illustrations; no official frames, logos or copied manga. Fictional local records; not violence, coercion, or medical advice.

Open index.html in a browser using a local static server. Each component also works directly from its folder without a network or package dependencies.

## Components

- [Letter Composer](letter-composer/): Compose a fictional stationery letter with live line and word counts, select a paper tone, and download the actual plain text.
- [Correspondence Tray](correspondence-tray/): File sample sealed correspondence into three trays, preserve the total letter count, and undo the latest filing.
- [Envelope Fit](envelope-fit/): Compare a fictional unfolded letter’s width and height with a paper envelope’s interior and determine whether it fits, including optional 90° rotation.
- [Letter Replies](letter-replies/): Build an editable fictional back-and-forth correspondence thread, alternate speakers automatically, and undo or export the complete exchange.
- [Paper Seal](paper-seal/): Create a generic decorative stationery seal using an original geometric motif, initials and ink color, then export a self-contained SVG.
- [Thread Spools](thread-spools/): Allocate lengths of fictional embroidery thread across three decorative colors, prevent using more than the modeled stock, and undo.
- [Folded Fan](folded-fan/): Open a decorative fan with adjustable angle, rib count and paper color; export the exact geometric design.
- [Lantern Motif](lantern-motif/): Decorate a purely illustrative paper lantern with repeated geometric motifs and color; export the original SVG model, not a real lantern construction guide.
- [Ribbon Palette](ribbon-palette/): Adjust digital ribbon hue, saturation and lightness, and generate complementary color values as an exportable model palette.
- [Invitation Layout](invitation-layout/): Compose a fictional garden invitation on a model paper card, change orientation and typography, and export the exact layout parameters.
- [Festival Clock](festival-clock/): Shift a simulated fictional lantern festival clock by a chosen minute offset and calculate midnight rollover.
- [Garden Lantern Grid](garden-lantern-grid/): Arrange decorative model garden lanterns on a 4×3 map while preserving a limited supply; remove lanterns and undo placements.
- [Firefly Pattern](firefly-pattern/): Arrange a decorative field of glowing firefly dots by count, hue and spread; pause or resume purely visual animation, respecting reduced motion.
- [Pressed Flower](pressed-flower/): Compose a decorative flower on paper using radial petal count, color and tilt, then export the exact vector art.
- [Moon Reflection](moon-reflection/): Mirror an illustrative moon disk across a purely decorative pond line, adjust its vertical position and calculate the matching reflected coordinate.
- [Venue Seating](venue-seating/): Assign fictional guests to two tables with individual seat capacities, prevent duplicates, move guests and undo the latest assignment.
- [Guest RSVP](guest-rsvp/): Cycle fictional guest replies between awaiting, attending and declined, calculate attendance counts and export the actual record.
- [Venue Estimate](venue-estimate/): Calculate a fictional pavilion reservation estimate from hours, model tables and decorative options, producing an itemized model points receipt.
- [Event Timeline](event-timeline/): Arrange fictional festival events by inserting precise start and duration, detect overlapping intervals and undo the latest inserted event.
- [Table Fabric Contrast](table-fabric-contrast/): Compare a digital place-card ink and paper color using an exact WCAG contrast ratio and live text specimen.
- [Paper Logic Grid](paper-logic-grid/): Mark three fictional garden items and locations in a logic grid, cycle unknown/excluded/confirmed, and undo constraint propagation.
- [Garden Memory](garden-memory/): Reveal pairs of decorative paper garden symbols, count attempts, keep confirmed matches and restart the fixed sample board.
- [Path Tile Reflection](path-tile-reflection/): Paint a model garden tile mosaic with selectable horizontal or vertical reflection and undo the whole mirrored edit.
- [Garden Path Map](garden-path-map/): Find a modeled shortest route between fictional garden landmarks, close a walkway and inspect the actual alternate route.
- [Evening Journal](evening-journal/): Create fictional garden journal entries with date, title and text; sort by date, edit, delete, restore and export current notes.

## Verification

Run `node tools/verify-all.cjs` with Playwright installed and `bash tools/verify-pack.sh` for clean offline local archive installations. No npm registry publication.
