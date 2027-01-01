'use client'
import { Menu as Primitive } from '@base-ui/react/menu'

export type DropdownMenuProps = {
  label: string
  items: readonly { value: string; label: string; disabled?: boolean; destructive?: boolean }[]
  onAction?: (value: string) => void
  className?: string
} & Omit<Primitive.Root.Props, 'children'>

const triggerClass =
  'inline-flex items-center justify-center min-h-9 px-3.5 py-2 border border-[var(--aku-border)] rounded-[var(--aku-radius-md)] bg-[var(--aku-background)] text-[var(--aku-foreground)] [font-family:var(--aku-sans)] text-sm/[1.25] font-medium cursor-pointer [transition:background-color_var(--aku-transition)] motion-reduce:transition-none aria-expanded:bg-[var(--aku-muted)] data-popup-open:bg-[var(--aku-muted)] [@media(hover:hover)]:hover:bg-[var(--aku-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aku-ring)]'

const panelClass =
  'box-border w-48 max-w-[min(var(--available-width,100vw),calc(100vw-1rem))] max-h-[min(var(--available-height,100dvh),calc(100dvh-1rem))] overflow-auto p-1 border border-[var(--aku-border)] rounded-[var(--aku-radius-lg)] bg-[var(--aku-background)] text-[var(--aku-foreground)] shadow-[0_4px_16px_#00000014,0_1px_3px_#0000000a] [font-family:var(--aku-sans)] text-sm/normal font-normal text-start [overflow-wrap:anywhere]'

const itemClass =
  'flex items-center box-border w-full min-h-8 px-2 py-1.5 border-0 rounded-[var(--aku-radius-sm)] bg-transparent text-inherit [font:inherit] leading-[1.25] text-start cursor-pointer select-none hidden:hidden data-destructive:text-[var(--aku-destructive)] focus:bg-[var(--aku-muted)] focus:outline-none data-highlighted:bg-[var(--aku-muted)] data-highlighted:outline-none [@media(hover:hover)]:hover:bg-[var(--aku-muted)] disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50'

export function DropdownMenu({ label, items, onAction, className, ...props }: DropdownMenuProps) {
  return (
    <Primitive.Root {...props}>
      <Primitive.Trigger
        data-akukui="basic"
        data-slot="dropdown-menu"
        data-aku-trigger=""
        className={[triggerClass, className].filter(Boolean).join(' ')}
      >
        {label}
      </Primitive.Trigger>
      <Primitive.Portal>
        <Primitive.Positioner
          data-akukui="basic"
          data-slot="popup-positioner"
          className="z-50 isolate"
          sideOffset={4}
        >
          <Primitive.Popup
            data-akukui="basic"
            data-slot="dropdown-menu-content"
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
