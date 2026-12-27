# Testing Invitation Layout

Existing [browser harness](../tools/test-components.cjs) includes this control at 930/390/320 CSS pixels, source art decode, overflow and page errors. From root with existing Playwright setup:

```sh
node --test invitation-layout/tests/contract.test.cjs
TEST_ONLY=invitation-layout node tools/test-components.cjs
```

Static contract verifies exact runtime/artwork digests, native IDs/types and fixture structure without browser.

1. fill `#heading` with `Sample garden tea` → `#title` text `Sample garden tea`.
2. select `#align` with `right` → `#summary` text `PAPER INVITATION`.
3. select `#orientation` with `Landscape` → `#summary` text `PAPER INVITATION`.
4. fill `#size` with `34` → `#summary` text `PAPER INVITATION`.

Native labels and literal text outputs; orientation/size not communication status, Export explicit local.

New scenario expectations are source-derived; actual hosted/browser verification remains pending. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
