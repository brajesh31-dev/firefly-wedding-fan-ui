# Testing Event Timeline

Existing [browser harness](../tools/test-components.cjs) includes this control at 930/390/320 CSS pixels, source art decode, overflow and page errors. From root with existing Playwright setup:

```sh
node --test event-timeline/tests/contract.test.cjs
TEST_ONLY=event-timeline node tools/test-components.cjs
```

Static contract verifies exact runtime/artwork digests, native IDs/types and fixture structure without browser.

1. click `#add` → `#summary` text `3 SESSIONS`.
2. click `#undo` → `#conflicts` text `No conflicts`.
3. fill `#name` with `Sample paper exhibit` → `#summary` text `2 SESSIONS`.

Native time/name/range and separate overlap text; Undo disabled at initial count.

New scenario expectations are source-derived; actual hosted/browser verification remains pending. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
