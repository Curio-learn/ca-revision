# CA Foundations Revision

A single-file study app for CA ANZ Foundations (CAF301 Financial Accounting first, CAF302 Financial Reporting later). It runs entirely in the browser: no accounts and no server. Progress is stored in the browser's localStorage.

Live: https://curio-learn.github.io/ca-revision/

## Deploying a change
1. Replace `index.html`.
2. Bump `VERSION` in `sw.js` (e.g. `ca-rev-v2`) and the `?v=N` query on `sw.js`, the manifest and the icons in `index.html`, so installed phones fetch the new version.

Self-study material, not official CA ANZ content.
