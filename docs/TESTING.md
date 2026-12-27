
# Actual source and installed test evidence

The existing source suite uses Playwright/Chromium as development tooling only; static UI runtime has no npm dependencies. Install a locally authorized development test runtime using its normal path. Record any unavailable browser installer or runner rather than calling an unrun test passing.

With installed browser tooling:

    node tools/verify-all.cjs
    TEST_ONLY=letter-composer,garden-path-map node tools/test-components.cjs
    bash tools/verify-pack.sh

Use PLAYWRIGHT_MODULE when required. The existing component runner defines all 25 native scenarios at 930, 390, 320 CSS px (75 width/interaction cases). It decodes original images, checks initial document overflow, captures page errors and writes local screenshots. At 320 reduced-motion context is enabled. The gallery adds three matching width cases: 25 cards, six Paper atelier cards, Folded Fan search and actual iframe rib count change, no matches, restore all, actual Letter Composer body count, image decode and frame fitting. These counts describe the baseline suite, not observed new source verification.

Existing [source archive check](../tools/verify-pack.sh) packs/installs each original art-bearing source component and umbrella with clean offline cache, scripts disabled, verifies HTML/assets. It is separate from strict original-code test.

## Meaningful native cases

Use [25 worked recipes](../README.md#worked-chapter-interactions) for exact inputs/outputs. Test correspondence move/undo and rotation-dependent fit; Letter Composer local export content and current text counts; Letter Replies append/undo (not edit). Thread Spools capacity rejects before snapshot; fan ribs and lantern motif counts correspond to actual SVG. Invitation Layout sets actual CSS align/font and exported params. Festival Clock next/previous day synthetic arithmetic, Garden Lantern colored capacity/Undo and Firefly Pattern pause via data-paused (manually inspect motion too). Pressed Flower SVG and Moon Reflection actual geometry, not static previews.

Venue Seating rejects full assignment, RSVP cycles local count/export, Venue Estimate symbolic points, Event Timeline reports overlaps of accepted sessions. Table Fabric Contrast actual ratio only. Paper Logic Grid row/column propagation with Undo, Garden Memory match/reveal/hide, Path Tile Reflection mirrored entire edit, Garden Path Map alternate synthetic route and unreachable Pond. Evening Journal edit/delete/restore and current JSON. Source named modules tested source-only; no new protected material or name payload. Never use real correspondence, event information, reservations, routes, official credentials or private guest data; no physical construction, harmful guidance or audio.

## Strict candidate tests

Inspect exact separate allowlisted archive entries and original JS/CSS byte hashes, package name/version/exports and digest. 22 eligible controls + umbrella => 23 candidates per form and 69 overall only if generated. No HTML/art/neutral substitutes/examples/named data beyond identity/new source-side types/media. Offline install actual archive in separate clean consumer. Browser tests run native actions for eligible original controls in individual and umbrella forms with response paths and byte proof from installed JS/CSS. Authorized source markup/art separate test-only fixture, never package content or source runtime fallback. Three named-runtime controls held entirely.

Record exact source SHA, artifact digest, command, browser, counts, result and unavailable checks, distinguish source, offline, actual installed browser, hosted Pages, CodeQL/advisory and registry/release evidence. No new availability or public npm staging asserted. See [Accessibility](ACCESSIBILITY.md), [Release](RELEASE.md) and [Security](../SECURITY.md).

## Recorded CI evidence

[Source contracts](https://github.com/brajesh31-dev/firefly-wedding-fan-ui/actions/runs/52065868082): 75 browser cases, 303 actions, 492 assertions and strict TypeScript declarations. [Installed archives](https://github.com/brajesh31-dev/firefly-wedding-fan-ui/actions/runs/52065868052): 132 browser cases across individual and umbrella, 264 actual response-byte checks. [Pages](https://github.com/brajesh31-dev/firefly-wedding-fan-ui/actions/runs/52065868087) and [full CodeQL setup](https://github.com/brajesh31-dev/firefly-wedding-fan-ui/actions/runs/52065867836) passed.
