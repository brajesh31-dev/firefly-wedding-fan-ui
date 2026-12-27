# Testing Garden Memory

Existing [browser harness](../tools/test-components.cjs) includes this control at 930/390/320 CSS pixels, source art decode, overflow and page errors. From root with existing Playwright setup:

```sh
node --test garden-memory/tests/contract.test.cjs
TEST_ONLY=garden-memory node tools/test-components.cjs
```

Static contract verifies exact runtime/artwork digests, native IDs/types and fixture structure without browser.

1. named `Card 1` → `#result` text `0/4 pairs · 0 attempts`.
2. named `Card 4` → `#result` text `1/4 pairs · 1 attempts`.
3. click `#reset` → `#result` text `0/4 pairs · 0 attempts`.

Generated buttons identify card number and revealed word, disabled opened/matched; redraw may lose focus.

New scenario expectations are source-derived; actual hosted/browser verification remains pending. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
