'use client'

import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'

export type ButtonGroupProps = useRender.ComponentProps<'div'> & {
  orientation?: 'horizontal' | 'vertical'
}

const base =
  'inline-flex w-fit max-w-full items-stretch *:focus-visible:relative *:focus-visible:z-10 *:hover:relative *:hover:z-10 has-[>[data-slot=button-group]]:gap-2 [&>[data-slot=button-group-text]]:inline-flex [&>[data-slot=button-group-text]]:items-center [&>[data-slot=button-group-text]]:gap-2 [&>[data-slot=button-group-text]]:rounded-[var(--aku-radius-md)] [&>[data-slot=button-group-text]]:border [&>[data-slot=button-group-text]]:border-[var(--aku-border)] [&>[data-slot=button-group-text]]:bg-[var(--aku-muted)] [&>[data-slot=button-group-text]]:px-2.5 [&>[data-slot=button-group-text]]:text-sm [&>[data-slot=button-group-text]]:font-medium [&>[data-slot=button-group-text]]:text-[var(--aku-muted-foreground)]'

const orientations = {
  horizontal:
    'flex-row [&:not(:has(>[data-slot=button-group]))>*:not(:first-child)]:-ml-px [&:not(:has(>[data-slot=button-group]))>*:not(:first-child)]:rounded-l-none [&:not(:has(>[data-slot=button-group]))>*:not(:last-child)]:rounded-r-none',
  vertical:
    'flex-col [&:not(:has(>[data-slot=button-group]))>*:not(:first-child)]:-mt-px [&:not(:has(>[data-slot=button-group]))>*:not(:first-child)]:rounded-t-none [&:not(:has(>[data-slot=button-group]))>*:not(:last-child)]:rounded-b-none',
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
      ...mergeProps<'div'>({ role, className: `${base} ${orientations[orientation]}` }, props),
      'data-akukui': 'tactile',
      'data-slot': 'button-group',
      'data-orientation': orientation,
    },
  })
}
