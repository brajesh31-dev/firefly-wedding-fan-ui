# Testing Garden Lantern Grid

Existing [browser harness](../tools/test-components.cjs) includes this control at 930/390/320 CSS pixels, source art decode, overflow and page errors. From root with existing Playwright setup:

```sh
node --test garden-lantern-grid/tests/contract.test.cjs
TEST_ONLY=garden-lantern-grid node tools/test-components.cjs
```

Static contract verifies exact runtime/artwork digests, native IDs/types and fixture structure without browser.

1. named `Plot 1 empty` → `#summary` text `1/8 LANTERNS`.
2. named `Plot 2 empty` → `#summary` text `2/8 LANTERNS`.
3. click `#reset` → `#summary` text `0/8 LANTERNS`.
4. click `#undo` → `#summary` text `2/8 LANTERNS`.

Generated plot buttons identify position and current kind via aria-label, text stock independent of color; redraw can lose focus.

New scenario expectations are source-derived; actual hosted/browser verification remains pending. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
