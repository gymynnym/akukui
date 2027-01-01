'use client'

import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import { mergeProps } from '@base-ui/react/merge-props'
import { cn } from 'cn'
import type * as React from 'react'

const triggerClass =
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 border bg-background/45 shadow-xs backdrop-blur-xs hover:bg-accent/60 hover:text-accent-foreground dark:border-input dark:bg-input/25 dark:hover:bg-input/45 h-9 px-4 py-2 has-[>svg]:px-3"

export type DialogProps = Omit<DialogPrimitive.Root.Props, 'children'> & {
  label?: string
  title?: string
  closeLabel?: string
  children?: React.ReactNode
  triggerProps?: DialogPrimitive.Trigger.Props
  popupProps?: DialogPrimitive.Popup.Props
  layout?: 'default' | 'custom'
}

function Dialog({
  label,
  title,
  closeLabel = 'Close',
  children,
  triggerProps,
  popupProps,
  layout = 'default',
  ...props
}: DialogProps) {
  if (label !== undefined) {
    return (
      <DialogPrimitive.Root {...props}>
        <DialogPrimitive.Trigger
          data-akukui="glass"
          data-slot="dialog"
          data-layout={layout}
          aria-label={label}
          {...mergeProps(layout === 'default' ? { className: triggerClass } : {}, triggerProps)}
        >
          {triggerProps?.children ?? label}
        </DialogPrimitive.Trigger>
        <DialogContent
          closeLabel={closeLabel}
          showCloseButton={layout === 'default'}
          data-layout={layout}
          {...mergeProps(layout === 'custom' ? { className: 'p-0' } : {}, popupProps)}
        >
          <DialogHeader className={layout === 'custom' ? 'sr-only' : undefined}>
            <DialogTitle>{title ?? label}</DialogTitle>
          </DialogHeader>
          {children}
        </DialogContent>
      </DialogPrimitive.Root>
    )
  }
  return <DialogPrimitive.Root {...props}>{children}</DialogPrimitive.Root>
}

function DialogTrigger({ className, ...props }: DialogPrimitive.Trigger.Props) {
  const resolved =
    typeof className === 'function'
      ? (state: DialogPrimitive.Trigger.State) => cn(className(state))
      : className
  return (
    <DialogPrimitive.Trigger data-akukui="glass" data-slot="dialog-trigger" className={resolved} {...props} />
  )
}

function DialogPortal({ ...props }: DialogPrimitive.Portal.Props) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />
}

function DialogClose({ ...props }: DialogPrimitive.Close.Props) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />
}

function DialogOverlay({ className, ...props }: DialogPrimitive.Backdrop.Props) {
  const base =
    'fixed inset-0 z-50 bg-black/50 backdrop-blur-xs transition-opacity duration-200 data-starting-style:opacity-0 data-ending-style:opacity-0 motion-reduce:transition-none'
  const resolved =
    typeof className === 'function'
      ? (state: DialogPrimitive.Backdrop.State) => cn(base, className(state))
      : cn(base, className)
  return (
    <DialogPrimitive.Backdrop
      data-akukui="glass"
      data-slot="dialog-overlay"
      className={resolved}
      {...props}
    />
  )
}

function DialogContent({
  className,
  overlayClassName,
  children,
  showCloseButton = true,
  closeLabel = 'Close',
  ...props
}: DialogPrimitive.Popup.Props & {
  overlayClassName?: string
  showCloseButton?: boolean
  closeLabel?: string
}) {
  const base =
    'fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border bg-background/75 p-6 shadow-lg backdrop-blur-sm outline-none transition-[opacity,scale] duration-200 data-starting-style:opacity-0 data-starting-style:scale-95 data-ending-style:opacity-0 data-ending-style:scale-95 motion-reduce:transition-none sm:max-w-lg'
  const resolved =
    typeof className === 'function'
      ? (state: DialogPrimitive.Popup.State) => cn(base, className(state))
      : cn(base, className)
  return (
    <DialogPortal>
      <DialogOverlay className={overlayClassName} />
      <DialogPrimitive.Popup data-akukui="glass" data-slot="dialog-content" className={resolved} {...props}>
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close
            data-slot="dialog-close"
            className="absolute top-4 right-4 rounded-xs opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
            <span className="sr-only">{closeLabel}</span>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Popup>
    </DialogPortal>
  )
}

function DialogHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="dialog-header"
      className={cn('flex flex-col gap-2 text-center sm:text-left', className)}
      {...props}
    />
  )
}

function DialogFooter({
  className,
  showCloseButton = false,
  children,
  ...props
}: React.ComponentProps<'div'> & {
  showCloseButton?: boolean
}) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn('flex flex-col-reverse gap-2 sm:flex-row sm:justify-end', className)}
      {...props}
    >
      {children}
      {showCloseButton && <DialogPrimitive.Close className={triggerClass}>Close</DialogPrimitive.Close>}
    </div>
  )
}

function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
  const resolved =
    typeof className === 'function'
      ? (state: DialogPrimitive.Title.State) => cn('text-lg leading-none font-semibold', className(state))
      : cn('text-lg leading-none font-semibold', className)
  return <DialogPrimitive.Title data-slot="dialog-title" className={resolved} {...props} />
}

function DialogDescription({ className, ...props }: DialogPrimitive.Description.Props) {
  const resolved =
    typeof className === 'function'
      ? (state: DialogPrimitive.Description.State) => cn('text-sm text-muted-foreground', className(state))
      : cn('text-sm text-muted-foreground', className)
  return <DialogPrimitive.Description data-slot="dialog-description" className={resolved} {...props} />
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
}
