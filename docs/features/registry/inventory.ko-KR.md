# 기존 UI 목록

[English](inventory.md) / [한국어](inventory.ko-KR.md)

경로는 각 원본 저장소의 루트를 기준으로 한다.

| 프로젝트    | 반복 UI                                               | 디자인 출처                                                                                                                  |
| ----------- | ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| ui          | Button, ButtonGroup, Card, Dialog, Select, Command    | `registry/ui/`와 `registry/theme.css`에서 둥근 모서리, 파란 기본색, 무채색 표면과 포커스 링을 조합한다.                      |
| tenki       | Button, ButtonGroup, Card, Dialog, Select, Command    | `src/components/ui/`와 `src/index.css`에서 파란 계열 팔레트, 용도별 전경색과 라이트/다크 색상을 공유한다.                    |
| blog        | 글과 프로젝트 목록, 페이지 제목, 내비게이션           | `src/components/`와 `src/styles/global.css`에서 Pretendard, IBM Plex Mono, 무채색 표면과 단계별 모서리 반경을 조합한다.      |
| skynote     | Panel, Select, 캡슐형 버튼                            | `src/components/ui/`와 `src/index.css`에서 짙은 녹색, 종이색, 금색, 둥근 모서리와 뚜렷한 포커스 외곽선을 조합한다.           |
| astrograph  | Button, Card, Command, Dialog, Input, Popover, Select | `src/components/ui/`, `src/index.css`, `src/features/astroneer/`                                                             |
| oa-helpdesk | Button, Tabs, Switch, Dialog, Status Pill, Starlight  | `apps/oa_web/src/app/tactile.css`, `apps/oa_web/src/components/ui/`, `apps/oa_web/src/components/ai/ai-starlight.module.css` |

Basic은 blog의 무채색 팔레트, 중간 굵기 레이블과 둥근 모서리를 따른다. Glass는 `astrograph`의 컴포넌트, 무채색 표면, 파란색 기본 동작과 은은한 배경 흐림 효과를 그대로 옮기고, 나머지 공통 컴포넌트에도 동일한 토큰을 적용한다. Tactile은 `oa-helpdesk`의 입체 표면, 음각 입력 필드, 상단 하이라이트와 탄성 눌림 피드백을 각 컴포넌트의 Tailwind CSS 유틸리티로 구현한다.
