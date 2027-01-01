'use client'

import { Menu as MenuPrimitive } from '@base-ui/react/menu'
import { cn } from 'cn'
import type * as React from 'react'

const triggerClass =
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 border bg-background/45 shadow-xs backdrop-blur-xs hover:bg-accent/60 hover:text-accent-foreground dark:border-input dark:bg-input/25 dark:hover:bg-input/45 h-9 px-4 py-2 has-[>svg]:px-3"

export type DropdownMenuProps = Omit<MenuPrimitive.Root.Props, 'children'> & {
  label?: string
  items?: readonly { value: string; label: string; disabled?: boolean; destructive?: boolean }[]
  className?: string
  onAction?: (value: string) => void
  children?: React.ReactNode
}

function DropdownMenu({ label, items, className, onAction, children, ...props }: DropdownMenuProps) {
  if (items)
    return (
      <MenuPrimitive.Root {...props}>
        <MenuPrimitive.Trigger
          data-akukui="glass"
          data-slot="dropdown-menu"
          data-aku-trigger=""
          className={cn(triggerClass, className)}
        >
          {label}
        </MenuPrimitive.Trigger>
        <DropdownMenuContent>
          <MenuPrimitive.Group>
            {items.map((item) => (
              <DropdownMenuItem
                key={item.value}
                disabled={item.disabled}
                variant={item.destructive ? 'destructive' : 'default'}
                onClick={() => onAction?.(item.value)}
              >
                {item.label}
              </DropdownMenuItem>
            ))}
          </MenuPrimitive.Group>
        </DropdownMenuContent>
      </MenuPrimitive.Root>
    )
  return <MenuPrimitive.Root {...props}>{children}</MenuPrimitive.Root>
}

function DropdownMenuTrigger({ ...props }: MenuPrimitive.Trigger.Props) {
  return <MenuPrimitive.Trigger data-akukui="glass" data-slot="dropdown-menu-trigger" {...props} />
}

function DropdownMenuContent({
  className,
  side = 'bottom',
  sideOffset = 4,
  align = 'start',
  ...props
}: MenuPrimitive.Popup.Props & Pick<MenuPrimitive.Positioner.Props, 'side' | 'sideOffset' | 'align'>) {
  const base =
    'z-50 max-h-(--available-height) min-w-[8rem] origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-md border bg-popover/60 p-1 text-popover-foreground shadow-md backdrop-blur-xs outline-hidden transition-[opacity,scale] duration-150 data-starting-style:opacity-0 data-starting-style:scale-95 data-ending-style:opacity-0 data-ending-style:scale-95 motion-reduce:transition-none'
  const resolved =
    typeof className === 'function'
      ? (state: MenuPrimitive.Popup.State) => cn(base, className(state))
      : cn(base, className)
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Positioner
        data-akukui="glass"
        data-slot="popup-positioner"
        side={side}
        sideOffset={sideOffset}
        align={align}
        className="z-50 isolate"
      >
        <MenuPrimitive.Popup
          data-akukui="glass"
          data-slot="dropdown-menu-content"
          data-aku-popup=""
          className={resolved}
          {...props}
        />
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  )
}

function DropdownMenuItem({
  className,
  inset,
  variant = 'default',
  ...props
}: MenuPrimitive.Item.Props & {
  inset?: boolean
  variant?: 'default' | 'destructive'
}) {
  const base =
    "relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 data-[inset]:pl-8 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive data-[variant=destructive]:focus:backdrop-blur-xs data-[variant=destructive]:data-highlighted:bg-destructive/10 data-[variant=destructive]:data-highlighted:text-destructive data-[variant=destructive]:data-highlighted:backdrop-blur-xs dark:data-[variant=destructive]:focus:bg-destructive/20 dark:data-[variant=destructive]:data-highlighted:bg-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground data-[variant=destructive]:*:[svg]:text-destructive!"
  const resolved =
    typeof className === 'function'
      ? (state: MenuPrimitive.Item.State) => cn(base, className(state))
      : cn(base, className)
  return (
    <MenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-inset={inset || undefined}
      data-variant={variant}
      className={resolved}
      {...props}
    />
  )
}

export { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger }
