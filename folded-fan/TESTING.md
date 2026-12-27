# Testing Folded Fan

Existing [browser harness](../tools/test-components.cjs) includes this control at 930/390/320 CSS pixels, source art decode, overflow and page errors. From root with existing Playwright setup:

```sh
node --test folded-fan/tests/contract.test.cjs
TEST_ONLY=folded-fan node tools/test-components.cjs
```

Static contract verifies exact runtime/artwork digests, native IDs/types and fixture structure without browser.

1. fill `#angle` with `140` → `#summary` text `140° · 7 RIBS`.
2. fill `#ribs-count` with `10` → `#summary` text `140° · 10 RIBS`.
3. select `#color` with `#616984` → `#summary` text `140° · 10 RIBS`.

Native labelled controls; summary gives both quantitative values independent of color. Export explicit local.

New scenario expectations are source-derived; actual hosted/browser verification remains pending. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
