'use client'
import { ContextMenu as Primitive } from '@base-ui/react/context-menu'
import { cn } from 'cn'

export type ContextMenuProps = {
  label: string
  items: readonly { value: string; label: string; disabled?: boolean; destructive?: boolean }[]
  onAction?: (value: string) => void
  className?: string
} & Omit<Primitive.Root.Props, 'children'>

const triggerClass =
  'grid place-items-center w-56 max-w-full min-h-28 p-4 box-border border border-dashed border-[var(--aku-muted-foreground)] rounded-[var(--aku-radius-lg)] bg-transparent text-[var(--aku-muted-foreground)] [font-family:var(--aku-sans)] text-sm/normal font-medium cursor-context-menu select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aku-ring)]'

const panelClass =
  'box-border w-48 max-w-[min(var(--available-width,100vw),calc(100vw-1rem))] max-h-[min(var(--available-height,100dvh),calc(100dvh-1rem))] overflow-auto p-1 border border-[var(--aku-border)] rounded-md bg-popover/60 backdrop-blur-xs text-[var(--aku-foreground)] shadow-md [font-family:var(--aku-sans)] text-sm/normal font-normal text-start [overflow-wrap:anywhere]'

const itemClass =
  'flex items-center box-border w-full min-h-8 px-2 py-1.5 border-0 rounded-[var(--aku-radius-sm)] bg-transparent text-inherit [font:inherit] leading-[1.25] text-start cursor-pointer select-none data-destructive:text-[var(--aku-destructive)] focus:bg-[var(--aku-accent)] focus:outline-none data-highlighted:bg-[var(--aku-accent)] data-highlighted:outline-none [@media(hover:hover)]:hover:bg-[var(--aku-accent)] disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50'

export function ContextMenu({ label, items, onAction, className, ...props }: ContextMenuProps) {
  return (
    <Primitive.Root {...props}>
      <Primitive.Trigger
        tabIndex={0}
        data-akukui="glass"
        data-slot="context-menu"
        className={cn(triggerClass, className)}
      >
        {label}
      </Primitive.Trigger>
      <Primitive.Portal>
        <Primitive.Positioner
          data-akukui="glass"
          data-slot="popup-positioner"
          className="z-50 isolate"
          sideOffset={4}
        >
          <Primitive.Popup
            data-akukui="glass"
            data-slot="context-menu-content"
            data-aku-popup=""
            className={panelClass}
          >
            <Primitive.Group>
              {items.map((item) => (
                <Primitive.Item
                  key={item.value}
                  disabled={item.disabled}
                  data-destructive={item.destructive || undefined}
                  className={itemClass}
                  onClick={() => onAction?.(item.value)}
                >
                  {item.label}
                </Primitive.Item>
              ))}
            </Primitive.Group>
          </Primitive.Popup>
        </Primitive.Positioner>
      </Primitive.Portal>
    </Primitive.Root>
  )
}
