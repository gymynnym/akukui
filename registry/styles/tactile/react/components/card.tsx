'use client'

import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'

export type CardProps = useRender.ComponentProps<'article'> & {
  size?: 'default' | 'sm'
}

const base =
  'flex min-w-0 flex-col wrap-anywhere rounded-[var(--aku-radius-xl)] border border-[color-mix(in_oklab,var(--aku-border),var(--aku-foreground)_5%)] bg-[var(--aku-card)] text-sm leading-relaxed text-[var(--aku-foreground)] shadow-[inset_0_1px_0_var(--aku-surface-highlight),0_1px_1px_var(--aku-card-shadow-near),0_1px_3px_var(--aku-card-shadow-far),0_1px_2px_var(--aku-card-shadow-dark)] [&>:where(h2,h3,h4)]:m-0 [&>:where(h2,h3,h4)]:text-base [&>:where(h2,h3,h4)]:font-semibold [&>:where(h2,h3,h4)]:tracking-tight [&>p]:m-0 [&>p]:text-[var(--aku-muted-foreground)] [&>:where(header,footer)]:flex [&>:where(header,footer)]:flex-wrap [&>:where(header,footer)]:items-center [&>:where(header,footer)]:gap-2 [&>:where(header,footer)]:text-xs [&>:where(header,footer)]:text-[var(--aku-muted-foreground)]'

const sizes = {
  default: 'gap-4 p-6',
  sm: 'gap-2 p-4',
} as const

export function Card({ render, size = 'default', ...props }: CardProps) {
  return useRender({
    defaultTagName: 'article',
    render,
    props: {
      ...mergeProps<'article'>({ className: `${base} ${sizes[size]}` }, props),
      'data-akukui': 'tactile',
      'data-slot': 'card',
      'data-size': size,
    },
  })
}
