'use client'

import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'

export type TextareaProps = useRender.ComponentProps<'textarea'>

const base =
  'flex w-full min-w-0 min-h-[calc(20*var(--aku-space))] py-[calc(2.5*var(--aku-space))] px-[calc(3*var(--aku-space))] box-border rounded-[var(--aku-radius-lg)] border border-[var(--aku-border)] bg-[var(--aku-background)] text-[var(--aku-foreground)] [font-family:var(--aku-sans)] font-normal text-[0.875rem]/[1.5] [box-shadow:var(--aku-shadow)] resize-y [transition:border-color_var(--aku-transition),background-color_var(--aku-transition)] placeholder:text-[var(--aku-muted-foreground)] focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[var(--aku-ring)] focus-visible:border-[var(--aku-foreground)] aria-invalid:border-[var(--aku-destructive)] disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-[var(--aku-muted)] disabled:resize-none motion-reduce:transition-none'

export function Textarea({ render, ...props }: TextareaProps) {
  return useRender({
    defaultTagName: 'textarea',
    render,
    props: {
      ...mergeProps<'textarea'>({ className: base }, props),
      'data-akukui': 'basic',
      'data-slot': 'textarea',
    },
  })
}
