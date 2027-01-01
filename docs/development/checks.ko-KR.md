# 검사와 Git 훅

[English](checks.md) / [한국어](checks.ko-KR.md)

저장소 루트에서 [mise 작업](../../mise.toml)을 실행한다. 포맷은 `mise run format:write`로 적용한다.

| 작업                | 범위                                                                       |
| ------------------- | -------------------------------------------------------------------------- |
| `format:check`      | Oxfmt, gofmt                                                               |
| `lint`              | Oxlint, Astro, TypeScript, Svelte, Go vet, CJK와 Markdown 규칙             |
| `test`              | Go 스크립트, 레지스트리 빌드와 검증, [소비 프로젝트 테스트](test.ko-KR.md) |
| `audit`             | pnpm audit, Go 모듈 검증, govulncheck                                      |
| `build`             | 레지스트리 검증과 `web` 빌드                                               |
| `repo:secret:check` | Gitleaks로 `BASE_SHA..HEAD` 검사, 기준 커밋이 없으면 HEAD의 전체 이력 검사 |
| `deploy:check`      | 빌드와 Wrangler 모의 배포                                                  |

`mise run docs:markdown-delimiters:lint`는 강조, 취소선, 인라인 코드로 렌더링되지 않은 구분자의 위치를 표시한다. `mise run docs:markdown-hyperlinks:lint`는 링크와 앵커를 검사한다. pre-commit과 `mise run lint`에서 두 검사를 독립적으로 실행한다.

[Lefthook](../../lefthook.yml)은 커밋 전에 스테이징한 비밀 정보, 문서, 언어와 포맷을 검사한다. 푸시 전에 origin 브랜치 이름을 확인하고 린트, 테스트와 감사를 실행한다. [CI/CD 워크플로](../../.github/workflows/ci-cd.yml)는 각 검사를 독립적으로 실행하고 커밋 범위에서 비밀 정보를 탐지한다. 배포 절차는 [Cloudflare 배포](deployment.ko-KR.md)에서, 문서 규칙은 [훅 검사](../../scripts/hooks/README.ko-KR.md)에서 설명한다.
