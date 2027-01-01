'use client'
import { ContextMenu as Primitive } from '@base-ui/react/context-menu'
export type ContextMenuProps = {
  label: string
  items: readonly { value: string; label: string; disabled?: boolean; destructive?: boolean }[]
  onAction?: (value: string) => void
} & Omit<Primitive.Root.Props, 'children'>
const triggerClass =
  'inline-flex cursor-context-menu rounded-[var(--aku-radius-md)] border border-dashed border-[var(--aku-input)] px-6 py-4 text-sm text-[var(--aku-foreground)] outline-none focus-visible:border-[var(--aku-ring)] focus-visible:ring-3 focus-visible:ring-[var(--aku-ring)]/50'
const option =
  'relative flex w-full cursor-default items-center gap-2 rounded-[var(--aku-radius-sm)] px-2 py-1.5 text-start text-sm outline-none focus:bg-[var(--aku-accent)] hover:bg-[var(--aku-accent)] data-highlighted:bg-[var(--aku-accent)] disabled:pointer-events-none disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50 data-destructive:text-[var(--aku-destructive)] data-destructive:focus:bg-[var(--aku-destructive)]/10'
const panelClass =
  'rounded-[var(--aku-radius-md)] outline-none max-w-[calc(100vw-2rem)] bg-[var(--aku-popover)] text-sm text-[var(--aku-foreground)] [background-image:linear-gradient(to_bottom,transparent_55%,var(--aku-surface-shade))] shadow-[inset_0_1px_0_var(--aku-surface-highlight),0_0_0_1px_var(--aku-surface-outline),0_2px_4px_-1px_var(--aku-surface-near),0_16px_32px_-10px_var(--aku-surface-far)] min-w-40 max-h-[min(24rem,80dvh)] overflow-y-auto p-1 origin-(--transform-origin) transition-[scale,opacity] duration-150 ease-[var(--aku-ease-out)] data-starting-style:opacity-0 data-ending-style:opacity-0 motion-safe:data-starting-style:scale-95 motion-safe:data-ending-style:scale-95 data-instant:transition-none'
export function ContextMenu({ label, items, onAction, ...props }: ContextMenuProps) {
  return (
    <Primitive.Root {...props}>
      <Primitive.Trigger tabIndex={0} data-akukui="tactile" data-slot="context-menu" className={triggerClass}>
        {label}
      </Primitive.Trigger>
      <Primitive.Portal>
        <Primitive.Positioner className="isolate z-50" sideOffset={4}>
          <Primitive.Popup data-akukui="tactile" data-slot="context-menu-content" className={panelClass}>
            <Primitive.Group>
              {items.map((item) => (
                <Primitive.Item
                  key={item.value}
                  disabled={item.disabled}
                  data-destructive={item.destructive || undefined}
                  className={option}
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
