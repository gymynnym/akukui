'use client'

import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import { cn } from 'cn'

export type LabelProps = useRender.ComponentProps<'label'>

const base = cn(
  'flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50',
)

export function Label({ render, ...props }: LabelProps) {
  return useRender({
    defaultTagName: 'label',
    render,
    props: {
      ...mergeProps<'label'>({ className: base }, props),
      'data-akukui': 'glass',
      'data-slot': 'label',
    },
  })
}
