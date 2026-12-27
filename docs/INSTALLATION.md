
# Source and candidate installation

From authorized checkout serve root over loopback:

    python3 -m http.server 8080 --bind 127.0.0.1

Open localhost:8080 and browse original source gallery. Standalone localhost:8080/letter-composer/ is independent. Keep original HTML, CSS, JS and asset relative paths together. Source private manifests can be checked by existing illustrated local pack/install verification; content includes fan-inspired art not licensed for redistribution by MIT. Do not expose the checkout or node_modules wholesale.

Verified GitHub strict v0.1.0 omits HTML, imagery, neutral replacements, examples and new source-side type declarations. Only original generic eligible JS/CSS plus approved docs/license/metadata. Three named-runtime controls held source-only. Example eligible identity @brajesh31-dev/firefly-letter-composer@0.1.0; umbrella @brajesh31-dev/firefly-wedding-fan-ui@0.1.0 (GitHub verified). After obtaining actual verified archive, install offline in clean consumer:

    npm install --offline --ignore-scripts --no-package-lock /path/to/verified-code-only.tgz

Inspect exact manifest exports. Individual scripts/styles are slug.js and slug.css, umbrella uses slug/slug.js and slug/slug.css. Supply compatible host document before script deferred execution; for Letter Composer check source required #to, #from, #body, #tone, #salutation, #preview, #sign, #letter, #count, #summary and #save. See [source page](../letter-composer/index.html) and [runtime](../letter-composer/letter-composer.js) for actual controls/options and accessible labels. Use synthetic names and body; no actual message sent. The source IIFE is not imported constructor. Keep one compatible control per document.

Browser installed test requires actual installed JS/CSS response paths and bytes, not source fallback. Source markup/art can be detached authorized fixture only, never archive content. Consumer supplies independent presentation and semantic labels, verifies keyboard/motion/contrast. See [Architecture](ARCHITECTURE.md). Runtime no npm dependencies; browser automation development tool separate.

Public npm staging deferred. Verify exact authorized release/package availability and identity independently, never infer from manifest version or local archive. Do not switch registry/destination as workaround or share authentication secrets. See [Package inventory](PACKAGES.md), [Release](RELEASE.md) and [Testing](TESTING.md).

## GitHub Packages umbrella

With appropriate registry authentication:

    npm install @brajesh31-dev/firefly-wedding-fan-ui@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

See the [verified inventory](STAGING-INVENTORY.md) and individual component guides.
