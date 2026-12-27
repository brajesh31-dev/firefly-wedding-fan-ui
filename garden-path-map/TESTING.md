# Testing Garden Path Map

Existing [browser harness](../tools/test-components.cjs) includes this control at 930/390/320 CSS pixels, source art decode, overflow and page errors. From root with existing Playwright setup:

```sh
node --test garden-path-map/tests/contract.test.cjs
TEST_ONLY=garden-path-map node tools/test-components.cjs
```

Static contract verifies exact runtime/artwork digests, native IDs/types and fixture structure without browser.

1. press `#closed` with `Space` → `#route` text `Gate → Tea → Bridge → Garden · 8 units`.
2. select `#to` with `Pond` → `#route` text `No route`.
3. press `#closed` with `Space` → `#route` text `Gate → Pond · 2 units`.

Native endpoint/closure controls; route string and mock units readable independently of highlighted SVG.

New scenario expectations are source-derived; actual hosted/browser verification remains pending. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
