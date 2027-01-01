'use client'

import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import { cn } from 'cn'

export type ButtonGroupProps = useRender.ComponentProps<'div'> & {
  orientation?: 'horizontal' | 'vertical'
}

const base =
  "flex w-fit items-stretch has-[>[data-slot=button-group]]:gap-2 [&>*]:focus-visible:relative [&>*]:focus-visible:z-10 has-[select[aria-hidden=true]:last-child]:[&>[data-slot=select-trigger]:last-of-type]:rounded-r-md [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1"

const orientations = {
  horizontal:
    '[&>*:not(:first-child)]:rounded-l-none [&>*:not(:first-child)]:border-l-0 [&>*:not(:last-child)]:rounded-r-none',
  vertical:
    'flex-col [&>*:not(:first-child)]:rounded-t-none [&>*:not(:first-child)]:border-t-0 [&>*:not(:last-child)]:rounded-b-none',
} as const

export function ButtonGroup({
  render,
  role = 'group',
  orientation = 'horizontal',
  ...props
}: ButtonGroupProps) {
  return useRender({
    defaultTagName: 'div',
    render,
    props: {
      ...mergeProps<'div'>({ role, className: cn(base, orientations[orientation]) }, props),
      'data-akukui': 'glass',
      'data-slot': 'button-group',
      'data-orientation': orientation,
    },
  })
}
