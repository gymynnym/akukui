'use client'
import { ToggleGroup as Group } from '@base-ui/react/toggle-group'
import { Toggle } from '@base-ui/react/toggle'
import { cn } from 'cn'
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
  'inline-flex gap-[calc(var(--aku-toggle-spacing)*var(--aku-space))] data-[orientation=vertical]:flex-col'
const button =
  'box-border inline-flex cursor-pointer items-center justify-center gap-2 rounded-[var(--aku-radius-md)] border bg-transparent font-[family-name:var(--aku-sans)] font-medium whitespace-nowrap text-[var(--aku-foreground)] outline-none transition-[color,box-shadow,background-color] not-aria-pressed:hover:bg-[var(--aku-accent)] focus-visible:z-1 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-pressed:bg-[var(--aku-accent)] aria-pressed:text-[var(--aku-foreground)] data-disabled:pointer-events-none data-disabled:opacity-50 motion-reduce:transition-none'
const variants = {
  default: 'border-transparent',
  outline:
    'border-[var(--aku-border)] bg-background/45 shadow-xs backdrop-blur-xs dark:border-input dark:bg-input/25 dark:not-aria-pressed:hover:bg-input/45',
} as const
const sizes = {
  sm: 'h-8 min-w-8 px-2 text-[0.8125rem]/none',
  default: 'h-9 min-w-9 px-3 text-sm/none',
  lg: 'h-10 min-w-10 px-4 text-sm/none',
} as const
const joined = {
  horizontal: 'not-first:rounded-s-none not-first:border-s-0 not-last:rounded-e-none',
  vertical: 'not-first:rounded-t-none not-first:border-t-0 not-last:rounded-b-none',
} as const

export function ToggleGroup({
  items,
  label,
  orientation = 'horizontal',
  variant = 'default',
  size = 'default',
  spacing = 2,
  multiple = false,
  className,
  style,
  ...props
}: ToggleGroupProps) {
  const resolvedClass =
    typeof className === 'function'
      ? (state: Group.State) => cn(group, className(state))
      : cn(group, className)
  const resolvedStyle =
    typeof style === 'function'
      ? (state: Group.State) => ({ '--aku-toggle-spacing': spacing, ...style(state) }) as CSSProperties
      : ({ '--aku-toggle-spacing': spacing, ...style } as CSSProperties)

  return (
    <Group
      {...props}
      multiple={multiple}
      orientation={orientation}
      aria-label={label}
      data-akukui="glass"
      data-slot="toggle-group"
      data-orientation={orientation}
      data-variant={variant}
      data-joined={spacing === 0 ? 'true' : undefined}
      className={resolvedClass}
      style={resolvedStyle}
    >
      {items.map((item) => (
        <Toggle
          key={item.value}
          value={item.value}
          data-slot="toggle-group-item"
          data-size={size}
          data-variant={variant}
          disabled={item.disabled}
          className={cn(button, variants[variant], sizes[size], spacing === 0 && joined[orientation])}
        >
          {item.label}
        </Toggle>
      ))}
    </Group>
  )
}
