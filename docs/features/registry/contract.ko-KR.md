# 스타일, 토큰과 설치

[English](contract.md) / [한국어](contract.ko-KR.md)

## 스타일 계약

`registry/styles/<id>/style.json`에 디렉터리와 일치하는 고유 ID, 이름, 설명, 지원 프레임워크, 컴포넌트, 테마 옵션과 미리보기 컴포넌트를 선언한다. 각 프레임워크는 목록의 모든 컴포넌트를 구현해야 한다. [스키마](../../../registry/contract.ts)는 선언과 프레임워크별 manifest의 일치 여부를 검사한다. 등록된 각 스타일은 독립적인 소스를 선택하며 테마 모드는 선택한 소스의 색상을 변경한다.

[공통 토큰](../../../registry/shared/tokens.css)은 `--aku-` 접두어로 배경과 전경, 기본색, 보조색, 위험 동작, 경계, 포커스 링, 일반 글꼴과 고정폭 글꼴, 제목과 본문 크기, 모서리 반경, 그림자, 간격과 전환을 정의한다. 스타일 선택자는 `data-akukui` 속성을 가진 요소에 기본값을 재정의한다. 상위 요소에 `.dark`, `.light` 또는 `data-theme`을 지정하지 않으면 시스템 색상 모드를 따른다. 테마를 불러온 다음 해당 스타일 선택자에서 변수를 재정의할 수 있다.

## Button

`variant`는 `default`, `outline`, `destructive`를 지원하고 `size`는 `sm`, `default`, `lg`를 지원한다. 두 속성의 기본값은 `default`다. HTML 버튼 속성을 그대로 전달한다. 기본 타입은 `button`이며 폼 전송에는 `type="submit"`을 지정한다. 아이콘만 표시하는 버튼에는 접근 가능한 이름을 제공한다. 비활성 버튼은 브라우저의 기본 동작을 따른다.

## 스타일별 컴포넌트

`registry/styles/<id>/` 아래의 각 스타일은 동등한 독립 항목으로, `style.json`에 지원하는 프레임워크와 컴포넌트 목록을 개별 선언한다. 개별 설치에는 `<name>.json`을, 선택한 스타일 전체 설치에는 `preset.json`을 지정한다.

Basic, Glass와 Tactile은 React, Astro, Svelte에서 동일한 컴포넌트를 제공한다. Alert, Badge, Button, Button Group, Card, Checkbox, Combobox, Command, Context Menu, Dialog, Dropdown Menu, Hover Card, Input, Input Group, Kbd, Label, Popover, Progress, Select, Separator, Sidebar, Skeleton, Slider, Switch, Tabs, Textarea, Toggle, Toggle Group, Tooltip을 각 스타일에서 개별 설치할 수 있다.

- **Basic**은 각 컴포넌트에 Tailwind CSS 유틸리티 클래스를 직접 적용해 무채색 표면과 둥근 모서리를 표현하며, `src/akukui.css`에는 시맨틱 토큰과 애니메이션 CSS만 포함한다.
- **Glass**는 `astrograph` 테마를 바탕으로 반투명 무채색 표면, 흰색 전경색을 조합한 파란색 기본색, 컨트롤/카드/팝업 전반의 배경 흐림 효과를 적용한다.
- **Tactile**은 각 컴포넌트에 Tailwind CSS 유틸리티 클래스를 직접 적용하며, `src/akukui.css`에는 시맨틱 토큰, 입체 조명 변수와 애니메이션 CSS만 포함한다.

모든 스타일에서 Alert의 `destructive`, Card와 Switch의 `sm`, Input과 Input Group의 `sm`, `default`, `lg` 크기를 지원한다. Button Group과 Separator는 가로 또는 세로 방향을 지원한다. Progress는 `value`, `min`, `max`로 진행률을 표시한다.

React 컴포넌트는 `@base-ui/react`에 의존하며 Glass는 `cn`을 함께 선언한다. Button, Checkbox, Combobox, Command, Context Menu, Dialog, Dropdown Menu, Hover Card, Input, Popover, Progress, Select, Separator, Slider, Switch, Tabs, Toggle, Toggle Group, Tooltip은 Base UI 프리미티브를 감싸며 Alert, Badge, Button Group, Card, Input Group, Kbd, Label, Skeleton, Textarea는 `useRender`로 `render` 속성을 지원한다. Astro와 Svelte는 React 의존성 없이 네이티브 요소를 렌더링한다.

Command는 `items`의 `label`로 목록을 필터링한다. 각 항목에 고유한 `value`를 지정하며 `disabled`와 단축키 안내인 `shortcut`은 선택 사항이다. React와 Svelte는 선택한 값을 `onAction`에 전달한다. Astro는 해당 값을 `detail`에 포함한 `action` 이벤트를 상위 요소로 전파한다.

Astro Tabs는 `syncKey`가 같은 탭의 선택 값을 동기화하며 `icon-{index}`와 `panel-{index}` 슬롯을 지원한다. React Dialog는 `layout="custom"`으로 본문과 닫기 버튼을 직접 구성할 수 있다. 이때 `DialogClose`를 제공하고 접근 가능한 제목을 지정한다. React Select는 문자열 배열 외에 `value`, `label`과 선택적 `icon`을 지정한 항목도 지원한다.

