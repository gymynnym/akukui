'use client'
import { Dialog as Primitive } from '@base-ui/react/dialog'
import { mergeProps } from '@base-ui/react/merge-props'
import type { ReactNode } from 'react'

export type DialogProps = Omit<Primitive.Root.Props, 'children'> & {
  label: string
  title: string
  closeLabel?: string
  children: ReactNode
  triggerProps?: Primitive.Trigger.Props
  popupProps?: Primitive.Popup.Props
  layout?: 'default' | 'custom'
}

export const DialogClose = Primitive.Close

const triggerClass =
  'inline-flex h-9 cursor-pointer items-center justify-center rounded-[var(--aku-radius-md)] border border-[color-mix(in_oklab,var(--aku-border),var(--aku-foreground)_6%)] bg-[var(--aku-outline-bg)] px-2.5 text-sm font-medium text-[var(--aku-foreground)] hover:bg-[var(--aku-outline-hover)] outline-none focus-visible:border-[var(--aku-ring)] focus-visible:ring-3 focus-visible:ring-[var(--aku-ring)]/50 [background-image:linear-gradient(to_bottom,transparent_35%,var(--aku-button-shade))] shadow-[inset_0_1px_0_var(--aku-button-highlight),inset_0_-2px_0_var(--aku-button-shade),0_1px_2px_var(--aku-button-drop)] motion-safe:transition-[scale,translate] duration-280 ease-[var(--aku-press-spring)] motion-safe:active:translate-y-px motion-safe:active:scale-[0.975] active:duration-[80ms] active:shadow-[inset_0_1px_3px_rgb(0_0_0/0.2)]'
const closeClass =
  'absolute top-4 right-4 inline-flex size-8 cursor-pointer items-center justify-center rounded-[var(--aku-radius-md)] border-0 bg-transparent text-xl hover:bg-[var(--aku-muted)] outline-none focus-visible:border-[var(--aku-ring)] focus-visible:ring-3 focus-visible:ring-[var(--aku-ring)]/50'
const panelClass =
  'fixed inset-0 m-auto h-fit max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-[var(--aku-radius-xl)] border-0 data-[layout=default]:p-6 outline-none bg-[var(--aku-popover)] text-sm text-[var(--aku-foreground)] [background-image:linear-gradient(to_bottom,transparent_55%,var(--aku-surface-shade))] shadow-[inset_0_1px_0_var(--aku-surface-highlight),0_0_0_1px_var(--aku-surface-outline),0_4px_8px_-2px_var(--aku-surface-near),0_28px_64px_-16px_var(--aku-surface-far)] z-50 transition-[opacity,transform,filter] duration-280 ease-[var(--aku-ease-out)] data-starting-style:opacity-0 motion-safe:data-starting-style:[transform:translateY(10px)_scale(0.96)] motion-safe:data-starting-style:blur-[3px] data-ending-style:opacity-0 data-ending-style:duration-160 motion-safe:data-ending-style:[transform:translateY(4px)_scale(0.98)] motion-reduce:duration-150'

export function Dialog({
  label,
  title,
  closeLabel = 'Close',
  children,
  triggerProps,
  popupProps,
  layout = 'default',
  ...props
}: DialogProps) {
  return (
    <Primitive.Root {...props}>
      <Primitive.Trigger
        data-akukui="tactile"
        data-slot="dialog"
        data-layout={layout}
        aria-label={label}
        {...mergeProps({ className: triggerClass }, triggerProps)}
      >
        {triggerProps?.children ?? label}
      </Primitive.Trigger>
      <Primitive.Portal>
        <Primitive.Backdrop
          data-slot="dialog-overlay"
          className="fixed inset-0 z-50 bg-black/10 backdrop-blur-xs transition-opacity duration-240 data-starting-style:opacity-0 data-ending-style:opacity-0 data-ending-style:duration-160"
        />
        <Primitive.Popup
          data-akukui="tactile"
          data-slot="dialog-content"
          data-layout={layout}
          {...mergeProps({ className: panelClass }, popupProps)}
        >
          <Primitive.Title
            data-slot="dialog-title"
            className={layout === 'custom' ? 'sr-only' : 'm-0 mb-6 pr-8 text-sm font-medium leading-none'}
          >
            {title}
          </Primitive.Title>
          {children}
          {layout === 'default' && (
            <DialogClose className={closeClass} data-slot="dialog-close" aria-label={closeLabel}>
              ×
            </DialogClose>
          )}
        </Primitive.Popup>
      </Primitive.Portal>
    </Primitive.Root>
  )
}
