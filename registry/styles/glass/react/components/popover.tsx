'use client'

import { Popover as PopoverPrimitive } from '@base-ui/react/popover'
import { cn } from 'cn'
import * as React from 'react'

const triggerClass =
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 border bg-background/45 shadow-xs backdrop-blur-xs hover:bg-accent/60 hover:text-accent-foreground dark:border-input dark:bg-input/25 dark:hover:bg-input/45 h-9 px-4 py-2 has-[>svg]:px-3"

export type PopoverProps = Omit<PopoverPrimitive.Root.Props, 'children'> & {
  label?: string
  className?: string
  children?: React.ReactNode
}

function Popover({ label, className, children, ...props }: PopoverProps) {
  if (label !== undefined)
    return (
      <PopoverPrimitive.Root {...props}>
        <PopoverPrimitive.Trigger
          data-akukui="glass"
          data-slot="popover"
          data-aku-trigger=""
          className={cn(triggerClass, className)}
        >
          {label}
        </PopoverPrimitive.Trigger>
        <PopoverContent className="relative isolate border-0 bg-transparent p-0">
          <div data-slot="popover-body" className="rounded-[inherit] p-4">
            {children}
          </div>
          <PopoverSurface />
        </PopoverContent>
      </PopoverPrimitive.Root>
    )
  return <PopoverPrimitive.Root {...props}>{children}</PopoverPrimitive.Root>
}

function PopoverTrigger({ ...props }: PopoverPrimitive.Trigger.Props) {
  return <PopoverPrimitive.Trigger data-akukui="glass" data-slot="popover-trigger" {...props} />
}

function PopoverContent({
  className,
  align = 'center',
  side = 'bottom',
  sideOffset = 6,
  ...props
}: PopoverPrimitive.Popup.Props & Pick<PopoverPrimitive.Positioner.Props, 'align' | 'side' | 'sideOffset'>) {
  const base =
    'z-50 w-72 origin-(--transform-origin) rounded-md border bg-popover/65 p-4 text-popover-foreground shadow-md backdrop-blur-xs outline-hidden data-closed:pointer-events-none'
  const resolved =
    typeof className === 'function'
      ? (state: PopoverPrimitive.Popup.State) => cn(base, className(state))
      : cn(base, className)
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Positioner
        data-akukui="glass"
        data-slot="popup-positioner"
        align={align}
        side={side}
        sideOffset={sideOffset}
        className="z-50 isolate"
      >
        <PopoverPrimitive.Popup
          data-akukui="glass"
          data-slot="popover-content"
          data-aku-popup=""
          className={resolved}
          {...props}
        />
      </PopoverPrimitive.Positioner>
    </PopoverPrimitive.Portal>
  )
}

const surfacePadding = 8
const arrowWidth = 14
const arrowHeight = 6

function surfacePath(width: number, height: number, radius: number, side?: string, arrowCenter?: number) {
  const x = surfacePadding + 0.5
  const y = surfacePadding + 0.5
  const right = x + width - 1
  const bottom = y + height - 1
  const halfArrow = arrowWidth / 2
  const r = Math.min(radius, width / 2, height / 2)
  const horizontal = side === 'top' || side === 'bottom'
  const lower = (horizontal ? x : y) + r + halfArrow
  const upper = (horizontal ? right : bottom) - r - halfArrow
  const center =
    arrowCenter === undefined || upper < lower
      ? undefined
      : Math.min(upper, Math.max(lower, arrowCenter + surfacePadding))

  const topArrow =
    side === 'bottom' && center !== undefined
      ? `L ${center - halfArrow} ${y} L ${center} ${y - arrowHeight} L ${center + halfArrow} ${y}`
      : ''
  const rightArrow =
    side === 'left' && center !== undefined
      ? `L ${right} ${center - halfArrow} L ${right + arrowHeight} ${center} L ${right} ${center + halfArrow}`
      : ''
  const bottomArrow =
    side === 'top' && center !== undefined
      ? `L ${center + halfArrow} ${bottom} L ${center} ${bottom + arrowHeight} L ${center - halfArrow} ${bottom}`
      : ''
  const leftArrow =
    side === 'right' && center !== undefined
      ? `L ${x} ${center + halfArrow} L ${x - arrowHeight} ${center} L ${x} ${center - halfArrow}`
      : ''

  return [
    `M ${x + r} ${y}`,
    topArrow,
    `L ${right - r} ${y} Q ${right} ${y} ${right} ${y + r}`,
    rightArrow,
    `L ${right} ${bottom - r} Q ${right} ${bottom} ${right - r} ${bottom}`,
    bottomArrow,
    `L ${x + r} ${bottom} Q ${x} ${bottom} ${x} ${bottom - r}`,
    leftArrow,
    `L ${x} ${y + r} Q ${x} ${y} ${x + r} ${y} Z`,
  ].join(' ')
}

