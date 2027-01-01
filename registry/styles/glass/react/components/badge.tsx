'use client'

import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import { cn } from 'cn'

export type BadgeVariant = 'default' | 'secondary' | 'outline' | 'destructive' | 'ghost' | 'link'
export type BadgeProps = useRender.ComponentProps<'span'> & {
  variant?: BadgeVariant
}

const base =
  'inline-flex items-center gap-[calc(1.5*var(--aku-space))] min-h-[calc(7*var(--aku-space))] py-[var(--aku-space)] px-[calc(2*var(--aku-space))] box-border rounded-full border font-[family-name:var(--aku-sans)] font-medium text-[0.75rem]/[1rem] [@media(hover:hover)_and_(pointer:fine)]:[&:any-link:hover]:bg-[var(--aku-muted)] [@media(hover:hover)_and_(pointer:fine)]:[&:any-link:hover]:text-[var(--aku-foreground)]'

const variants: Record<BadgeVariant, string> = {
  default:
    'border-transparent bg-[var(--aku-primary)]/75 text-[var(--aku-primary-foreground)] backdrop-blur-xs dark:bg-[var(--aku-primary)]/65 no-underline',
  secondary:
    'border-transparent bg-secondary/60 dark:bg-secondary/50 text-secondary-foreground backdrop-blur-xs no-underline',
  outline:
    'border-[var(--aku-border)] bg-background/40 dark:bg-input/25 text-foreground backdrop-blur-xs no-underline',
  destructive:
    'border-transparent bg-destructive/75 dark:bg-destructive/55 text-white backdrop-blur-xs no-underline',
  ghost: 'border-transparent bg-transparent text-[var(--aku-foreground)] no-underline',
  link: 'border-transparent bg-transparent text-[var(--aku-primary)] underline underline-offset-[0.1875rem]',
}

export function Badge({ render, variant = 'default', ...props }: BadgeProps) {
  return useRender({
    defaultTagName: 'span',
    render,
    props: {
      ...mergeProps<'span'>({ className: cn(base, variants[variant]) }, props),
      'data-akukui': 'glass',
      'data-slot': 'badge',
      'data-variant': variant,
    },
  })
}
