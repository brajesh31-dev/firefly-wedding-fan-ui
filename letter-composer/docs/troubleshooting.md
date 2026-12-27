# Letter Composer: diagnosis and verification

[Fixture](../tests/fixtures/scenario.json) · [Data contract](data-contract.md) · [Static test](../tests/contract.test.cjs)

## State-specific diagnosis

Count applies to body only, not recipient or signature; whitespace-only body yields0 words but nonzero characters and line count. Native maxlength constrains normal editing, not separate validation. Host HTML default sender includes a fictional character preset; generic original JS reads host field only, so new code-only host supplies neutral fictional sender. No download executed.

Start from a fresh standalone page; compare the actual count/label/property and check event notifications against [native input table](data-contract.md#native-controls). If a dynamic target was replaced, reacquire it rather than holding a stale element.

## Reproduction

Set recipient Paper friend and sender Garden club. Replace body with two invented lines: Paper note and Garden card. Four words, 22 characters including newline, two lines. Clear body for0 words,0 characters,0 lines. Change paper tone independently; no real message sent.

Inspect the exact selector and all expected assertions in the fixture. Do not remove a disabled guard, change a numeric result or relax an assertion simply to pass a test.

## Verification commands

From the repository root:

```sh
node --check letter-composer/letter-composer.js
node --test letter-composer/tests/contract.test.cjs
```

Static checks verify syntax and declared source contracts, not browser interaction or layout. Existing [repository browser tests](../../tools/test-components.cjs) remain available when the supported browser runtime is installed; run the interaction scenario in a fresh document separately. No actual browser tests, audio or export actions were executed in this documentation pass. Report failures with synthetic inputs, expected/actual state, browser and width, not credentials or real information.

Source gallery art paths are separate from code-only distribution. A missing illustration is not an authorization to reconstruct or redistribute it; use authorized host assets. Review [integration](integration.md) for artifact boundaries and conditional install command.
