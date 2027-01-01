'use client'

import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'

export type KbdProps = useRender.ComponentProps<'kbd'>

const base =
  'pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-[var(--aku-radius-sm)] bg-[var(--aku-muted)] px-1 font-[family-name:var(--aku-sans)] text-[0.8125rem]/[1.125rem] font-medium text-[var(--aku-muted-foreground)] select-none in-data-[slot=tooltip-content]:bg-[var(--aku-background)]/20 in-data-[slot=tooltip-content]:text-[var(--aku-background)] [&_svg:not([class*="size-"])]:size-3'

export function Kbd({ render, ...props }: KbdProps) {
  return useRender({
    defaultTagName: 'kbd',
    render,
    props: {
      ...mergeProps<'kbd'>({ className: base }, props),
      'data-akukui': 'tactile',
      'data-slot': 'kbd',
    },
  })
}
