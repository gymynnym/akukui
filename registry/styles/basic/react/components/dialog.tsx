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
  'inline-flex items-center min-h-[2.125rem] px-3 border border-[var(--aku-border)] rounded-[var(--aku-radius-md)] text-[var(--aku-foreground)] bg-[var(--aku-background)] [font-family:var(--aku-sans)] text-[0.8125rem]/[1.25] font-medium cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aku-ring)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--aku-muted)]'

const overlayClass =
  'fixed z-50 inset-0 bg-[light-dark(rgb(0_0_0/24%),rgb(0_0_0/60%))] backdrop-blur-[3px] transition-opacity duration-150 ease-[ease] data-starting-style:opacity-0 data-ending-style:opacity-0'

const panelClass =
  'box-border fixed z-50 inset-x-0 top-[min(16dvh,9rem)] bottom-auto my-0 mx-auto w-[min(35rem,calc(100%-2rem))] max-h-[82dvh] overflow-y-auto border border-[var(--aku-border)] rounded-2xl bg-[var(--aku-background)] text-[var(--aku-foreground)] data-[layout=default]:p-6 data-[layout=custom]:p-0 [font-family:var(--aku-sans)] text-sm/normal font-normal shadow-[0_16px_56px_rgb(0_0_0/16%),0_4px_12px_rgb(0_0_0/6%)] outline-none origin-center [transition:opacity_150ms_ease,transform_200ms_cubic-bezier(0.23,1,0.32,1)] max-[49.999rem]:top-4 max-[49.999rem]:max-h-[calc(100dvh-2rem)] data-starting-style:opacity-0 data-ending-style:opacity-0 motion-safe:data-starting-style:[transform:scale(0.96)_translateY(-6px)] motion-safe:data-ending-style:[transform:scale(0.96)_translateY(-6px)]'

const closeClass =
  'absolute top-4 end-4 size-8 p-0 border-0 rounded-[var(--aku-radius-sm)] bg-transparent text-[var(--aku-muted-foreground)] [font-family:var(--aku-sans)] text-xl/none font-normal cursor-pointer hover:bg-[var(--aku-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aku-ring)]'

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
        data-akukui="basic"
        data-slot="dialog"
        data-layout={layout}
        aria-label={label}
        {...mergeProps(layout === 'default' ? { className: triggerClass } : {}, triggerProps)}
      >
        {triggerProps?.children ?? label}
      </Primitive.Trigger>
      <Primitive.Portal>
        <Primitive.Backdrop data-akukui="basic" data-slot="dialog-overlay" className={overlayClass} />
        <Primitive.Popup
          data-akukui="basic"
          data-slot="dialog-content"
          data-layout={layout}
          {...mergeProps({ className: panelClass }, popupProps)}
        >
          <Primitive.Title
            data-slot="dialog-title"
            className={
              layout === 'custom'
                ? 'sr-only'
                : 'm-0 mb-4 pe-8 [font-family:var(--aku-sans)] text-lg/normal font-medium'
            }
          >
            {title}
          </Primitive.Title>
          {children}
          {layout === 'default' && (
            <DialogClose data-slot="dialog-close" aria-label={closeLabel} className={closeClass}>
              ×
            </DialogClose>
          )}
        </Primitive.Popup>
      </Primitive.Portal>
    </Primitive.Root>
  )
}
