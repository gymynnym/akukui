'use client'
import { PreviewCard as Primitive } from '@base-ui/react/preview-card'
import type { ReactNode } from 'react'
export type HoverCardProps = { label: string; href: string; children: ReactNode } & Omit<
  Primitive.Root.Props,
  'children'
>
const triggerClass =
  'cursor-pointer text-sm font-medium text-[var(--aku-primary)] underline-offset-4 hover:underline'
const panelClass =
  'rounded-[var(--aku-radius-lg)] outline-none max-w-[calc(100vw-2rem)] bg-[var(--aku-popover)] text-sm text-[var(--aku-foreground)] [background-image:linear-gradient(to_bottom,transparent_55%,var(--aku-surface-shade))] shadow-[inset_0_1px_0_var(--aku-surface-highlight),0_0_0_1px_var(--aku-surface-outline),0_2px_4px_-1px_var(--aku-surface-near),0_16px_32px_-10px_var(--aku-surface-far)] w-64 p-4 z-50 origin-(--transform-origin) transition-[scale,opacity] duration-150 ease-[var(--aku-ease-out)] data-starting-style:opacity-0 data-ending-style:opacity-0 motion-safe:data-starting-style:scale-95 motion-safe:data-ending-style:scale-95 data-instant:transition-none'
export function HoverCard({ label, href, children, ...props }: HoverCardProps) {
  return (
    <Primitive.Root {...props}>
      <Primitive.Trigger data-akukui="tactile" href={href} data-slot="hover-card" className={triggerClass}>
        {label}
      </Primitive.Trigger>
      <Primitive.Portal>
        <Primitive.Positioner className="isolate z-50" side="bottom" sideOffset={4}>
          <Primitive.Popup data-akukui="tactile" data-slot="hover-card-content" className={panelClass}>
            {children}
          </Primitive.Popup>
        </Primitive.Positioner>
      </Primitive.Portal>
    </Primitive.Root>
  )
}
