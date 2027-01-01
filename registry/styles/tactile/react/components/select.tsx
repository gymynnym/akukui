'use client'
import { Select as Primitive } from '@base-ui/react/select'
import type { ReactNode } from 'react'

type SelectOption = { value: string; label: string; icon?: ReactNode }
export type SelectProps = Omit<Primitive.Root.Props<string>, 'items' | 'children'> & {
  label: string
  items: readonly (string | SelectOption)[]
  placeholder?: string
  container?: HTMLElement | null
  align?: 'start' | 'center' | 'end'
  className?: string
}

const control =
  'flex h-9 items-center justify-between gap-1.5 rounded-[var(--aku-radius-md)] border border-[var(--aku-input)] bg-[var(--aku-input-bg)] px-2.5 text-sm text-[var(--aku-foreground)] shadow-[inset_0_1px_2px_var(--aku-well-shadow)] disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-[var(--aku-destructive)] aria-invalid:ring-3 aria-invalid:ring-[var(--aku-invalid-ring)] outline-none focus-visible:border-[var(--aku-ring)] focus-visible:ring-3 focus-visible:ring-[var(--aku-ring)]/50 min-w-40 cursor-pointer'
const panelClass =
  'rounded-[var(--aku-radius-md)] outline-none max-w-[calc(100vw-2rem)] bg-[var(--aku-popover)] text-sm text-[var(--aku-foreground)] [background-image:linear-gradient(to_bottom,transparent_55%,var(--aku-surface-shade))] shadow-[inset_0_1px_0_var(--aku-surface-highlight),0_0_0_1px_var(--aku-surface-outline),0_2px_4px_-1px_var(--aku-surface-near),0_16px_32px_-10px_var(--aku-surface-far)] min-w-40 p-1 overflow-y-auto w-(--anchor-width) max-h-(--available-height) origin-(--transform-origin) transition-[scale,opacity] duration-150 ease-[var(--aku-ease-out)] data-starting-style:opacity-0 data-ending-style:opacity-0 motion-safe:data-starting-style:scale-95 motion-safe:data-ending-style:scale-95 data-instant:transition-none'
const option =
  'relative flex w-full cursor-default items-center gap-2 rounded-[var(--aku-radius-sm)] px-2 py-1.5 text-start text-sm outline-none focus:bg-[var(--aku-accent)] hover:bg-[var(--aku-accent)] data-highlighted:bg-[var(--aku-accent)] disabled:pointer-events-none disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50'
function optionLabel(option: SelectOption) {
  return (
    <>
      {option.icon}
      <span>{option.label}</span>
    </>
  )
}

export function Select({
  label,
  items,
  placeholder,
  container,
  align = 'start',
  className,
  ...props
}: SelectProps) {
  const options = items.map((item) => (typeof item === 'string' ? { value: item, label: item } : item))
  return (
    <Primitive.Root {...props} items={options}>
      <Primitive.Trigger
        aria-label={label}
        data-akukui="tactile"
        data-slot="select"
        className={[control, className].filter(Boolean).join(' ')}
      >
        <Primitive.Value
          className="flex items-center gap-2"
          data-slot="select-value"
          placeholder={placeholder}
        >
          {(value) => {
            const selected = options.find((option) => option.value === value)
            return selected ? optionLabel(selected) : placeholder
          }}
        </Primitive.Value>
        <Primitive.Icon>
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className="size-4"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
          >
            <path d="m4 6 4 4 4-4" />
          </svg>
        </Primitive.Icon>
      </Primitive.Trigger>
      <Primitive.Portal container={container ?? undefined}>
        <Primitive.Positioner align={align} className="isolate z-50" sideOffset={4}>
          <Primitive.Popup data-akukui="tactile" data-slot="select-content" className={panelClass}>
            <Primitive.List>
              <Primitive.Group>
                {options.map((item) => (
                  <Primitive.Item key={item.value} value={item.value} className={option}>
                    <Primitive.ItemText className="flex items-center gap-2">
                      {optionLabel(item)}
                    </Primitive.ItemText>
                    <Primitive.ItemIndicator className="ml-auto">✓</Primitive.ItemIndicator>
                  </Primitive.Item>
                ))}
              </Primitive.Group>
            </Primitive.List>
          </Primitive.Popup>
        </Primitive.Positioner>
      </Primitive.Portal>
    </Primitive.Root>
  )
}
