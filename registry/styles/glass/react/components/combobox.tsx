'use client'
import { Combobox as Primitive } from '@base-ui/react/combobox'
import { cn } from 'cn'

export type ComboboxProps = {
  label: string
  items: readonly string[]
  placeholder?: string
  className?: string
} & Omit<Primitive.Root.Props<string>, 'items'>

const inputClass =
  'h-9 w-full min-w-0 rounded-md border border-input bg-background/40 px-3 py-1 text-base shadow-xs backdrop-blur-xs transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm dark:bg-input/25 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40'

const panelClass =
  'box-border w-(--anchor-width) max-w-[min(var(--available-width,100vw),calc(100vw-1rem))] max-h-[min(18rem,var(--available-height,100dvh),calc(100dvh-1rem))] overflow-auto p-1 border border-[var(--aku-border)] rounded-[var(--aku-radius-md)] bg-popover/60 backdrop-blur-xs text-[var(--aku-foreground)] shadow-md [font-family:var(--aku-sans)] text-sm/normal font-normal text-start [overflow-wrap:anywhere]'

const optionClass =
  "flex items-center box-border w-full min-h-8 px-2 py-1.5 border-0 rounded-[var(--aku-radius-sm)] bg-transparent text-inherit [font:inherit] leading-[1.25] text-start cursor-pointer select-none focus:bg-[var(--aku-accent)] focus:outline-none data-highlighted:bg-[var(--aku-accent)] data-highlighted:outline-none [@media(hover:hover)]:hover:bg-[var(--aku-accent)] disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50 aria-selected:after:content-[''] aria-selected:after:w-2 aria-selected:after:h-1 aria-selected:after:ms-auto aria-selected:after:border-s-[1.5px] aria-selected:after:border-b-[1.5px] aria-selected:after:border-current aria-selected:after:-rotate-45"

export function Combobox({ label, items, placeholder, className, ...props }: ComboboxProps) {
  return (
    <Primitive.Root {...props} items={items}>
      <Primitive.Input
        data-akukui="glass"
        data-slot="combobox"
        aria-label={label}
        placeholder={placeholder}
        className={cn(inputClass, className)}
      />
      <Primitive.Portal>
        <Primitive.Positioner
          data-akukui="glass"
          data-slot="popup-positioner"
          className="z-50 isolate"
          sideOffset={4}
        >
          <Primitive.Popup
            data-akukui="glass"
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
