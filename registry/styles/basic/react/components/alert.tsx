'use client'

import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'

export type AlertProps = useRender.ComponentProps<'div'> & {
  variant?: 'default' | 'destructive'
}

const base =
  'flex flex-col gap-[var(--aku-space)] py-[calc(3.5*var(--aku-space))] px-[calc(4*var(--aku-space))] box-border min-w-0 wrap-anywhere border rounded-[var(--aku-radius-lg)] font-[family-name:var(--aku-sans)] font-normal text-[0.875rem]/[1.5] [&>:where(h2,h3,h4,h5,p)]:m-0 [&>:where(h2,h3,h4,h5)]:font-medium [&>:where(h2,h3,h4,h5)]:text-[0.875rem]/[1.4] [&>:where(h2,h3,h4,h5)]:tracking-[-0.01em]'

const variants = {
  default:
    'border-[var(--aku-border)] bg-[var(--aku-background)] text-[var(--aku-foreground)] [&>p]:text-[var(--aku-muted-foreground)]',
  destructive:
    'border-[color-mix(in_srgb,var(--aku-destructive)_45%,var(--aku-border))] bg-[color-mix(in_srgb,var(--aku-destructive)_5%,var(--aku-background))] text-[var(--aku-destructive)] [&>p]:text-[color-mix(in_srgb,var(--aku-destructive)_85%,var(--aku-foreground))]',
} as const

export function Alert({ render, role = 'alert', variant = 'default', ...props }: AlertProps) {
  return useRender({
    defaultTagName: 'div',
    render,
    props: {
      ...mergeProps<'div'>({ role, className: `${base} ${variants[variant]}` }, props),
      'data-akukui': 'basic',
      'data-slot': 'alert',
      'data-variant': variant,
    },
  })
}
