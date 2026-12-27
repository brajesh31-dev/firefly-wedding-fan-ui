# Testing Correspondence Tray

Existing [browser harness](../tools/test-components.cjs) includes this control at 930/390/320 CSS pixels, source art decode, overflow and page errors. From root with existing Playwright setup:

```sh
node --test correspondence-tray/tests/contract.test.cjs
TEST_ONLY=correspondence-tray node tools/test-components.cjs
```

Static contract verifies exact runtime/artwork digests, native IDs/types and fixture structure without browser.

1. select `#folder` with `Filed` → `#summary` text `4 LETTERS`.
2. click `#file` → `#trays .card:nth-child(3) h3` text `Filed · 2`.
3. click `#undo` → `#trays .card:nth-child(3) h3` text `Filed · 1`.

Native labelled selects/actions and per-folder heading counts. Undo disabled until actual move.

New scenario expectations are source-derived; actual hosted/browser verification remains pending. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