Sidebar는 메뉴 버튼을 포함한다. React는 같은 모듈에서 공급자, 레이아웃, 메뉴 컴포넌트와 `useSidebar`를 내보낸다. Astro와 Svelte는 메뉴 그룹에 링크, 배지와 아이콘을 지정할 수 있다. 데스크톱에서는 아이콘 접기, 숨기기와 고정 모드를 지원한다. 접기를 활성화하면 모바일에서는 모달 대화상자로 열린다.

Badge는 `default`, `outline`, `secondary`, `destructive`, `ghost`, `link` 변형을 지원한다. Button은 `secondary`, `success`, `ghost`, `link` 변형, `xs`와 `icon`, `icon-xs`, `icon-sm`, `icon-lg` 크기도 지원한다. Astro와 Svelte의 팝업은 브라우저의 Popover API를 사용한다. 네이티브 Select는 `appearance: base-select`를 지원하는 브라우저에서 선택 목록에도 해당 스타일을 적용한다.

## 이펙트

[Confetti](../../../registry/effects/confetti-renderer.ts)는 `/r/<framework>/effects/confetti.json`에서 설치하며 중앙 축포, 양쪽 축포, 불꽃놀이 빵빠레 효과를 제공한다. UI 별칭 경로에 컴포넌트, `confetti.css`, `confetti-renderer.ts`를 함께 설치하며 테마, 프리셋, Base UI 의존성을 추가하지 않는다. 위치가 지정된 부모 안에 배치하거나 `global`로 화면 전체에 표시한다. `variant`, `count`, `colors`, `manual`을 지정하거나 프레임워크 핸들로 원할 때 발사한다. 동작 줄이기 설정에서는 비행과 회전 대신 투명도 전환으로 표시한다.

[Firework](../../../registry/effects/firework-renderer.ts)는 `/r/<framework>/effects/firework.json`에서 설치하며 로켓 궤적과 방사형 불꽃놀이(`mixed`, `chrysanthemum`, `willow`, `ring`)를 표시한다. UI 별칭 경로에 컴포넌트, `firework.css`, `firework-renderer.ts`를 함께 설치하며 테마, 프리셋, Base UI 의존성을 추가하지 않는다. 위치가 지정된 부모 안에 배치하거나 `global`로 화면 전체에 표시한다. `variant`, `count`, `colors`, `interval`, `manual`을 지정하거나 프레임워크 핸들에 정규화 좌표 `x`, `y`를 전달해 원하는 위치에서 발사한다. 동작 줄이기 설정에서는 상승과 비산 대신 투명도 전환으로 표시한다.

[Starlight](../../../registry/effects)는 `/r/<framework>/effects/starlight.json`에서 별도로 설치한다. UI 별칭 경로에 효과 소스와 직접 불러오는 키프레임 파일 `starlight.css`를 설치하며 테마, 프리셋, Base UI 의존성을 추가하지 않는다. 위치가 지정된 부모 안에 배치하고 `effort`로 반짝임 강도를 조절한다. 별과 빛남 색상은 `currentColor`를 따른다. `still`은 움직이는 별을 숨기고 동작 줄이기 설정은 투명도만 변경한다.

홈 배경인 [Wave](../../../registry/effects/wave-renderer.ts)는 `/r/<framework>/effects/wave.json`에서 설치한다. UI 별칭 경로에 컴포넌트, `wave.css`, `wave-renderer.ts`를 함께 설치한다. 부모에 높이를 지정하고 `relative isolate`를 적용한다. 점은 글자 색상을 따르며 `still`을 지정하거나 시스템에서 동작 줄이기를 활성화하면 파도가 정지한다.

## 소비 프로젝트 설정

TypeScript와 Tailwind CSS v4를 구성하고 해당 CLI를 초기화한 뒤 `components.json`에 UI 별칭을 지정한다. 공개 배포 후 해당 프레임워크의 명령을 실행하고 `<style>`을 등록된 스타일 ID(`basic`, `glass`, `tactile` 등)로, 스타일 프리셋 설치 시 `button.json`을 `preset.json`으로 지정한다.

```sh
npx shadcn@latest add https://ui.akuk.in/r/react/<style>/button.json
npx shadcn@latest add https://ui.akuk.in/r/astro/<style>/button.json
npx shadcn-svelte@latest add https://ui.akuk.in/r/svelte/<style>/button.json
```

CLI는 UI 별칭 경로에 컴포넌트를 설치하고 `src/akukui.css`에 테마를 설치한다. 앱 진입점이나 레이아웃에서 해당 스타일시트를 한 번 불러온다. React는 이름으로 컴포넌트를 가져오고 Astro와 Svelte는 기본 내보내기를 가져온다. 별칭과 CSS 설정은 [테스트 프로젝트](../../../tests/fixtures)를 참고한다. 스타일별 설치 경로가 겹치므로 재설치하거나 스타일을 전환하기 전에 로컬 변경 사항을 확인한다.