function PopoverSurface() {
  const anchor = React.useRef<HTMLDivElement>(null)
  const fill = React.useRef<HTMLDivElement>(null)
  const outline = React.useRef<SVGPathElement>(null)

  React.useLayoutEffect(() => {
    const arrow = anchor.current
    const content = arrow?.closest<HTMLElement>('[data-akukui="glass"][data-slot="popover-content"]')
    const surface = fill.current
    const border = outline.current
    if (!arrow || !content || !surface || !border) return

    function redraw() {
      if (!arrow || !content || !surface || !border) return
      const style = getComputedStyle(content)
      const width = Number.parseFloat(style.width)
      const height = Number.parseFloat(style.height)
      if (!(width > 0 && height > 0)) return
      const side = content.dataset.side
      const contentBox = content.getBoundingClientRect()
      const arrowBox = arrow.getBoundingClientRect()
      const horizontal = side === 'top' || side === 'bottom'
      const arrowPosition = horizontal
        ? ((arrowBox.left + arrowBox.width / 2 - contentBox.left) * width) / contentBox.width
        : ((arrowBox.top + arrowBox.height / 2 - contentBox.top) * height) / contentBox.height
      const center =
        arrow.style.visibility !== 'hidden' && Number.isFinite(arrowPosition) ? arrowPosition : undefined

      const shape = surfacePath(width, height, Number.parseFloat(style.borderTopLeftRadius), side, center)
      surface.style.clipPath = `path("${shape}")`
      border.setAttribute('d', shape)
    }

    const size = new ResizeObserver(redraw)
    const placement = new MutationObserver(redraw)
    size.observe(content)
    placement.observe(content, { attributes: true, attributeFilter: ['data-side'] })
    placement.observe(arrow, { attributes: true, attributeFilter: ['style'] })
    redraw()
    return () => {
      size.disconnect()
      placement.disconnect()
    }
  }, [])

  return (
    <>
      <PopoverPrimitive.Arrow
        ref={anchor}
        aria-hidden="true"
        className="pointer-events-none h-1.5 w-3.5 opacity-0"
      />
      <div
        ref={fill}
        aria-hidden="true"
        data-slot="popover-surface"
        className="pointer-events-none absolute -inset-2 -z-10 bg-popover/50 backdrop-blur-xs"
      />
      <svg
        aria-hidden="true"
        data-slot="popover-outline"
        className="pointer-events-none absolute -inset-2 h-[calc(100%+1rem)] w-[calc(100%+1rem)]"
      >
        <path ref={outline} fill="none" className="stroke-border" />
      </svg>
    </>
  )
}

function PopoverHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div data-slot="popover-header" className={cn('flex flex-col gap-1 text-sm', className)} {...props} />
  )
}

function PopoverTitle({ className, ...props }: PopoverPrimitive.Title.Props) {
  const resolved =
    typeof className === 'function'
      ? (state: PopoverPrimitive.Title.State) => cn('font-medium', className(state))
      : cn('font-medium', className)
  return <PopoverPrimitive.Title data-slot="popover-title" className={resolved} {...props} />
}

function PopoverDescription({ className, ...props }: PopoverPrimitive.Description.Props) {
  const resolved =
    typeof className === 'function'
      ? (state: PopoverPrimitive.Description.State) => cn('text-muted-foreground', className(state))
      : cn('text-muted-foreground', className)
  return <PopoverPrimitive.Description data-slot="popover-description" className={resolved} {...props} />
}

export {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverSurface,
  PopoverTitle,
  PopoverTrigger,
}
