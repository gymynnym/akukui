'use client'

import { Autocomplete as Primitive } from '@base-ui/react/autocomplete'

export type CommandProps = {
  label: string
  items: readonly { value: string; label: string; shortcut?: string; disabled?: boolean }[]
  placeholder?: string
  empty?: string
  onAction?: (value: string) => void
  className?: string
}

const base =
  'box-border w-full min-w-0 overflow-hidden rounded-[var(--aku-radius-lg)] border border-[var(--aku-border)] text-[var(--aku-foreground)] font-[family-name:var(--aku-sans)] text-sm/5 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--aku-ring)] bg-[var(--aku-popover)] shadow-[inset_0_1px_0_var(--aku-surface-highlight),0_2px_4px_-1px_var(--aku-surface-near),0_16px_32px_-10px_var(--aku-surface-far)]'
const option =
  'flex min-h-9 cursor-pointer select-none items-center gap-3 rounded-[var(--aku-radius-sm)] px-2 py-1.5 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-highlighted:bg-[var(--aku-accent)]'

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
      <div data-akukui="tactile" data-slot="command" className={[base, className].filter(Boolean).join(' ')}>
        <div
          data-slot="command-input-wrapper"
          className="flex h-11 items-center gap-2 border-b border-[var(--aku-border)] px-3 shadow-[inset_0_1px_2px_var(--aku-well-shadow)]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="size-4 shrink-0 text-[var(--aku-muted-foreground)]"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m16 16 5 5" />
          </svg>
          <Primitive.Input
            data-slot="command-input"
            aria-label={label}
            placeholder={placeholder}
            className="h-full min-w-0 flex-1 border-0 bg-transparent text-inherit [font:inherit] outline-none placeholder:text-[var(--aku-muted-foreground)]"
          />
        </div>
        <Primitive.Empty
          data-slot="command-empty"
          className="py-6 text-center text-[var(--aku-muted-foreground)] empty:hidden"
        >
          {empty}
        </Primitive.Empty>
        <Primitive.List
          data-slot="command-list"
          aria-label={label}
          className="max-h-72 scroll-py-1 overflow-y-auto overscroll-contain p-1 empty:hidden"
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
                  className="ms-auto shrink-0 font-[family-name:var(--aku-mono)] text-xs text-[var(--aku-muted-foreground)]"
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
