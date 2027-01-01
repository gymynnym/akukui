---
title: Theming
description: Customize a style with CSS variables and switch between light and dark mode.
---

Choose a style for the component design and use CSS variables to adjust its appearance.

## Styles

Each style in the registry ships its own component sources and token values under its `data-akukui` selector. Choose a style on any component page or customize tokens and copy the install command on **create**.

Glass adapts `astrograph` with translucent neutral surfaces, a blue primary color with white text and subtle backdrop blur across controls, cards and popups.

## Colors

Override the style selector after importing the theme. Pair the background color with a readable foreground.

```css
[data-akukui='basic'] {
  --aku-primary: #164575;
  --aku-primary-foreground: #ffffff;
}
```

## Dark mode

The theme follows the system by default. Set `data-theme="dark"` or `data-theme="light"` on a parent element to override it. The `.dark` and `.light` classes also work.
