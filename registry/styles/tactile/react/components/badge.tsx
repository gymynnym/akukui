'use client'

import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'

export type BadgeVariant = 'default' | 'secondary' | 'outline' | 'destructive' | 'ghost' | 'link'

export type BadgeProps = useRender.ComponentProps<'span'> & {
  variant?: BadgeVariant
}

const base =
  'inline-flex h-5 w-fit max-w-full shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border has-data-[icon=inline-start]:pl-1.5 has-data-[icon=inline-end]:pr-1.5 px-2 py-0.5 text-[0.8125rem]/[1.125rem] font-medium whitespace-nowrap no-underline transition-colors focus-visible:border-[var(--aku-ring)] focus-visible:ring-3 focus-visible:ring-[color-mix(in_oklab,var(--aku-ring)_50%,transparent)] [&>svg]:pointer-events-none [&>svg]:size-3'

const variants: Record<BadgeVariant, string> = {
  default:
    'border-transparent bg-[var(--aku-primary)] text-[var(--aku-primary-foreground)] [&:is(a)]:hover:bg-[var(--aku-primary)]/80',
  secondary:
    'border-transparent bg-[var(--aku-secondary)] text-[var(--aku-secondary-foreground)] [&:is(a)]:hover:bg-[var(--aku-secondary)]/80',
  outline:
    'border-[var(--aku-border)] text-[var(--aku-foreground)] [&:is(a)]:hover:bg-[var(--aku-muted)] [&:is(a)]:hover:text-[var(--aku-muted-foreground)]',
  destructive:
    'border-transparent bg-[light-dark(var(--aku-destructive-10),var(--aku-destructive-20))] text-[var(--aku-destructive)] [&:is(a)]:hover:bg-[var(--aku-destructive)]/20',
  ghost:
    'border-transparent text-[var(--aku-foreground)] hover:text-[var(--aku-muted-foreground)] hover:bg-[var(--aku-ghost-hover)]',
  link: 'border-transparent text-[var(--aku-primary)] underline-offset-4 hover:underline',
}

export function Badge({ render, variant = 'default', ...props }: BadgeProps) {
  return useRender({
    defaultTagName: 'span',
    render,
    props: {
      ...mergeProps<'span'>({ className: `${base} ${variants[variant]}` }, props),
      'data-akukui': 'tactile',
      'data-slot': 'badge',
      'data-variant': variant,
    },
  })
}
