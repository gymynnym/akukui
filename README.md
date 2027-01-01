# akukui

[English](README.md) / [Korean](docs/README.ko-KR.md)

akukui distributes editable React, Astro and Svelte components across independent design styles through static shadcn registries.

Each style under `registry/styles/<id>/` ships its own component sources and design tokens.

Install standalone effects separately from styles.

## Development

```sh
mise install
mise exec -- pnpm install --frozen-lockfile
mise exec -- lefthook install
mise run dev
```

Run `mise run check` for repository checks. `mise run build` generates the `web` and `registry` build outputs in `dist/`.

- [Architecture](docs/ARCHITECTURE.md)
- [Registry and installation](docs/features/registry/_index.md)
- [Contributing](CONTRIBUTING.md)
- [Cloudflare deployment](docs/development/deployment.md)
