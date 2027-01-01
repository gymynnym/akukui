# Agent guidelines

Read the [architecture](docs/ARCHITECTURE.md), [contributing guide](CONTRIBUTING.md) and relevant [registry documentation](docs/features/registry/_index.md) before changing behavior. Prefer the Korean counterparts when working in Korean.

- Keep source and comments in English. Update the English and Korean documentation together.
- Edit registry sources and manifests. Regenerate JSON with `mise run registry:build`.
- Run `mise run format:check`, `mise run lint`, `mise run test`, `mise run audit` and `mise run build` from the root.
