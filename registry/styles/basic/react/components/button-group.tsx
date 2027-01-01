'use client'

import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'

export type ButtonGroupProps = useRender.ComponentProps<'div'> & {
  orientation?: 'horizontal' | 'vertical'
}

const base =
  'inline-flex w-fit max-w-full items-stretch box-border has-[>[data-slot=button-group]]:gap-[calc(2*var(--aku-space))] [&>:where(button,a,input,[data-slot=button],[data-slot=input]):where(:hover,:focus-visible)]:relative [&>:where(button,a,input,[data-slot=button],[data-slot=input]):where(:hover,:focus-visible)]:z-[1] [&>[data-slot=button-group-text]]:inline-flex [&>[data-slot=button-group-text]]:items-center [&>[data-slot=button-group-text]]:gap-[calc(2*var(--aku-space))] [&>[data-slot=button-group-text]]:px-[calc(3.5*var(--aku-space))] [&>[data-slot=button-group-text]]:box-border [&>[data-slot=button-group-text]]:border [&>[data-slot=button-group-text]]:border-[var(--aku-border)] [&>[data-slot=button-group-text]]:rounded-[var(--aku-radius-lg)] [&>[data-slot=button-group-text]]:bg-[var(--aku-muted)] [&>[data-slot=button-group-text]]:text-[var(--aku-muted-foreground)] [&>[data-slot=button-group-text]]:font-[family-name:var(--aku-sans)] [&>[data-slot=button-group-text]]:font-medium [&>[data-slot=button-group-text]]:text-[0.875rem]/[1.4] [&>[data-slot=button-group-text]]:whitespace-nowrap'

const orientations = {
  horizontal:
    'flex-row [&:not(:has(>[data-slot=button-group]))>*:not(:first-child)]:rounded-s-none [&:not(:has(>[data-slot=button-group]))>*:not(:first-child):not([data-slot=separator])]:-ms-px [&:not(:has(>[data-slot=button-group]))>*:not(:last-child)]:rounded-e-none [&:not(:has(>[data-slot=button-group]))>[data-slot=button][data-variant=default]+[data-slot=button][data-variant=default]]:[border-inline-start-color:color-mix(in_srgb,var(--aku-primary-foreground)_22%,transparent)] [&:not(:has(>[data-slot=button-group]))>[data-slot=button][data-variant=destructive]+[data-slot=button][data-variant=destructive]]:[border-inline-start-color:color-mix(in_srgb,var(--aku-destructive-foreground)_22%,transparent)] [&:not(:has(>[data-slot=button-group]))>[data-slot=separator]]:w-px [&:not(:has(>[data-slot=button-group]))>[data-slot=separator]]:h-auto [&:not(:has(>[data-slot=button-group]))>[data-slot=separator]]:self-stretch [&:not(:has(>[data-slot=button-group]))>[data-slot=separator]]:m-0',
  vertical:
    'flex-col [&:not(:has(>[data-slot=button-group]))>*:not(:first-child)]:rounded-ss-none [&:not(:has(>[data-slot=button-group]))>*:not(:first-child)]:rounded-se-none [&:not(:has(>[data-slot=button-group]))>*:not(:first-child):not([data-slot=separator])]:[margin-block-start:-1px] [&:not(:has(>[data-slot=button-group]))>*:not(:last-child)]:rounded-es-none [&:not(:has(>[data-slot=button-group]))>*:not(:last-child)]:rounded-ee-none [&:not(:has(>[data-slot=button-group]))>[data-slot=button][data-variant=default]+[data-slot=button][data-variant=default]]:[border-block-start-color:color-mix(in_srgb,var(--aku-primary-foreground)_22%,transparent)] [&:not(:has(>[data-slot=button-group]))>[data-slot=button][data-variant=destructive]+[data-slot=button][data-variant=destructive]]:[border-block-start-color:color-mix(in_srgb,var(--aku-destructive-foreground)_22%,transparent)] [&:not(:has(>[data-slot=button-group]))>[data-slot=separator]]:w-full [&:not(:has(>[data-slot=button-group]))>[data-slot=separator]]:h-px [&:not(:has(>[data-slot=button-group]))>[data-slot=separator]]:m-0',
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
      'data-akukui': 'basic',
      'data-slot': 'button-group',
      'data-orientation': orientation,
    },
  })
}
