'use client'

import { Autocomplete as Primitive } from '@base-ui/react/autocomplete'
import { cn } from 'cn'

export type CommandProps = {
  label: string
  items: readonly { value: string; label: string; shortcut?: string; disabled?: boolean }[]
  placeholder?: string
  empty?: string
  onAction?: (value: string) => void
  className?: string
}

const base =
  'flex h-full w-full flex-col overflow-hidden rounded-md border bg-popover/60 text-popover-foreground shadow-sm backdrop-blur-xs'
const option =
  "relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none aria-disabled:pointer-events-none aria-disabled:opacity-50 data-highlighted:bg-accent data-highlighted:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground"

export function Command({
  label,
  items,
  placeholder = label,
  empty = 'No results found.',
  onAction,
  className,
}: CommandProps) {
  return (
    <Primitive.Root
      inline
      open
      autoHighlight="always"
      keepHighlight
      items={items}
      filter={(item, query) => item.label.toLowerCase().includes(query.trim().toLowerCase())}
    >
      <div data-akukui="glass" data-slot="command" className={cn(base, className)}>
        <div data-slot="command-input-wrapper" className="flex h-9 items-center gap-2 border-b px-3">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="size-4 shrink-0 opacity-50"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m16 16 5 5" />
          </svg>
          <Primitive.Input
            data-slot="command-input"
            aria-label={label}
            placeholder={placeholder}
            className="flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-hidden placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
          />
        </div>
        <Primitive.Empty data-slot="command-empty" className="py-6 text-center text-sm empty:hidden">
          {empty}
        </Primitive.Empty>
        <Primitive.List
          data-slot="command-list"
          aria-label={label}
          className="max-h-[300px] scroll-py-1 overflow-x-hidden overflow-y-auto p-1 empty:hidden"
        >
          {(item: CommandProps['items'][number]) => (
            <Primitive.Item
              key={item.value}
              value={item}
              disabled={item.disabled}
              data-slot="command-item"
              className={option}
              onClick={() => onAction?.(item.value)}
            >
              <span className="min-w-0 wrap-anywhere">{item.label}</span>
              {item.shortcut && (
                <span
                  data-slot="command-shortcut"
                  className="ml-auto text-xs tracking-widest text-muted-foreground"
                >
                  {item.shortcut}
                </span>
              )}
            </Primitive.Item>
          )}
        </Primitive.List>
      </div>
    </Primitive.Root>
  )
}
