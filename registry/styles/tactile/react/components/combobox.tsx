'use client'
import { Combobox as Primitive } from '@base-ui/react/combobox'
export type ComboboxProps = { label: string; items: readonly string[]; placeholder?: string } & Omit<
  Primitive.Root.Props<string>,
  'items'
>
const control =
  'flex h-9 items-center justify-between gap-1.5 rounded-[var(--aku-radius-md)] border border-[var(--aku-input)] bg-[var(--aku-input-bg)] px-2.5 text-sm text-[var(--aku-foreground)] shadow-[inset_0_1px_2px_var(--aku-well-shadow)] disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-[var(--aku-destructive)] aria-invalid:ring-3 aria-invalid:ring-[var(--aku-invalid-ring)] outline-none focus-visible:border-[var(--aku-ring)] focus-visible:ring-3 focus-visible:ring-[var(--aku-ring)]/50 min-w-40 placeholder:text-[var(--aku-muted-foreground)]'
const panelClass =
  'rounded-[var(--aku-radius-md)] outline-none max-w-[calc(100vw-2rem)] bg-[var(--aku-popover)] text-sm text-[var(--aku-foreground)] [background-image:linear-gradient(to_bottom,transparent_55%,var(--aku-surface-shade))] shadow-[inset_0_1px_0_var(--aku-surface-highlight),0_0_0_1px_var(--aku-surface-outline),0_2px_4px_-1px_var(--aku-surface-near),0_16px_32px_-10px_var(--aku-surface-far)] min-w-40 p-1 overflow-y-auto w-(--anchor-width) max-h-(--available-height) origin-(--transform-origin) transition-[scale,opacity] duration-150 ease-[var(--aku-ease-out)] data-starting-style:opacity-0 data-ending-style:opacity-0 motion-safe:data-starting-style:scale-95 motion-safe:data-ending-style:scale-95 data-instant:transition-none'
const option =
  'relative flex w-full cursor-default items-center gap-2 rounded-[var(--aku-radius-sm)] px-2 py-1.5 text-start text-sm outline-none focus:bg-[var(--aku-accent)] hover:bg-[var(--aku-accent)] data-highlighted:bg-[var(--aku-accent)] disabled:pointer-events-none disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50'
export function Combobox({ label, items, placeholder, ...props }: ComboboxProps) {
  return (
    <Primitive.Root {...props} items={items}>
      <Primitive.Input
        data-akukui="tactile"
        data-slot="combobox"
        aria-label={label}
        placeholder={placeholder}
        className={control}
      />
      <Primitive.Portal>
        <Primitive.Positioner className="isolate z-50" sideOffset={4}>
          <Primitive.Popup data-akukui="tactile" data-slot="combobox-content" className={panelClass}>
            <Primitive.List>
              {(item: string) => (
                <Primitive.Item key={item} value={item} className={option}>
                  {item}
                </Primitive.Item>
              )}
            </Primitive.List>
          </Primitive.Popup>
        </Primitive.Positioner>
      </Primitive.Portal>
    </Primitive.Root>
  )
}
