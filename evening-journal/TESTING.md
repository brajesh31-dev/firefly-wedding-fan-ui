# Testing Evening Journal

Existing [browser harness](../tools/test-components.cjs) includes this control at 930/390/320 CSS pixels, source art decode, overflow and page errors. From root with existing Playwright setup:

```sh
node --test evening-journal/tests/contract.test.cjs
TEST_ONLY=evening-journal node tools/test-components.cjs
```

Static contract verifies exact runtime/artwork digests, native IDs/types and fixture structure without browser.

1. click `#save` → `#summary` text `1 NOTES`.
2. named `Edit 1` → `#save` text `Save edit`.
3. fill `#body` with `Revised quiet note.` → `#summary` text `1 NOTES`.
4. click `#save` → `#save` text `Add note`.
5. named `Delete 1` → `#summary` text `0 NOTES`.
6. click `#undo` → `#summary` text `1 NOTES`.

Generated Edit/Delete buttons name numeric record ID; current Save label distinguishes edit mode. Restored record uses original ID, redraw may lose focus.

New scenario expectations are source-derived; actual hosted/browser verification remains pending. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
