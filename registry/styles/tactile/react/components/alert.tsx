'use client'

import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'

export type AlertProps = useRender.ComponentProps<'div'> & {
  variant?: 'default' | 'destructive'
}

const base =
  'relative grid w-full gap-0.5 rounded-[var(--aku-radius-lg)] border border-[var(--aku-border)] bg-[var(--aku-card)] px-4 py-3 text-left text-sm has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-2.5 [&>svg]:row-span-2 [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>:where(h2,h3,h4,h5)]:m-0 [&>:where(h2,h3,h4,h5)]:text-sm [&>:where(h2,h3,h4,h5)]:font-medium [&>p]:m-0'

const variants = {
  default: 'text-[var(--aku-foreground)] [&>p]:text-[var(--aku-muted-foreground)]',
  destructive: 'text-[var(--aku-destructive)] [&>p]:text-[var(--aku-destructive)]/90',
} as const

export function Alert({ render, role = 'alert', variant = 'default', ...props }: AlertProps) {
  return useRender({
    defaultTagName: 'div',
    render,
    props: {
      ...mergeProps<'div'>({ role, className: `${base} ${variants[variant]}` }, props),
      'data-akukui': 'tactile',
      'data-slot': 'alert',
      'data-variant': variant,
    },
  })
}
