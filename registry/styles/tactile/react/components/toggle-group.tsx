'use client'
import { ToggleGroup as Group } from '@base-ui/react/toggle-group'
import { Toggle } from '@base-ui/react/toggle'
import type { CSSProperties } from 'react'
export type ToggleGroupProps = Group.Props & {
  label: string
  items: readonly { value: string; label: string; disabled?: boolean }[]
  orientation?: 'horizontal' | 'vertical'
  variant?: 'default' | 'outline'
  multiple?: boolean
  size?: 'default' | 'sm' | 'lg'
  spacing?: number
}

const group =
  'flex w-fit max-w-full items-stretch gap-[calc(var(--gap)*0.25rem)] rounded-[var(--aku-radius-md)] data-[orientation=vertical]:flex-col'
const button =
  'inline-flex shrink-0 cursor-pointer items-center justify-center rounded-[var(--aku-radius-md)] bg-transparent px-2.5 text-sm font-medium text-[var(--aku-foreground)] hover:bg-[var(--aku-muted)] focus-visible:z-10 outline-none focus-visible:border-[var(--aku-ring)] focus-visible:ring-3 focus-visible:ring-[var(--aku-ring)]/50 disabled:pointer-events-none disabled:opacity-50 aria-pressed:bg-[color-mix(in_oklab,var(--aku-background),var(--aku-foreground)_9%)] aria-pressed:[background-image:linear-gradient(to_bottom,var(--aku-button-shade),transparent_70%)] aria-pressed:shadow-[inset_0_1px_2px_var(--aku-press-well),inset_0_-1px_0_var(--aku-button-highlight)] motion-safe:[transition:background-color_150ms_ease,color_150ms_ease,box-shadow_120ms_var(--aku-ease-out)]'
const sizes = { default: 'h-9 min-w-9', sm: 'h-8 min-w-8', lg: 'h-10 min-w-10' }
const joined = {
  horizontal: 'not-first:rounded-l-none not-last:rounded-r-none not-first:border-l-0',
  vertical: 'not-first:rounded-t-none not-last:rounded-b-none not-first:border-t-0',
}

export function ToggleGroup({
  items,
  label,
  orientation = 'horizontal',
  variant = 'default',
  size = 'default',
  spacing = 2,
  multiple = false,
  ...props
}: ToggleGroupProps) {
  return (
    <Group
      {...props}
      multiple={multiple}
      orientation={orientation}
      aria-label={label}
      data-akukui="tactile"
      data-slot="toggle-group"
      data-orientation={orientation}
      data-variant={variant}
      className={group}
      style={{ '--gap': spacing } as CSSProperties}
    >
      {items.map((item) => (
        <Toggle
          key={item.value}
          value={item.value}
          data-slot="toggle-group-item"
          disabled={item.disabled}
          className={[
            button,
            sizes[size],
            variant === 'outline' && 'border border-[var(--aku-input)]',
            spacing === 0 && joined[orientation],
          ]
            .filter(Boolean)
            .join(' ')}
        >
          {item.label}
        </Toggle>
      ))}
    </Group>
  )
}
