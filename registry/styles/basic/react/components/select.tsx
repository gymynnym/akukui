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

const triggerClass =
  'box-border inline-flex items-center gap-1.5 h-[2.125rem] ps-2.5 pe-2 py-0 border border-[var(--aku-border)] rounded-[var(--aku-radius-md)] bg-[var(--aku-background)] text-[var(--aku-foreground)] [font-family:var(--aku-sans)] text-[0.8125rem]/none font-medium cursor-pointer whitespace-nowrap max-w-full motion-safe:[transition:background-color_var(--aku-transition)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--aku-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aku-foreground)] disabled:opacity-50 disabled:cursor-not-allowed'

const panelClass =
  'min-w-[min(var(--available-width),max(8.5rem,var(--anchor-width)))] max-w-(--available-width) max-h-(--available-height) overflow-y-auto p-1 border border-[var(--aku-border)] rounded-[0.625rem] bg-[var(--aku-background)] text-[var(--aku-foreground)] shadow-[0_12px_32px_rgb(0_0_0/12%),0_2px_6px_rgb(0_0_0/6%)]'

const itemClass =
  'flex items-center justify-between gap-3 px-2 py-[0.4375rem] rounded-[0.4375rem] text-[var(--aku-foreground)] [font-family:var(--aku-sans)] text-[0.8125rem]/[1.25] font-normal cursor-pointer select-none outline-none data-highlighted:bg-[var(--aku-muted)] data-highlighted:text-[var(--aku-foreground)] data-selected:text-[var(--aku-foreground)] data-selected:font-medium'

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
        data-akukui="basic"
        data-slot="select"
        className={[triggerClass, className].filter(Boolean).join(' ')}
      >
        <Primitive.Value
          data-slot="select-value"
          placeholder={placeholder}
          className="inline-flex items-center gap-[0.4375rem]"
        >
          {(value) => {
            const selected = options.find((option) => option.value === value)
            return selected ? optionLabel(selected) : placeholder
          }}
        </Primitive.Value>
        <Primitive.Icon
          data-slot="select-icon"
          className="inline-flex items-center text-[var(--aku-muted-foreground)] ms-0.5"
        >
          <svg
            aria-hidden="true"
            width="14"
            height="14"
            viewBox="0 0 16 16"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            stroke="currentColor"
          >
            <path d="m4 6 4 4 4-4" />
          </svg>
        </Primitive.Icon>
      </Primitive.Trigger>
      <Primitive.Portal container={container ?? undefined}>
        <Primitive.Positioner
          data-akukui="basic"
          data-slot="select-positioner"
          className="z-50 outline-none"
          alignItemWithTrigger={false}
          align={align}
          sideOffset={6}
          collisionPadding={8}
        >
          <Primitive.Popup data-slot="select-content" className={panelClass}>
            <Primitive.List data-slot="select-list" className="flex flex-col gap-0.5 outline-none">
              {options.map((option) => (
                <Primitive.Item
                  key={option.value}
                  value={option.value}
                  data-slot="select-item"
                  className={itemClass}
                >
                  <Primitive.ItemText
                    data-slot="select-option"
                    className="inline-flex items-center gap-[0.4375rem]"
                  >
                    {optionLabel(option)}
                  </Primitive.ItemText>
                  <Primitive.ItemIndicator
                    data-slot="select-check"
                    className="inline-flex items-center text-[var(--aku-foreground)] ms-auto"
                  >
                    <svg
                      aria-hidden="true"
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                      stroke="currentColor"
                    >
                      <path d="m3 8 3 3 7-7" />
                    </svg>
                  </Primitive.ItemIndicator>
                </Primitive.Item>
              ))}
            </Primitive.List>
          </Primitive.Popup>
        </Primitive.Positioner>
      </Primitive.Portal>
    </Primitive.Root>
  )
}
