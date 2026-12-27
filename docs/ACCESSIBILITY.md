
# Accessibility and state review

The original UI uses native labels, buttons, inputs/selects and text areas, readable summaries, SVG roles/labels where present, focus-visible styles and reduced-motion CSS. These conventions plus baseline browser tests do not establish full accessibility conformance.

## Keyboard and focus

Navigate gallery search/chapter filter, Try chapter, iframe and standalone link by Tab/Shift+Tab. Verify native Enter/Space, arrows on ranges/selects and ordinary text editing. The preview heading receives focus on chapter selection; active iframe title describes chapter. For dynamic native views, check actual focus after replacing children: Correspondence Tray filing, Garden Lantern Grid activation, Paper Logic Grid confirmation, Garden Memory reveal/hide, Path Tile Reflection, Guest RSVP cycling, Evening Journal edit/delete/restore. A passing pointer or screenshot test is not keyboard verification.

Check readable text and native semantics in addition to color. Paper Logic Grid accessible labels indicate unknown/excluded/confirmed, Garden Lantern Grid plots include token state, memory buttons must communicate which entries are revealed/matched, count/summary distinguish limit rejection and accepted warnings. Verify focus and disabled/pressed state as actually implemented; do not assume every changed summary is a live announcement. Use assistive technology to assess status notification manually.

## Motion and responsive review

Source at 930, 390 and 320px defines initial overflow checks; additionally inspect post-action reflow and 200% zoom. Longer synthetic titles/bodies, dates, error messages and buttons should not overflow. Check visible focus outlines, readable cream/indigo/rose contrast, noncolor cues and minimum usable target area at mobile widths.

Firefly Pattern has explicit pause/resume visual glow; use reduced-motion setting and inspect actual CSS behavior and pause control. No audio. Other SVG/geometry changes should remain understandable without motion. Table Fabric Contrast gives actual numeric ratio of chosen colors but not formal compliance; manually review all actual text, focus and disabled styles separately.

The strict candidate removes all artwork and HTML, not source gallery. Host supplies compatible native labels/markup and own cleared art, so separate accessibility review is required. Named-runtime source-only controls still retain source accessibility guidance. Report exact chapter, source SHA or archive digest, browser/assistive tech, viewport/zoom, motion preference, expected and observed state/focus with fictional input. See [Testing](TESTING.md) and [Support](../SUPPORT.md).
