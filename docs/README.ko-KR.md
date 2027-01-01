# akukui

[English](../README.md) / [한국어](README.ko-KR.md)

akukui는 정적 shadcn 레지스트리를 통해 여러 독립 디자인 스타일의 React, Astro, Svelte 컴포넌트 소스를 제공합니다.

`registry/styles/<id>/` 아래 각 스타일은 자체 컴포넌트 소스와 디자인 토큰을 제공합니다.

독립 이펙트는 스타일과 별도로 설치합니다.

## 개발

```sh
mise install
mise exec -- pnpm install --frozen-lockfile
mise exec -- lefthook install
mise run dev
```

`mise run check`로 저장소를 검사합니다. `mise run build`는 `web`, `registry` 의 빌드 산출물을 `dist/`에 생성합니다.

- [아키텍처](ARCHITECTURE.ko-KR.md)
- [레지스트리와 설치](features/registry/_index.ko-KR.md)
- [기여 방법](CONTRIBUTING.ko-KR.md)
- [Cloudflare 배포](development/deployment.ko-KR.md)
