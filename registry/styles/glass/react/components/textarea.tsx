'use client'

import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import { cn } from 'cn'

export type TextareaProps = useRender.ComponentProps<'textarea'>

const base =
  'min-h-20 resize-y w-full min-w-0 rounded-md border border-input bg-background/40 px-3 py-2 text-base shadow-xs backdrop-blur-xs transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm dark:bg-input/25 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40'

export function Textarea({ render, ...props }: TextareaProps) {
  return useRender({
    defaultTagName: 'textarea',
    render,
    props: {
      ...mergeProps<'textarea'>({ className: cn(base) }, props),
      'data-akukui': 'glass',
      'data-slot': 'textarea',
    },
  })
}
