'use client'

import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import { cn } from 'cn'

export type KbdProps = useRender.ComponentProps<'kbd'>

const base = cn(
  'pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-sm bg-muted/60 backdrop-blur-xs px-1 font-sans text-xs font-medium text-muted-foreground select-none',
  "[&_svg:not([class*='size-'])]:size-3",
  '[[data-slot=tooltip-content]_&]:bg-background/20 [[data-slot=tooltip-content]_&]:text-background [[data-slot=tooltip-content]_&]:backdrop-blur-xs dark:[[data-slot=tooltip-content]_&]:bg-background/10',
)

function Kbd({ render, ...props }: KbdProps) {
  return useRender({
    defaultTagName: 'kbd',
    render,
    props: {
      ...mergeProps<'kbd'>({ className: base }, props),
      'data-akukui': 'glass',
      'data-slot': 'kbd',
    },
  })
}

function KeyboardShortcut({ label, keys }: { label: string; keys: readonly string[] }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs whitespace-nowrap text-muted-foreground">
      <span className="inline-flex items-center gap-0.5">
        {keys.map((key) => (
          <Kbd key={key}>{key}</Kbd>
        ))}
      </span>
      {label}
    </span>
  )
}

export { Kbd, KeyboardShortcut }
