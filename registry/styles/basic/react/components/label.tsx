'use client'

import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'

export type LabelProps = useRender.ComponentProps<'label'>

const base =
  'inline-flex items-center gap-[calc(2*var(--aku-space))] text-[var(--aku-foreground)] font-[family-name:var(--aku-sans)] font-medium text-[0.875rem]/[1.4] tracking-[-0.01em] select-none has-[:disabled,[data-disabled]]:cursor-not-allowed has-[:disabled,[data-disabled]]:opacity-50'

export function Label({ render, ...props }: LabelProps) {
  return useRender({
    defaultTagName: 'label',
    render,
    props: {
      ...mergeProps<'label'>({ className: base }, props),
      'data-akukui': 'basic',
      'data-slot': 'label',
    },
  })
}
