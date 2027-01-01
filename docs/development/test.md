# Installation tests

[English](test.md) / [Korean](test.ko-KR.md)

`mise run test` builds the registry, then validates it and runs the [installation suite](../../tests/install.test.ts). Each case copies a clean fixture outside the repository and links only its declared build dependencies from the locked packages.

The local HTTP server substitutes its origin for the production origin in registry dependencies. Each CLI downloads the item and theme. The tests check installed paths, isolated CSS, rendered labels, native attributes and disabled state. React and Svelte use Vite server builds for rendering. Astro builds static HTML. Public HTTPS installation requires a separate check after deployment.
