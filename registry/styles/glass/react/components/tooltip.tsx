'use client'
import { Tooltip as Primitive } from '@base-ui/react/tooltip'
import { cn } from 'cn'
import type { ReactNode } from 'react'
export type TooltipProps = { label: string; children: ReactNode; className?: string } & Omit<
  Primitive.Root.Props,
  'children'
>
const triggerClass =
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 border bg-background/45 shadow-xs backdrop-blur-xs hover:bg-accent/60 hover:text-accent-foreground dark:border-input dark:bg-input/25 dark:hover:bg-input/45 h-9 px-4 py-2 has-[>svg]:px-3"
const panelClass =
  'pointer-events-none box-border w-max max-w-[min(18rem,calc(100vw_-_1rem))] max-h-[min(var(--available-height,100dvh),calc(100dvh_-_1rem))] overflow-visible rounded-[var(--aku-radius-sm)] border-0 bg-[var(--aku-foreground)]/80 backdrop-blur-xs px-2.5 py-1.5 text-start font-[family-name:var(--aku-sans)] text-xs/[1.4] font-medium text-[var(--aku-background)] shadow-md wrap-anywhere'
const arrowClass =
  'absolute size-2 rotate-45 bg-[inherit] data-[side=top]:-bottom-1 data-[side=bottom]:-top-1 data-[side=left]:-right-1 data-[side=right]:-left-1'

export function Tooltip({ label, children, className, ...props }: TooltipProps) {
  return (
    <Primitive.Root {...props}>
      <Primitive.Trigger
        delay={0}
        data-akukui="glass"
        data-slot="tooltip"
        data-aku-trigger=""
        className={cn(triggerClass, className)}
      >
        {label}
      </Primitive.Trigger>
      <Primitive.Portal>
        <Primitive.Positioner
          data-akukui="glass"
          data-slot="popup-positioner"
          className="isolate z-50"
          side="top"
          sideOffset={4}
        >
          <Primitive.Popup
            data-akukui="glass"
            data-slot="tooltip-content"
            data-aku-popup=""
            className={panelClass}
          >
            {children}
            <Primitive.Arrow data-slot="tooltip-arrow" className={arrowClass} />
          </Primitive.Popup>
        </Primitive.Positioner>
      </Primitive.Portal>
    </Primitive.Root>
  )
}
