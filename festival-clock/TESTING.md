# Testing Festival Clock

Existing [browser harness](../tools/test-components.cjs) includes this control at 930/390/320 CSS pixels, source art decode, overflow and page errors. From root with existing Playwright setup:

```sh
node --test festival-clock/tests/contract.test.cjs
TEST_ONLY=festival-clock node tools/test-components.cjs
```

Static contract verifies exact runtime/artwork digests, native IDs/types and fixture structure without browser.

1. fill `#time` with `00:30` → `#readout` text `01:00 · same day`.
2. fill `#offset` with `-60` → `#readout` text `23:30 · previous day`.
3. click `#reset` → `#readout` text `00:15 · next day`.

Time/range labels, readable day offset and digital time independent of hand angles.

New scenario expectations are source-derived; actual hosted/browser verification remains pending. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
