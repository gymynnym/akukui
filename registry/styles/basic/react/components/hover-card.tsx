'use client'
import { PreviewCard as Primitive } from '@base-ui/react/preview-card'
import type { ReactNode } from 'react'
export type HoverCardProps = { label: string; href: string; children: ReactNode; className?: string } & Omit<
  Primitive.Root.Props,
  'children'
>
const triggerClass =
  'rounded-[var(--aku-radius-sm)] font-[family-name:var(--aku-sans)] text-sm/[1.5] font-medium text-[var(--aku-foreground)] underline underline-offset-[0.25rem] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aku-ring)]'
const panelClass =
  'box-border w-72 max-w-[min(var(--available-width,100vw),calc(100vw_-_1rem))] max-h-[min(var(--available-height,100dvh),calc(100dvh_-_1rem))] overflow-auto rounded-[var(--aku-radius-lg)] border border-[var(--aku-border)] bg-[var(--aku-background)] p-4 text-start font-[family-name:var(--aku-sans)] text-sm/[1.5] font-normal text-[var(--aku-foreground)] shadow-[0_4px_16px_#00000014,0_1px_3px_#0000000a] wrap-anywhere'

export function HoverCard({ label, href, children, className, ...props }: HoverCardProps) {
  return (
    <Primitive.Root {...props}>
      <Primitive.Trigger
        data-akukui="basic"
        href={href}
        data-slot="hover-card"
        className={[triggerClass, className].filter(Boolean).join(' ')}
      >
        {label}
      </Primitive.Trigger>
      <Primitive.Portal>
        <Primitive.Positioner
          data-akukui="basic"
          data-slot="popup-positioner"
          className="isolate z-50"
          side="bottom"
          sideOffset={4}
        >
          <Primitive.Popup
            data-akukui="basic"
            data-slot="hover-card-content"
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
