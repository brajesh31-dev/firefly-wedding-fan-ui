# Testing Guest RSVP

Existing [browser harness](../tools/test-components.cjs) includes this control at 930/390/320 CSS pixels, source art decode, overflow and page errors. From root with existing Playwright setup:

```sh
node --test guest-rsvp/tests/contract.test.cjs
TEST_ONLY=guest-rsvp node tools/test-components.cjs
```

Static contract verifies exact runtime/artwork digests, native IDs/types and fixture structure without browser.

1. fill `#name` with `Sample guest` → `#summary` text `3 GUESTS`.
2. click `#add` → `#summary` text `4 GUESTS`.
3. named `Sample guest · Awaiting` → `#tally` text `2 Awaiting · 2 Attending · 0 Declined`.
4. named `Sample guest · Attending` → `#tally` text `2 Awaiting · 1 Attending · 1 Declined`.

Generated named buttons include status, text tally for all three states; redraw may lose focus. Validation status may remain after valid add.

New scenario expectations are source-derived; actual hosted/browser verification remains pending. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
