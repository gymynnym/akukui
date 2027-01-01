# UI inventory

[English](inventory.md) / [Korean](inventory.ko-KR.md)

Paths are relative to each source repository.

| Project     | Recurring UI                                          | Design sources                                                                                                               |
| ----------- | ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| ui          | Button, ButtonGroup, Card, Dialog, Select, Command    | `registry/ui/` and `registry/theme.css` pair rounded controls with a blue primary, neutral surfaces and a focus ring.        |
| tenki       | Button, ButtonGroup, Card, Dialog, Select, Command    | `src/components/ui/` and `src/index.css` share the blue palette, semantic foregrounds and light/dark colors.                 |
| blog        | Post and project lists, page headings, navigation     | `src/components/` and `src/styles/global.css` combine Pretendard, IBM Plex Mono, neutral surfaces and a radius scale.        |
| skynote     | Panel, Select, pill buttons                           | `src/components/ui/` and `src/index.css` combine dark green ink, paper, gold, rounded edges and visible focus outlines.      |
| astrograph  | Button, Card, Command, Dialog, Input, Popover, Select | `src/components/ui/`, `src/index.css`, `src/features/astroneer/`                                                             |
| oa-helpdesk | Button, Tabs, Switch, Dialog, Status Pill, Starlight  | `apps/oa_web/src/app/tactile.css`, `apps/oa_web/src/components/ui/`, `apps/oa_web/src/components/ai/ai-starlight.module.css` |

Basic follows the blog’s neutral palette, medium-weight labels and rounded corners. Glass brings the `astrograph` components, neutral surfaces, blue primary action and subtle backdrop blur accents into the registry and extends the same tokens to the remaining shared components. Tactile adapts the tactile surfaces, recessed inputs, specular highlights and spring press feedback from `oa-helpdesk` with Tailwind CSS utilities inside each component.
