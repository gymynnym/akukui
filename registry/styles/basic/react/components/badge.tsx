'use client'

import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'

export type BadgeVariant = 'default' | 'secondary' | 'outline' | 'destructive' | 'ghost' | 'link'
export type BadgeProps = useRender.ComponentProps<'span'> & {
  variant?: BadgeVariant
}

const base =
  'inline-flex items-center gap-[calc(1.5*var(--aku-space))] min-h-[calc(7*var(--aku-space))] py-[var(--aku-space)] px-[calc(2*var(--aku-space))] box-border rounded-[var(--aku-radius-md)] border font-[family-name:var(--aku-sans)] font-medium text-[0.75rem]/[1rem] [@media(hover:hover)_and_(pointer:fine)]:[&:any-link:hover]:bg-[var(--aku-muted)] [@media(hover:hover)_and_(pointer:fine)]:[&:any-link:hover]:text-[var(--aku-foreground)]'

const variants: Record<BadgeVariant, string> = {
  default: 'border-transparent bg-[var(--aku-primary)] text-[var(--aku-primary-foreground)] no-underline',
  secondary: 'border-transparent bg-[var(--aku-muted)] text-[var(--aku-foreground)] no-underline',
  outline:
    'border-[var(--aku-border)] bg-[var(--aku-background)] text-[var(--aku-muted-foreground)] no-underline',
  destructive:
    'border-transparent bg-[var(--aku-destructive)] text-[var(--aku-destructive-foreground)] no-underline',
  ghost: 'border-transparent bg-transparent text-[var(--aku-foreground)] no-underline',
  link: 'border-transparent bg-transparent text-[var(--aku-foreground)] underline underline-offset-[0.1875rem]',
}

export function Badge({ render, variant = 'default', ...props }: BadgeProps) {
  return useRender({
    defaultTagName: 'span',
    render,
    props: {
      ...mergeProps<'span'>({ className: `${base} ${variants[variant]}` }, props),
      'data-akukui': 'basic',
      'data-slot': 'badge',
      'data-variant': variant,
    },
  })
}
