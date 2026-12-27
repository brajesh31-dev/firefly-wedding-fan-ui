# Firefly Wedding – Unofficial Fan UI

25 independent functional stationery, garden, venue and puzzle instruments. Inspired by Firefly Wedding (Hotaru no Yomeiri), ranked #4 on [Anime Trending December 20 2026](https://www.animetrending.com/charts/top-anime/2026-12-20) and #1 on [Anime Corner Fall 2026 Week 11](https://animecorner.me/fall-2026-anime-rankings-week-11/). This is a fan project, not an official product. All anime IP rights remain with their owners. MIT covers original software only and not anime IP or fan artwork. Original generated unofficial illustrations; no official frames, logos or copied manga. Fictional local records; not violence, coercion, or medical advice.

![Existing source lantern-cover illustration](art/lantern-cover.webp)

[Source gallery](https://brajesh31-dev.github.io/firefly-wedding-fan-ui/) · [Design](DESIGN.md) · [Security](SECURITY.md) · [Contributing](CONTRIBUTING.md)

**25 independent source controls · 26 existing WebP illustrations · native local state · zero runtime dependencies.** This fictional paper garden is not a service for correspondence, attendance, purchases, reservations, navigation or event communication. Keep every input synthetic, never reproduce protected imagery or use the stationery outputs for credential deception.

## Contents

- [Run locally](#run-locally)
- [Component catalogue](#component-catalogue)
- [Worked chapter interactions](#worked-chapter-interactions)
- [Architecture and integration](#architecture-and-integration)
- [Strict candidate distribution](#verified-strict-code-only-distribution)
- [Verification and accessibility](#verification-and-accessibility)
- [Governance and support](#governance-and-support)

## Run locally

Serve the existing checkout with a loopback-only static server:

    python3 -m http.server 8080 --bind 127.0.0.1

Open localhost:8080. The original gallery searches by title/description and filters by chapter. Try chapter loads a real same-origin iframe with independent native state; choose Open standalone for a separate document. Clearing filters does not mutate the active chapter. Selecting another iframe or reloading reinitializes local model. No framework build, account, network API or production package dependency needed.

The indigo, pale-gold, rose and cream illustrations form a quiet stationery anthology; each supports a real native input and visible output. The five gallery groups are:

- Correspondence desk: 4 controls.
- Paper atelier: 6 controls.
- Lantern garden: 5 controls.
- Venue planning: 5 controls.
- Quiet puzzles: 5 controls.

## Component catalogue

Candidate statuses are conditional, not availability. All 25 original controls and 26 source illustrations remain in their original folders; the strict original-code archive omits artwork and HTML.

| Gallery group | Original illustration and source | Working interaction | Proposed v0.1.0 |
|---|---|---|---|
| Correspondence desk | ![Existing Letter Composer illustration](letter-composer/assets/letter-composer.webp) [Letter Composer](letter-composer/) | Compose a fictional stationery letter with live line and word counts, select a paper tone, and download the actual plain text. | @brajesh31-dev/firefly-letter-composer@0.1.0 (GitHub verified) |
| Correspondence desk | ![Existing Correspondence Tray illustration](correspondence-tray/assets/correspondence-tray.webp) [Correspondence Tray](correspondence-tray/) | File sample sealed correspondence into three trays, preserve the total letter count, and undo the latest filing. | @brajesh31-dev/firefly-correspondence-tray@0.1.0 (GitHub verified) |
| Correspondence desk | ![Existing Envelope Fit illustration](envelope-fit/assets/envelope-fit.webp) [Envelope Fit](envelope-fit/) | Compare a fictional unfolded letter’s width and height with a paper envelope’s interior and determine whether it fits, including optional 90° rotation. | @brajesh31-dev/firefly-envelope-fit@0.1.0 (GitHub verified) |
| Correspondence desk | ![Existing Letter Replies illustration](letter-replies/assets/letter-replies.webp) [Letter Replies](letter-replies/) | Append sample replies, alternate two named speakers, undo or export the thread (no in-place edit). | Source-only (named runtime) |
| Paper atelier | ![Existing Paper Seal illustration](paper-seal/assets/paper-seal.webp) [Paper Seal](paper-seal/) | Create a generic decorative stationery seal using an original geometric motif, initials and ink color, then export a self-contained SVG. | @brajesh31-dev/firefly-paper-seal@0.1.0 (GitHub verified) |
| Paper atelier | ![Existing Thread Spools illustration](thread-spools/assets/thread-spools.webp) [Thread Spools](thread-spools/) | Allocate lengths of fictional embroidery thread across three decorative colors, prevent using more than the modeled stock, and undo. | @brajesh31-dev/firefly-thread-spools@0.1.0 (GitHub verified) |
| Paper atelier | ![Existing Folded Fan illustration](folded-fan/assets/folded-fan.webp) [Folded Fan](folded-fan/) | Open a decorative fan with adjustable angle, rib count and paper color; export the exact geometric design. | @brajesh31-dev/firefly-folded-fan@0.1.0 (GitHub verified) |
| Paper atelier | ![Existing Lantern Motif illustration](lantern-motif/assets/lantern-motif.webp) [Lantern Motif](lantern-motif/) | Decorate a purely illustrative paper lantern with repeated geometric motifs and color; export the original SVG model, not a real lantern construction guide. | @brajesh31-dev/firefly-lantern-motif@0.1.0 (GitHub verified) |
| Paper atelier | ![Existing Ribbon Palette illustration](ribbon-palette/assets/ribbon-palette.webp) [Ribbon Palette](ribbon-palette/) | Adjust digital ribbon hue, saturation and lightness, and generate complementary color values as an exportable model palette. | @brajesh31-dev/firefly-ribbon-palette@0.1.0 (GitHub verified) |
| Paper atelier | ![Existing Invitation Layout illustration](invitation-layout/assets/invitation-layout.webp) [Invitation Layout](invitation-layout/) | Compose a fictional garden invitation on a model paper card, change orientation and typography, and export the exact layout parameters. | @brajesh31-dev/firefly-invitation-layout@0.1.0 (GitHub verified) |
| Lantern garden | ![Existing Festival Clock illustration](festival-clock/assets/festival-clock.webp) [Festival Clock](festival-clock/) | Shift a simulated fictional lantern festival clock by a chosen minute offset and calculate midnight rollover. | @brajesh31-dev/firefly-festival-clock@0.1.0 (GitHub verified) |
| Lantern garden | ![Existing Garden Lantern Grid illustration](garden-lantern-grid/assets/garden-lantern-grid.webp) [Garden Lantern Grid](garden-lantern-grid/) | Arrange decorative model garden lanterns on a 4×3 map while preserving a limited supply; remove lanterns and undo placements. | @brajesh31-dev/firefly-garden-lantern-grid@0.1.0 (GitHub verified) |
| Lantern garden | ![Existing Firefly Pattern illustration](firefly-pattern/assets/firefly-pattern.webp) [Firefly Pattern](firefly-pattern/) | Arrange a decorative field of glowing firefly dots by count, hue and spread; pause or resume purely visual animation, respecting reduced motion. | @brajesh31-dev/firefly-firefly-pattern@0.1.0 (GitHub verified) |
| Lantern garden | ![Existing Pressed Flower illustration](pressed-flower/assets/pressed-flower.webp) [Pressed Flower](pressed-flower/) | Compose a decorative flower on paper using radial petal count, color and tilt, then export the exact vector art. | @brajesh31-dev/firefly-pressed-flower@0.1.0 (GitHub verified) |
| Lantern garden | ![Existing Moon Reflection illustration](moon-reflection/assets/moon-reflection.webp) [Moon Reflection](moon-reflection/) | Mirror an illustrative moon disk across a purely decorative pond line, adjust its vertical position and calculate the matching reflected coordinate. | @brajesh31-dev/firefly-moon-reflection@0.1.0 (GitHub verified) |
| Venue planning | ![Existing Venue Seating illustration](venue-seating/assets/venue-seating.webp) [Venue Seating](venue-seating/) | Assign fictional guests to two tables with individual seat capacities, prevent duplicates, move guests and undo the latest assignment. | Source-only (named runtime) |
| Venue planning | ![Existing Guest RSVP illustration](guest-rsvp/assets/guest-rsvp.webp) [Guest RSVP](guest-rsvp/) | Cycle fictional guest replies between awaiting, attending and declined, calculate attendance counts and export the actual record. | Source-only (named runtime) |
| Venue planning | ![Existing Venue Estimate illustration](venue-estimate/assets/venue-estimate.webp) [Venue Estimate](venue-estimate/) | Calculate a fictional pavilion reservation estimate from hours, model tables and decorative options, producing an itemized model points receipt. | @brajesh31-dev/firefly-venue-estimate@0.1.0 (GitHub verified) |
| Venue planning | ![Existing Event Timeline illustration](event-timeline/assets/event-timeline.webp) [Event Timeline](event-timeline/) | Arrange fictional festival events by inserting precise start and duration, detect overlapping intervals and undo the latest inserted event. | @brajesh31-dev/firefly-event-timeline@0.1.0 (GitHub verified) |
| Venue planning | ![Existing Table Fabric Contrast illustration](table-fabric-contrast/assets/table-fabric-contrast.webp) [Table Fabric Contrast](table-fabric-contrast/) | Compare a digital place-card ink and paper color using an exact WCAG contrast ratio and live text specimen. | @brajesh31-dev/firefly-table-fabric-contrast@0.1.0 (GitHub verified) |
| Quiet puzzles | ![Existing Paper Logic Grid illustration](paper-logic-grid/assets/paper-logic-grid.webp) [Paper Logic Grid](paper-logic-grid/) | Mark three fictional garden items and locations in a logic grid, cycle unknown/excluded/confirmed, and undo constraint propagation. | @brajesh31-dev/firefly-paper-logic-grid@0.1.0 (GitHub verified) |
| Quiet puzzles | ![Existing Garden Memory illustration](garden-memory/assets/garden-memory.webp) [Garden Memory](garden-memory/) | Reveal pairs of decorative paper garden symbols, count attempts, keep confirmed matches and restart the fixed sample board. | @brajesh31-dev/firefly-garden-memory@0.1.0 (GitHub verified) |
| Quiet puzzles | ![Existing Path Tile Reflection illustration](path-tile-reflection/assets/path-tile-reflection.webp) [Path Tile Reflection](path-tile-reflection/) | Paint a model garden tile mosaic with selectable horizontal or vertical reflection and undo the whole mirrored edit. | @brajesh31-dev/firefly-path-tile-reflection@0.1.0 (GitHub verified) |
| Quiet puzzles | ![Existing Garden Path Map illustration](garden-path-map/assets/garden-path-map.webp) [Garden Path Map](garden-path-map/) | Find shortest route on synthetic graph; closure excludes all edges touching Pond and changes the result. | @brajesh31-dev/firefly-garden-path-map@0.1.0 (GitHub verified) |
| Quiet puzzles | ![Existing Evening Journal illustration](evening-journal/assets/evening-journal.webp) [Evening Journal](evening-journal/) | Create fictional garden journal entries with date, title and text; sort by date, edit, delete, restore and export current notes. | @brajesh31-dev/firefly-evening-journal@0.1.0 (GitHub verified) |

## Worked chapter interactions

These recipes describe actual source inputs and source-test expected output. They are instructions for reproduction, not a claim of a newly passed browser or publication check. Values are fictional; source named cases are referred to as sample tokens rather than added to new distribution.

### Letter Composer

**Try:** Enter A quiet garden in body, choose rose paper tone and Download letter.

**Expected:** 3 words · 14 characters · 1 line; local garden-letter.txt contains entered body.

**Model boundary:** Word count splits trimmed whitespace; characters count UTF-16 code units, not graphemes. Plain text export includes salutation and signature; not a sent letter. See [source page](letter-composer/index.html), [runtime](letter-composer/letter-composer.js) and [style](letter-composer/letter-composer.css).

### Correspondence Tray

**Try:** Select Filed and file default Garden note; Undo.

**Expected:** Garden note moves to third tray, then returns to first; total 4 LETTERS.

**Model boundary:** Fixed four mock letters, one tray each; snapshot only when filing changes. No mailbox, transmission or storage backend. See [source page](correspondence-tray/index.html), [runtime](correspondence-tray/correspondence-tray.js) and [style](correspondence-tray/correspondence-tray.css).

### Envelope Fit

**Try:** Observe default fit, uncheck Rotate, increase envelope height to 150.

**Expected:** Fits → Does not fit → Fits.

**Model boundary:** Rotation swaps abstract rectangle dimensions; fit is width/height comparison, not a real manufacturing tolerance or paper craft instruction. See [source page](envelope-fit/index.html), [runtime](envelope-fit/envelope-fit.js) and [style](envelope-fit/envelope-fit.css).

### Letter Replies

**Try:** Add default synthetic reply, export exchange; Undo.

**Expected:** Second source sample speaker appears; exported second row contains its sample text; one initial row after Undo.

**Model boundary:** Append nonempty text, alternate two fixed names, undo by popping latest row. No in-place message edit or external send. Named runtime data held source-only. See [source page](letter-replies/index.html), [runtime](letter-replies/letter-replies.js) and [style](letter-replies/letter-replies.css).

### Paper Seal

**Try:** Enter synthetic initials SG, choose Diamond, export.

**Expected:** One SVG motif path; paper-seal.svg includes SG.

**Model boundary:** Generic decorative geometry and user-entered initials only; not authenticity, identity, credential or official seal. Never use for impersonation or deceptive documentation. See [source page](paper-seal/index.html), [runtime](paper-seal/paper-seal.js) and [style](paper-seal/paper-seal.css).

### Thread Spools

**Try:** Use default length, then length 8 twice; Undo.

**Expected:** First spool 9 left; second extra use rejected with remaining warning; Undo restores 9 left.

**Model boundary:** Model stock Rose 12, Gold 10, Indigo 9. Cap checked before snapshot, local inventory only; native ranges assist ordinary input. See [source page](thread-spools/index.html), [runtime](thread-spools/thread-spools.js) and [style](thread-spools/thread-spools.css).

### Folded Fan

**Try:** Set angle 140 and ten ribs, export.

**Expected:** 10 SVG rib lines and exported arc path begins A142 142.

**Model boundary:** A decorative paper-sector drawing with radial lines, not physical hinge, real construction or safety instructions. See [source page](folded-fan/index.html), [runtime](folded-fan/folded-fan.js) and [style](folded-fan/folded-fan.css).

### Lantern Motif

**Try:** Choose seven Circle motifs and rose shade option.

**Expected:** Seven SVG circles; selected shade present in lantern-art.svg.

**Model boundary:** Repeating decorative motif and SVG fill; not a real lantern, wiring, flame or construction guide. See [source page](lantern-motif/index.html), [runtime](lantern-motif/lantern-motif.js) and [style](lantern-motif/lantern-motif.css).

### Ribbon Palette

**Try:** Observe default hue pair, Swap and export.

**Expected:** 340° / 160° becomes 160° / 340°; exported complement 340.

**Model boundary:** HSL complement changes hue 180 degrees while retaining saturation/lightness; not guarantee of contrast or a physical material color. See [source page](ribbon-palette/index.html), [runtime](ribbon-palette/ribbon-palette.js) and [style](ribbon-palette/ribbon-palette.css).

### Invitation Layout

**Try:** Set Garden tea heading, right alignment, Landscape and size 34; Export.

**Expected:** Actual CSS alignment right, orientation Landscape, font size 34px; JSON contains those parameters.

**Model boundary:** User-defined layout parameters, not sending an invitation or outputting a printed physical card. See [source page](invitation-layout/index.html), [runtime](invitation-layout/invitation-layout.js) and [style](invitation-layout/invitation-layout.css).

### Festival Clock

**Try:** Observe initial clock, enter 00:30 and offset −60.

**Expected:** 00:15 · next day initially; 23:30 · previous day afterward.

**Model boundary:** Date-free synthetic minute offset and day rollover; no actual time-zone event scheduling, reminders or astronomy. See [source page](festival-clock/index.html), [runtime](festival-clock/festival-clock.js) and [style](festival-clock/festival-clock.css).

### Garden Lantern Grid

**Try:** Place four default gold tokens; attempt fifth; Undo.

**Expected:** Supply limit warning; one gold remaining after undo.

**Model boundary:** Twelve cells, four gold and four rose available. Replacing/clearing cells changes count; no physical illumination plan. See [source page](garden-lantern-grid/index.html), [runtime](garden-lantern-grid/garden-lantern-grid.js) and [style](garden-lantern-grid/garden-lantern-grid.css).

### Firefly Pattern

**Try:** Set count 18, Pause glow, select rose color.

**Expected:** 18 SVG circles, data-paused=true, first circle fill #df9bb4.

**Model boundary:** Decorative spiral sampling and visual pulse; reduce motion CSS and manual pause. No audio, biological observation, capture or lighting engineering. See [source page](firefly-pattern/index.html), [runtime](firefly-pattern/firefly-pattern.js) and [style](firefly-pattern/firefly-pattern.css).

### Pressed Flower

**Try:** Set nine petals and tilt 25; Export.

**Expected:** 9 SVG ellipses; first transform includes rotate(25; SVG contains ellipse.

**Model boundary:** Abstract radial drawing, not actual botany, plant pressing or material procedure. See [source page](pressed-flower/index.html), [runtime](pressed-flower/pressed-flower.js) and [style](pressed-flower/pressed-flower.css).

### Moon Reflection

**Try:** Observe initial coordinates, set y=75 and x=120.

**Expected:** Moon (180,65), reflected (180,175) initially; reflected cy=195 and moon cx=120 after changes.

**Model boundary:** Centers are geometrically mirrored around y=120, while reflected ellipse shape is compressed, not optical or astronomical prediction. See [source page](moon-reflection/index.html), [runtime](moon-reflection/moon-reflection.js) and [style](moon-reflection/moon-reflection.css).

### Venue Seating

**Try:** Assign an unseated source sample guest to Lantern table; attempt another; Undo.

**Expected:** 2/2 occupied, full warning for second attempt, 2/5 SEATED after undo.

**Model boundary:** Two fixed capacities Garden 3 and Lantern 2; assignment map prevents duplicate seat entries. Named source runtime excluded from package; not actual seating, RSVP or booking. See [source page](venue-seating/index.html), [runtime](venue-seating/venue-seating.js) and [style](venue-seating/venue-seating.css).

### Guest RSVP

**Try:** Add default new synthetic guest, cycle Awaiting→Attending→Declined and export.

**Expected:** Tally includes 2 Attending after first cycle; fourth exported reply Declined after second.

**Model boundary:** Unique nonempty name check case-insensitively; state cycles locally, no real message, contact or attendance confirmation. Named runtime held. See [source page](guest-rsvp/index.html), [runtime](guest-rsvp/guest-rsvp.js) and [style](guest-rsvp/guest-rsvp.css).

### Venue Estimate

**Try:** Observe initial estimate, set hours 4, uncheck lantern and export.

**Expected:** 28 model points initially; exported total 30.

**Model boundary:** Pure symbolic points: fixed arithmetic over native sample values, not an actual reservation, quotation or purchase. See [source page](venue-estimate/index.html), [runtime](venue-estimate/venue-estimate.js) and [style](venue-estimate/venue-estimate.css).

### Event Timeline

**Try:** Add default Paper exhibition, inspect conflict, then Undo.

**Expected:** Lantern viewing / Paper exhibition conflict; then No conflicts.

**Model boundary:** Sort same-day mock sessions by start; overlap report accepts an entry with overlap rather than rejecting it. Undo removes newest added session. No calendar synchronization. See [source page](event-timeline/index.html), [runtime](event-timeline/event-timeline.js) and [style](event-timeline/event-timeline.css).

### Table Fabric Contrast

**Try:** Use black/white preset, Swap, then select black ink.

**Expected:** 21.00:1, remains 21.00:1, then 1.00:1.

**Model boundary:** Actual two-color relative luminance ratio; not whole-page accessibility or textile advice. See [source page](table-fabric-contrast/index.html), [runtime](table-fabric-contrast/table-fabric-contrast.js) and [style](table-fabric-contrast/table-fabric-contrast.css).

### Paper Logic Grid

**Try:** Click Fan Pond unknown, then excluded, then Undo.

**Expected:** One confirmed, four excluded after confirmation; one excluded after Undo.

**Model boundary:** States cycle unknown/excluded/confirmed, confirming sets others in row/column excluded. Snapshot undo restores prior grid; not a general constraint solver. See [source page](paper-logic-grid/index.html), [runtime](paper-logic-grid/paper-logic-grid.js) and [style](paper-logic-grid/paper-logic-grid.css).

### Garden Memory

**Try:** Reveal cards 1 and 4, then cards 2 and 3, Hide unmatched.

**Expected:** 1/4 pairs, Card 2 hidden again.

**Model boundary:** Fixed symbol deck, distinct matched set and currently open card state; no external activity. See [source page](garden-memory/index.html), [runtime](garden-memory/garden-memory.js) and [style](garden-memory/garden-memory.css).

### Path Tile Reflection

**Try:** Paint Tile 1, choose Vertical mirror, paint Tile 2, then Undo.

**Expected:** Tile 4 rose, Tile 14 rose, Tile 14 cream after undo.

**Model boundary:** 4×4 grid, mirror updates both designated cells and snapshots restore complete edit. Decorative representation, not physical garden layout. See [source page](path-tile-reflection/index.html), [runtime](path-tile-reflection/path-tile-reflection.js) and [style](path-tile-reflection/path-tile-reflection.css).

### Garden Path Map

**Try:** Observe initial model path, enable closed switch, then choose Pond destination.

**Expected:** 5 units → 8 units → No route.

**Model boundary:** Shortest path on fixed synthetic weighted graph. Closure disables all edges incident to Pond, not a single walkway. No GPS, actual route, safety or navigation instruction. See [source page](garden-path-map/index.html), [runtime](garden-path-map/garden-path-map.js) and [style](garden-path-map/garden-path-map.css).

### Evening Journal

**Try:** Save default synthetic note; Edit 1, change body, save; Delete 1 and Undo then export.

**Expected:** Restored exported body Revised quiet garden note.

**Model boundary:** Stable local IDs and date/id sorting; Undo restores deletion only, not previous edit. Export full current note array, no persistence or real communication. See [source page](evening-journal/index.html), [runtime](evening-journal/evening-journal.js) and [style](evening-journal/evening-journal.css).

## Architecture and integration

    Gallery category and search
                |
     same-origin standalone iframe
                |
        native input / click / change
                |
        independent local model
                |
     text / SVG / CSS / explicit local download

    Strict code-only candidate
                |
      exact installed JS/CSS response
                |
      compatible synthetic host document
                |
        native state verification

The source contains independently scoped HTML, CSS and native IIFEs; not exported module functions, classes, custom elements or documented custom event APIs. Source scripts use document-global IDs, so use one compatible control per document. Source artwork provides context and remains in the checkout; strict installed consumers supply independently cleared markup, labels and art. Read [Architecture](docs/ARCHITECTURE.md) and [Installation](docs/INSTALLATION.md).

## Verified strict code-only distribution

Audited baseline 657d1655eafe7e80aedec672a7c7ffe64b8056a8 has no prior release reported. The 26 original illustrated source manifests will retain names/version and private guard against accidental publication; source archive verifier checks local HTML/art-bearing payload, not a strict code-only artifact or registry availability.

The verified GitHub v0.1.0 original-code archive has 22 eligible generic JS/CSS controls and umbrella. Three controls are held entirely source-only because their runtime includes named franchise values: Guest RSVP, Letter Replies and Venue Seating. All 25 source controls remain. Verified GitHub individual names follow @brajesh31-dev/firefly-<slug>@0.1.0, umbrella @brajesh31-dev/firefly-wedding-fan-ui@0.1.0. Distinct GitHub organization, personal npm and organization npm forms imply 23 artifacts per form, 69 actual verified offline variants. Public npm staging remains deferred.

The verified strict code-only edition contains exact audited original JS/CSS and approved code-focused documents/license/metadata. No HTML, source art or neutral replacement SVG art, examples, named franchise data beyond necessary identity, media/audio, new source-side declarations or tools. Original source illustrations and fan rights are not relicensed by MIT. Once you have the actual verified local archive, install in an isolated consumer:

    npm install --offline --ignore-scripts --no-package-lock /path/to/verified-code-only.tgz

Inspect actual archive identity, exports and paths; verify installed JS/CSS HTTP response provenance and equal bytes. Source markup/art may be authorized separate test fixtures only, never archive content or source runtime fallback. See [Package inventory](docs/PACKAGES.md), [Release](docs/RELEASE.md) and [Notice](NOTICE.md). No new registry/release availability is claimed.

## Verification and accessibility

Existing source browser suite defines 25 native chapter scenarios at 930, 390 and 320 CSS px (75 cases), plus gallery at three widths. The narrow viewport uses reduced motion. Image decoding, initial overflow, page errors, actual native states and local export files are checked. Use locally available Playwright and Chromium:

    node tools/verify-all.cjs
    TEST_ONLY=letter-composer,garden-path-map node tools/test-components.cjs
    bash tools/verify-pack.sh

The last command checks all 26 illustrated source archives, not strict candidate payload. A source pass, archive inspection, installed-browser response evidence, hosted Pages deployment, actual security/advisory check and registry/release verification are separate. Do not infer one from the other. The exact new verification runs and evidence are recorded below.

Visible focus, native labels, semantic buttons and reduced motion support usable operation. Manual keyboard/focus retention, zoom, contrast and screen-reader feedback still require review. Table Fabric Contrast is a two-color numeric example, not accessibility certification. Firefly Pattern has manual pause plus motion preference styling; verify both independently. Read [Testing](docs/TESTING.md) and [Accessibility](docs/ACCESSIBILITY.md).

## Governance and support

| Guide | Purpose |
|---|---|
| [Architecture](docs/ARCHITECTURE.md) | Local state, independent native controls and host requirements |
| [Installation](docs/INSTALLATION.md), [Package inventory](docs/PACKAGES.md) | Source versus strict installed scope, held controls |
| [Testing](docs/TESTING.md), [Accessibility](docs/ACCESSIBILITY.md) | Actual state and evidence limitations |
| [Release](docs/RELEASE.md) | Exact artifact and external milestone separation |
| [Security](SECURITY.md), [Privacy](PRIVACY.md) | Safe synthetic input and private reporting |
| [Design](DESIGN.md), [Notice](NOTICE.md), [License](LICENSE) | Source motif and original software rights |
| [Contribution](CONTRIBUTING.md), [Support](SUPPORT.md), [Code of conduct](CODE_OF_CONDUCT.md), [Changelog](CHANGELOG.md) | Meaningful fixes and truthful verification |

Do not use fictional letters, RSVP, seats, estimates or route maps for actual communication, arrangements, transactions or navigation. Decorative seals must not impersonate official marks. No violence, coercion, harmful guidance, protected media/audio or external actions belong in this project.

## Verified release and archive inventory

The [v0.1.0 distribution inventory](docs/STAGING-INVENTORY.md) records 23 verified public GitHub package versions and named prereleases with all 69 exact matching release attachments. 46 public npm scope-specific archive variants are prepared offline, not submitted. All 26 canonical Pages URLs, sitemap and robots.txt responded successfully.

    npm install @brajesh31-dev/firefly-wedding-fan-ui@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
