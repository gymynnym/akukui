# Cloudflare 배포

[English](deployment.md) / [한국어](deployment.ko-KR.md)

## 운영 환경 준비

1. GitHub 기본 브랜치를 `master`로 지정한다. GitHub Actions의 `production` 환경에서 이 브랜치만 배포하도록 제한한다.
2. Cloudflare 계정에서 `akuk.in` 영역을 관리하는지, [wrangler.toml](../../wrangler.toml)에 지정한 `ui.akuk.in`을 [사용자 지정 도메인](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)으로 연결할 수 있는지 확인한다.
3. 환경 비밀 값으로 `CLOUDFLARE_ACCOUNT_ID`와 `CLOUDFLARE_API_TOKEN`을 등록한다. [배포 토큰](https://developers.cloudflare.com/workers/ci-cd/external-cicd/github-actions/)에는 대상 계정과 영역에서 Workers를 배포하고 사용자 지정 도메인을 관리하는 데 필요한 권한을 부여한다.

## 로컬 검증

```sh
mise run deploy:check
mise exec -- pnpm exec wrangler dev --local
```

`deploy:check`는 `build`를 실행한 후 Wrangler로 모의 배포한다. [빌드 검사](../../scripts/web/validate.go)는 배포할 레지스트리 파일을 검증한 JSON과 대조하고 언어별 Pagefind 인덱스를 검사하며 Create 다운로드 링크를 카탈로그와 비교한다. 모의 배포는 정적 자산을 읽고 업로드 전에 종료한다. 로컬 서버는 같은 파일을 제공하며 존재하지 않는 경로에는 빌드에서 생성한 오류 페이지를 반환한다.

## 배포

[워크플로](../../.github/workflows/ci-cd.yml)는 `master` 대상 PR의 예상 병합 결과를 검사한다. PR 병합을 포함해 `master`에 변경 사항이 반영될 때마다 롤링 릴리스를 시작한다. 모든 검사가 통과하면 배포 작업이 같은 실행에서 생성한 `dist` 산출물을 내려받고 해당 커밋이 여전히 브랜치의 최신 커밋인지 확인한 후 `mise run deploy`를 실행한다. Cloudflare 인증 정보는 배포 단계에만 전달한다. Wrangler는 별도 Worker 스크립트 없이 `dist/`를 Workers Static Assets로 배포한다.

첫 배포 후 공개 JSON에 접근할 수 있는지 확인하고 깨끗한 소비 프로젝트에서 [설치 가이드](../features/registry/contract.ko-KR.md)를 따라 설치한다. 로컬 설치 테스트는 루프백 서버를 사용한다.
