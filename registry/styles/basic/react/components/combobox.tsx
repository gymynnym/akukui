'use client'
import { Combobox as Primitive } from '@base-ui/react/combobox'

export type ComboboxProps = {
  label: string
  items: readonly string[]
  placeholder?: string
  className?: string
} & Omit<Primitive.Root.Props<string>, 'items'>

const inputClass =
  'flex w-full min-w-0 h-[calc(10*var(--aku-space))] px-[calc(3*var(--aku-space))] py-[var(--aku-space)] box-border border border-[var(--aku-border)] rounded-[var(--aku-radius-lg)] bg-[var(--aku-background)] text-[var(--aku-foreground)] [font-family:var(--aku-sans)] text-sm/[1.4] font-normal [box-shadow:var(--aku-shadow)] [transition:border-color_var(--aku-transition),background-color_var(--aku-transition)] motion-reduce:transition-none placeholder:text-[var(--aku-muted-foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aku-ring)] focus-visible:border-[var(--aku-foreground)] aria-invalid:border-[var(--aku-destructive)] disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-[var(--aku-muted)]'

const panelClass =
  'box-border w-(--anchor-width) max-w-[min(var(--available-width,100vw),calc(100vw-1rem))] max-h-[min(18rem,var(--available-height,100dvh),calc(100dvh-1rem))] overflow-auto p-1 border border-[var(--aku-border)] rounded-[var(--aku-radius-lg)] bg-[var(--aku-background)] text-[var(--aku-foreground)] shadow-[0_4px_16px_#00000014,0_1px_3px_#0000000a] [font-family:var(--aku-sans)] text-sm/normal font-normal text-start [overflow-wrap:anywhere]'

const optionClass =
  "flex items-center box-border w-full min-h-8 px-2 py-1.5 border-0 rounded-[var(--aku-radius-sm)] bg-transparent text-inherit [font:inherit] leading-[1.25] text-start cursor-pointer select-none hidden:hidden focus:bg-[var(--aku-muted)] focus:outline-none data-highlighted:bg-[var(--aku-muted)] data-highlighted:outline-none [@media(hover:hover)]:hover:bg-[var(--aku-muted)] disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50 aria-selected:after:content-[''] aria-selected:after:w-2 aria-selected:after:h-1 aria-selected:after:ms-auto aria-selected:after:border-s-[1.5px] aria-selected:after:border-b-[1.5px] aria-selected:after:border-current aria-selected:after:-rotate-45"

export function Combobox({ label, items, placeholder, className, ...props }: ComboboxProps) {
  return (
    <Primitive.Root {...props} items={items}>
      <Primitive.Input
        data-akukui="basic"
        data-slot="combobox"
        aria-label={label}
        placeholder={placeholder}
        className={[inputClass, className].filter(Boolean).join(' ')}
      />
      <Primitive.Portal>
        <Primitive.Positioner
          data-akukui="basic"
          data-slot="popup-positioner"
          className="z-50 isolate"
          sideOffset={4}
        >
          <Primitive.Popup
            data-akukui="basic"
            data-slot="combobox-content"
            data-aku-popup=""
            className={panelClass}
          >
            <Primitive.List>
              {(item: string) => (
                <Primitive.Item key={item} value={item} className={optionClass}>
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
