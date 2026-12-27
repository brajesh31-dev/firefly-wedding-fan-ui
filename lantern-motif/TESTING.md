# Testing Lantern Motif

Existing [browser harness](../tools/test-components.cjs) includes this control at 930/390/320 CSS pixels, source art decode, overflow and page errors. From root with existing Playwright setup:

```sh
node --test lantern-motif/tests/contract.test.cjs
TEST_ONLY=lantern-motif node tools/test-components.cjs
```

Static contract verifies exact runtime/artwork digests, native IDs/types and fixture structure without browser.

1. fill `#n` with `7` → `#summary` text `7 MOTIFS`.
2. select `#shape` with `Circle` → `#summary` text `7 MOTIFS`.
3. select `#shade-color` with `#dfa8af` → `#summary` text `7 MOTIFS`.

Labelled select/range and textual count; Download explicit local.

New scenario expectations are source-derived; actual hosted/browser verification remains pending. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
