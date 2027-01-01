import type { AstroComponentFactory } from 'astro/runtime/server/index.js'
import effectMetadata from '../../../../registry/effects/effects.json'
import { effectsSchema } from '../../../../registry/contract'
import { styles as registeredStyles } from '../../style-support'
import '../../../../registry/shared/tokens.css'

import.meta.glob(
  [
    '../../../../registry/styles/*/*.css',
    '!../../../../registry/styles/glass/tokens.css',
    '!../../../../registry/styles/glass/popover.css',
  ],
  { eager: true },
)

const astroComponents = import.meta.glob<{ default: AstroComponentFactory }>(
  '../../../../registry/styles/*/astro/components/*.astro',
  { eager: true },
)

export function styleComponent(styleId: string, component: string) {
  const path = `../../../../registry/styles/${styleId}/astro/components/${component}.astro`
  const match = astroComponents[path]?.default
  if (!match) throw new Error(`Missing Astro component: ${path}`)
  return match
}

export function styleSets<const Names extends readonly string[]>(required: Names) {
  return registeredStyles
    .filter((style) => required.every((name) => style.components.includes(name)))
    .map((style) => {
      const components = Object.fromEntries(
        required.map((name) => [name, styleComponent(style.id, name)]),
      ) as Record<Names[number], AstroComponentFactory>
      return { style, components }
    })
}

export const styles = registeredStyles.map((style) => ({
  ...style,
  Button: styleComponent(style.id, style.preview),
}))

export type Framework = (typeof styles)[number]['frameworks'][number]
export const labels = { react: 'React', astro: 'Astro', svelte: 'Svelte' } as const

export const packageManagers = [
  { id: 'npm', label: 'npm', run: 'npx' },
  { id: 'yarn', label: 'yarn', run: 'yarn dlx' },
  { id: 'pnpm', label: 'pnpm', run: 'pnpm dlx' },
  { id: 'bun', label: 'bun', run: 'bunx --bun' },
] as const

export type PackageManager = (typeof packageManagers)[number]['id']

export function cliCommand(framework: Framework, run: string, args: string) {
  const cli = framework === 'svelte' ? 'shadcn-svelte' : 'shadcn'
  return `${run} ${cli}@latest ${args}`
}

export const effects = effectsSchema.parse(effectMetadata)

export const frameworkCodeClass =
  "framework-code not-content @container min-w-0 px-3 pb-3 [--aku-tabs-panel-gap:0] [&_akukui-tabs[data-slot='tabs']>.tablist-wrapper>[data-slot='tabs-list']]:py-2! @max-[20rem]:[&_akukui-tabs[data-slot='tabs']>.tablist-wrapper_[data-slot='tabs-trigger']]:gap-1! @max-[20rem]:[&_akukui-tabs[data-slot='tabs']>.tablist-wrapper_[data-slot='tabs-trigger']]:px-1.5! @max-[18rem]:[&_akukui-tabs[data-slot='tabs']>.tablist-wrapper_[data-slot='tabs-trigger']]:px-1! @max-[18rem]:[&_akukui-tabs[data-slot='tabs']>.tablist-wrapper_[data-slot='tabs-trigger']]:text-xs! @max-[18rem]:[&_akukui-tabs[data-slot='tabs']>.tablist-wrapper>[data-slot='tabs-list']]:gap-0.5!"
