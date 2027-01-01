'use client'
import { Tooltip as Primitive } from '@base-ui/react/tooltip'
import type { ReactNode } from 'react'
export type TooltipProps = { label: string; children: ReactNode } & Omit<Primitive.Root.Props, 'children'>
const triggerClass =
  'inline-flex h-9 cursor-pointer items-center justify-center rounded-[var(--aku-radius-md)] border border-[color-mix(in_oklab,var(--aku-border),var(--aku-foreground)_6%)] bg-[var(--aku-outline-bg)] px-2.5 text-sm font-medium text-[var(--aku-foreground)] hover:bg-[var(--aku-outline-hover)] outline-none focus-visible:border-[var(--aku-ring)] focus-visible:ring-3 focus-visible:ring-[var(--aku-ring)]/50 [background-image:linear-gradient(to_bottom,transparent_35%,var(--aku-button-shade))] shadow-[inset_0_1px_0_var(--aku-button-highlight),inset_0_-2px_0_var(--aku-button-shade),0_1px_2px_var(--aku-button-drop)]'
const panelClass =
  'overflow-visible w-fit max-w-[min(20rem,calc(100vw-1rem))] rounded-[var(--aku-radius-md)] bg-[var(--aku-foreground)] px-3 py-1.5 text-[0.8125rem]/[1.125rem] text-[var(--aku-background)] shadow-[inset_0_1px_0_rgb(255_255_255/0.14),0_4px_12px_-4px_var(--aku-surface-far)] z-50 origin-(--transform-origin) transition-[scale,opacity] duration-150 ease-[var(--aku-ease-out)] data-starting-style:opacity-0 data-ending-style:opacity-0 motion-safe:data-starting-style:scale-95 motion-safe:data-ending-style:scale-95 data-instant:transition-none'
export function Tooltip({ label, children, ...props }: TooltipProps) {
  return (
    <Primitive.Root {...props}>
      <Primitive.Trigger delay={0} data-akukui="tactile" data-slot="tooltip" className={triggerClass}>
        {label}
      </Primitive.Trigger>
      <Primitive.Portal>
        <Primitive.Positioner className="isolate z-50" side="top" sideOffset={4}>
          <Primitive.Popup data-akukui="tactile" data-slot="tooltip-content" className={panelClass}>
            {children}
            <Primitive.Arrow className="size-2 rotate-45 rounded-[1px] bg-[var(--aku-foreground)] data-[side=top]:-bottom-1 data-[side=bottom]:-top-1 data-[side=left]:-right-1 data-[side=right]:-left-1" />
          </Primitive.Popup>
        </Primitive.Positioner>
      </Primitive.Portal>
    </Primitive.Root>
  )
}
