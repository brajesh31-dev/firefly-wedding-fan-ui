# Testing Firefly Pattern

Existing [browser harness](../tools/test-components.cjs) includes this control at 930/390/320 CSS pixels, source art decode, overflow and page errors. From root with existing Playwright setup:

```sh
node --test firefly-pattern/tests/contract.test.cjs
TEST_ONLY=firefly-pattern node tools/test-components.cjs
```

Static contract verifies exact runtime/artwork digests, native IDs/types and fixture structure without browser.

1. fill `#count` with `18` → `#summary` text `18 DECORATIVE LIGHTS`.
2. click `#pause` → `#pause` text `Resume glow`.
3. select `#color` with `#df9bb4` → `#summary` text `18 DECORATIVE LIGHTS`.
4. click `#pause` → `#pause` text `Pause glow`.

Native sliders/select and Pause/Resume label; text count. Confirm pause and reduced-motion styles rather than claiming animation universally stopped.

New scenario expectations are source-derived; actual hosted/browser verification remains pending. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
