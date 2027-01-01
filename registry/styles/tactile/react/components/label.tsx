'use client'

import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'

export type LabelProps = useRender.ComponentProps<'label'>

const base =
  'inline-flex items-center gap-2 text-sm leading-none font-medium text-[var(--aku-foreground)] select-none has-[:disabled,[data-disabled]]:cursor-not-allowed has-[:disabled,[data-disabled]]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50'

export function Label({ render, ...props }: LabelProps) {
  return useRender({
    defaultTagName: 'label',
    render,
    props: {
      ...mergeProps<'label'>({ className: base }, props),
      'data-akukui': 'tactile',
      'data-slot': 'label',
    },
  })
}
