'use client'
import { Tooltip as Primitive } from '@base-ui/react/tooltip'
import type { ReactNode } from 'react'
export type TooltipProps = { label: string; children: ReactNode; className?: string } & Omit<
  Primitive.Root.Props,
  'children'
>
const triggerClass =
  'inline-flex min-h-9 cursor-pointer items-center justify-center rounded-[var(--aku-radius-md)] border border-[var(--aku-border)] bg-[var(--aku-background)] px-3.5 py-2 font-[family-name:var(--aku-sans)] text-sm/[1.25] font-medium text-[var(--aku-foreground)] [transition:background-color_var(--aku-transition)] hover:bg-[var(--aku-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aku-ring)] aria-expanded:bg-[var(--aku-muted)] data-popup-open:bg-[var(--aku-muted)] motion-reduce:transition-none'
const panelClass =
  'pointer-events-none box-border w-max max-w-[min(18rem,calc(100vw_-_1rem))] max-h-[min(var(--available-height,100dvh),calc(100dvh_-_1rem))] overflow-visible rounded-[var(--aku-radius-sm)] border-0 bg-[var(--aku-primary)] px-2.5 py-1.5 text-start font-[family-name:var(--aku-sans)] text-xs/[1.4] font-medium text-[var(--aku-primary-foreground)] shadow-[0_4px_16px_#00000014,0_1px_3px_#0000000a] wrap-anywhere'
const arrowClass =
  'absolute size-2 rotate-45 bg-[inherit] data-[side=top]:-bottom-1 data-[side=bottom]:-top-1 data-[side=left]:-right-1 data-[side=right]:-left-1'

export function Tooltip({ label, children, className, ...props }: TooltipProps) {
  return (
    <Primitive.Root {...props}>
      <Primitive.Trigger
        delay={0}
        data-akukui="basic"
        data-slot="tooltip"
        data-aku-trigger=""
        className={[triggerClass, className].filter(Boolean).join(' ')}
      >
        {label}
      </Primitive.Trigger>
      <Primitive.Portal>
        <Primitive.Positioner
          data-akukui="basic"
          data-slot="popup-positioner"
          className="isolate z-50"
          side="top"
          sideOffset={4}
        >
          <Primitive.Popup
            data-akukui="basic"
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
