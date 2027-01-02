# Styles, tokens and installation

[English](contract.md) / [Korean](contract.ko-KR.md)

## Style contract

Each `registry/styles/<id>/style.json` declares a unique directory ID, name, description, frameworks, components, theme options and a preview component. Every listed framework must implement the listed components. The [schema](../../../registry/contract.ts) checks these fields against each framework manifest. Each registered style selects independent sources, and theme modes change the colors of the selected source.

[Shared tokens](../../../registry/shared/tokens.css) define the `--aku-` properties for surfaces, foregrounds, primary, muted and destructive actions, borders, focus rings, sans and mono fonts, heading and body sizes, radii, shadow, spacing and transitions. Style selectors override these defaults on elements with `data-akukui`. The system color scheme applies unless a parent sets `.dark`, `.light` or `data-theme`. Override variables on the relevant style selector after importing the theme.

## Button

Use `variant` with `default`, `outline` or `destructive`, and `size` with `sm`, `default` or `lg`. Both default to `default`. Native button attributes pass through. The default type is `button`. Supply `type="submit"` to submit forms. Give icon-only buttons an accessible name. Disabled buttons retain native behavior.

## Styles and components

Each style under `registry/styles/<id>/` is an independent peer that declares its own supported frameworks and component list in `style.json`. Use `<name>.json` for standalone installation or `preset.json` for all components in the selected style.

Basic, Glass and Tactile offer the same components for React, Astro and Svelte. Each style supports standalone installation of Alert, Badge, Button, Button Group, Card, Checkbox, Combobox, Command, Context Menu, Dialog, Dropdown Menu, Hover Card, Input, Input Group, Kbd, Label, Popover, Progress, Select, Separator, Sidebar, Skeleton, Slider, Switch, Tabs, Textarea, Toggle, Toggle Group and Tooltip.

- **Basic** applies Tailwind CSS utilities inside each component for neutral surfaces and rounded corners, shipping only semantic tokens and animation CSS in `src/akukui.css`.
- **Glass** adapts the `astrograph` theme with translucent neutral surfaces, a blue primary color with white foreground text and backdrop blur across controls, cards and popups.
- **Tactile** applies Tailwind CSS utilities inside each component and ships only semantic tokens, lighting variables and animation CSS in `src/akukui.css`.

All styles support the `destructive` Alert variant, `sm` cards and switches, and `sm`, `default` and `lg` inputs and input groups. Button Group and Separator support horizontal and vertical orientations. Progress uses `value`, `min` and `max`.

React components declare `@base-ui/react` (and `cn` for Glass). Button, Checkbox, Combobox, Command, Context Menu, Dialog, Dropdown Menu, Hover Card, Input, Popover, Progress, Select, Separator, Slider, Switch, Tabs, Toggle, Toggle Group and Tooltip wrap Base UI primitives. Alert, Badge, Button Group, Card, Input Group, Kbd, Label, Skeleton and Textarea use `useRender` to support element composition through the `render` prop. Astro and Svelte render native elements without React dependencies.

Command filters `items` by `label`. Each item has a unique `value` and optionally accepts `disabled` and a `shortcut` hint. React and Svelte pass the chosen value to `onAction`. Astro emits a bubbling `action` event with the value in `detail`.

Astro Tabs synchronizes the selected value across groups with the same `syncKey` and accepts `icon-{index}` and `panel-{index}` slots. For a custom React Dialog body, set `layout="custom"`, supply an accessible title and include `DialogClose`. React Select accepts strings or objects with `value`, `label` and an optional `icon`.

Sidebar includes the menu button. React exports the provider, layout, menu controls and `useSidebar` from the same module. Astro and Svelte accept menu groups with optional links, badges and icons. Desktop panels support icon, offcanvas and fixed modes. Mobile panels open in a modal dialog when collapsing is enabled.

Badge accepts `default`, `outline`, `secondary`, `destructive`, `ghost` and `link`. Button also accepts `secondary`, `success`, `ghost` and `link` variants and `xs`, `icon`, `icon-xs`, `icon-sm` and `icon-lg` sizes. Astro and Svelte popups use the browser Popover API. Native Select also styles the picker where browsers support `appearance: base-select`.

## Effects

Install [Confetti](../../../registry/effects/confetti-renderer.ts) from `/r/<framework>/effects/confetti.json` to trigger celebratory confetti bursts, side cannons or fireworks. The component, `confetti.css` and `confetti-renderer.ts` share the UI alias directory without adding theme or Base UI dependencies. Place it inside a positioned container or set `global` for the full viewport. Configure `variant`, `count`, `colors` and `manual`, or fire on demand via the framework handle. Reduced motion replaces ballistic movement with an opacity fade.

Install [Firework](../../../registry/effects/firework-renderer.ts) from `/r/<framework>/effects/firework.json` to launch glowing rockets and radial bursts (`mixed`, `chrysanthemum`, `willow` or `ring`). The component, `firework.css` and `firework-renderer.ts` share the UI alias directory without adding theme or Base UI dependencies. Place it inside a positioned container or set `global` for the full viewport. Configure `variant`, `count`, `colors`, `interval` and `manual`, or aim bursts on demand with normalized `x` and `y` coordinates via the framework handle. Reduced motion replaces launches and sparks with an opacity fade.

Install [Starlight](../../../registry/effects) separately from `/r/<framework>/effects/starlight.json`. The UI alias receives the effect source and the `starlight.css` keyframes it imports. Installation leaves themes and presets unchanged and requires no Base UI dependency. Use a positioned parent and adjust intensity with `effort`. Stars and glow follow `currentColor`. The `still` prop hides animated stars. Reduced motion only changes opacity.

Install [Wave](../../../registry/effects/wave-renderer.ts) from `/r/<framework>/effects/wave.json` to reuse the home page background. The component, `wave.css` and `wave-renderer.ts` share the UI alias directory. Give the parent a height and apply `relative isolate`. The dots inherit the text color. The `still` prop or the system reduced motion preference keeps the wave static.

## Consumer setup

Configure TypeScript and Tailwind CSS v4, initialize the matching CLI and define the UI alias in `components.json`. After publication, run the command for the selected framework and replace `<style>` with a registered style ID (such as `basic`, `glass` or `tactile`), or replace `button.json` with `preset.json` for the style preset.

```sh
npx shadcn@latest add https://ui.akuk.in/r/react/<style>/button.json
npx shadcn@latest add https://ui.akuk.in/r/astro/<style>/button.json
npx shadcn-svelte@latest add https://ui.akuk.in/r/svelte/<style>/button.json
```

The CLI installs the component under the UI alias and its theme at `src/akukui.css`. Import that stylesheet once in the app entry or layout. React components use named exports. Astro and Svelte use default imports. See the [fixtures](../../../tests/fixtures) for alias and stylesheet examples. Review local changes before reinstalling or switching styles because the target files overlap.
