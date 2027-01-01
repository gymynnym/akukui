'use client'
import { Popover as Primitive } from '@base-ui/react/popover'
import type { ReactNode } from 'react'
export type PopoverProps = { label: string; children: ReactNode } & Omit<Primitive.Root.Props, 'children'>
const triggerClass =
  'inline-flex h-9 cursor-pointer items-center justify-center rounded-[var(--aku-radius-md)] border border-[color-mix(in_oklab,var(--aku-border),var(--aku-foreground)_6%)] bg-[var(--aku-outline-bg)] px-2.5 text-sm font-medium text-[var(--aku-foreground)] hover:bg-[var(--aku-outline-hover)] outline-none focus-visible:border-[var(--aku-ring)] focus-visible:ring-3 focus-visible:ring-[var(--aku-ring)]/50 [background-image:linear-gradient(to_bottom,transparent_35%,var(--aku-button-shade))] shadow-[inset_0_1px_0_var(--aku-button-highlight),inset_0_-2px_0_var(--aku-button-shade),0_1px_2px_var(--aku-button-drop)]'
const panelClass =
  'rounded-[var(--aku-radius-md)] outline-none max-w-[calc(100vw-2rem)] bg-[var(--aku-popover)] text-sm text-[var(--aku-foreground)] [background-image:linear-gradient(to_bottom,transparent_55%,var(--aku-surface-shade))] shadow-[inset_0_1px_0_var(--aku-surface-highlight),0_0_0_1px_var(--aku-surface-outline),0_2px_4px_-1px_var(--aku-surface-near),0_16px_32px_-10px_var(--aku-surface-far)] w-72 p-4 z-50 origin-(--transform-origin) transition-[scale,opacity] duration-150 ease-[var(--aku-ease-out)] data-starting-style:opacity-0 data-ending-style:opacity-0 motion-safe:data-starting-style:scale-95 motion-safe:data-ending-style:scale-95 data-instant:transition-none'
export function Popover({ label, children, ...props }: PopoverProps) {
  return (
    <Primitive.Root {...props}>
      <Primitive.Trigger data-akukui="tactile" data-slot="popover" className={triggerClass}>
        {label}
      </Primitive.Trigger>
      <Primitive.Portal>
        <Primitive.Positioner className="isolate z-50" side="bottom" sideOffset={4}>
          <Primitive.Popup data-akukui="tactile" data-slot="popover-content" className={panelClass}>
            {children}
          </Primitive.Popup>
        </Primitive.Positioner>
      </Primitive.Portal>
    </Primitive.Root>
  )
}
