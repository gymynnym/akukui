# Cloudflare deployment

[English](deployment.md) / [Korean](deployment.ko-KR.md)

## Prepare production

1. Configure `master` as the default branch. In GitHub Actions, restrict the `production` environment to that branch.
2. Confirm that the Cloudflare account manages the `akuk.in` zone and that `ui.akuk.in` is available for the [custom domain](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) in [wrangler.toml](../../wrangler.toml).
3. Add `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` as environment secrets. Scope the [deployment token](https://developers.cloudflare.com/workers/ci-cd/external-cicd/github-actions/) to the target account and zone with permission to deploy Workers and manage the custom domain.

## Verify `web` locally

```sh
mise run deploy:check
mise exec -- pnpm exec wrangler dev --local
```

`deploy:check` runs `build` before the Wrangler dry run. The [build check](../../scripts/web/validate.go) compares the published registry files with the validated JSON, checks each language's Pagefind index and matches the Create downloads to the catalog. The dry run reads the static assets without publishing. The local server serves the same files, including the generated error page for missing routes.

## Publish

The [workflow](../../.github/workflows/ci-cd.yml) tests the proposed merge for each pull request targeting `master`. Every push to `master`, including a merged pull request, starts a rolling release. Once every check passes, the deployment job downloads the same run's `dist` artifact and verifies the branch tip before running `mise run deploy`. Only the deployment step receives the Cloudflare secrets. Wrangler publishes `dist/` as Workers Static Assets without a Worker script.

After the first deployment, verify the public JSON and follow the [installation guide](../features/registry/contract.md) in clean consumer projects. The local installation suite uses a loopback server.
