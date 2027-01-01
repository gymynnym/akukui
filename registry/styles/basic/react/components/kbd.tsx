'use client'

import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'

export type KbdProps = useRender.ComponentProps<'kbd'>

const base =
  'inline-flex items-center justify-center gap-[var(--aku-space)] min-w-[calc(5*var(--aku-space))] h-[calc(5*var(--aku-space))] px-[calc(1.5*var(--aku-space))] box-border rounded-[var(--aku-radius-sm)] bg-[var(--aku-muted)] text-[var(--aku-muted-foreground)] font-[family-name:var(--aku-sans)] font-normal text-[0.6875rem]/[1] select-none'

export function Kbd({ render, ...props }: KbdProps) {
  return useRender({
    defaultTagName: 'kbd',
    render,
    props: {
      ...mergeProps<'kbd'>({ className: base }, props),
      'data-akukui': 'basic',
      'data-slot': 'kbd',
    },
  })
}
