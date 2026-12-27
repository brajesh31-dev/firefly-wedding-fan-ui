# Testing Envelope Fit

Existing [browser harness](../tools/test-components.cjs) includes this control at 930/390/320 CSS pixels, source art decode, overflow and page errors. From root with existing Playwright setup:

```sh
node --test envelope-fit/tests/contract.test.cjs
TEST_ONLY=envelope-fit node tools/test-components.cjs
```

Static contract verifies exact runtime/artwork digests, native IDs/types and fixture structure without browser.

1. press `#rotate` with `Space` → `#fit` text `Does not fit`.
2. fill `#eh` with `150` → `#fit` text `Fits`.
3. press `#rotate` with `Space` → `#fit` text `Fits`.

Native range labels and Rotate checkbox, textual fit independent of rectangles.

New scenario expectations are source-derived; actual hosted/browser verification remains pending. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
