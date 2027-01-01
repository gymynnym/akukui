'use client'
import { Popover as Primitive } from '@base-ui/react/popover'
import type { ReactNode } from 'react'

export type PopoverProps = { label: string; children: ReactNode; className?: string } & Omit<
  Primitive.Root.Props,
  'children'
>

const triggerClass =
  'inline-flex items-center justify-center min-h-9 px-3.5 py-2 border border-[var(--aku-border)] rounded-[var(--aku-radius-md)] bg-[var(--aku-background)] text-[var(--aku-foreground)] [font-family:var(--aku-sans)] text-sm/[1.25] font-medium cursor-pointer [transition:background-color_var(--aku-transition)] motion-reduce:transition-none aria-expanded:bg-[var(--aku-muted)] data-popup-open:bg-[var(--aku-muted)] [@media(hover:hover)]:hover:bg-[var(--aku-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aku-ring)]'

const panelClass =
  'box-border w-72 max-w-[min(var(--available-width,100vw),calc(100vw-1rem))] max-h-[min(var(--available-height,100dvh),calc(100dvh-1rem))] overflow-auto p-4 border border-[var(--aku-border)] rounded-[var(--aku-radius-lg)] bg-[var(--aku-background)] text-[var(--aku-foreground)] shadow-[0_4px_16px_#00000014,0_1px_3px_#0000000a] [font-family:var(--aku-sans)] text-sm/normal font-normal text-start [overflow-wrap:anywhere]'

export function Popover({ label, children, className, ...props }: PopoverProps) {
  return (
    <Primitive.Root {...props}>
      <Primitive.Trigger
        data-akukui="basic"
        data-slot="popover"
        data-aku-trigger=""
        className={[triggerClass, className].filter(Boolean).join(' ')}
      >
        {label}
      </Primitive.Trigger>
      <Primitive.Portal>
        <Primitive.Positioner
          data-akukui="basic"
          data-slot="popup-positioner"
          className="z-50 isolate"
          side="bottom"
          sideOffset={4}
        >
          <Primitive.Popup
            data-akukui="basic"
            data-slot="popover-content"
            data-aku-popup=""
            className={panelClass}
          >
            {children}
          </Primitive.Popup>
        </Primitive.Positioner>
      </Primitive.Portal>
    </Primitive.Root>
  )
}
