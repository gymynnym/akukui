# Checks and Git hooks

[English](checks.md) / [Korean](checks.ko-KR.md)

Run [mise tasks](../../mise.toml) from the repository root. Apply formatting with `mise run format:write`.

| Task                | Scope                                                                             |
| ------------------- | --------------------------------------------------------------------------------- |
| `format:check`      | Oxfmt and gofmt                                                                   |
| `lint`              | Oxlint, Astro, TypeScript, Svelte, Go vet, CJK and Markdown rules                 |
| `test`              | Go scripts, registry builds, validation and [consumer tests](test.md)             |
| `audit`             | pnpm audit, Go module verification and govulncheck                                |
| `build`             | Registry validation and `web` build                                               |
| `repo:secret:check` | Gitleaks scan of `BASE_SHA..HEAD`, or all HEAD history if the base is unavailable |
| `deploy:check`      | Build and Wrangler dry run                                                        |

Run `mise run docs:markdown-delimiters:lint` to locate unrendered emphasis, strikethrough and inline code delimiters. Use `mise run docs:markdown-hyperlinks:lint` for links and anchors. Both checks run independently during pre-commit and `mise run lint`.

[Lefthook](../../lefthook.yml) checks staged secrets, documentation, language and formatting before commit. Before pushing it verifies branch names on origin and runs lint, tests and audits. The [CI/CD workflow](../../.github/workflows/ci-cd.yml) runs the checks independently and scans the commit range. See [Cloudflare deployment](deployment.md) for the publication steps and [hook checks](../../scripts/hooks/README.md) for the documentation rules.
