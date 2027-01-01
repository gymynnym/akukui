'use client'

import { Toggle as TogglePrimitive } from '@base-ui/react/toggle'
import { cn } from 'cn'

export type ToggleVariant = 'default' | 'outline'
export type ToggleSize = 'sm' | 'default' | 'lg'

export type ToggleProps = TogglePrimitive.Props & {
  variant?: ToggleVariant
  size?: ToggleSize
}

const base =
  'box-border inline-flex cursor-pointer items-center justify-center gap-2 rounded-[var(--aku-radius-md)] border bg-transparent font-[family-name:var(--aku-sans)] font-medium whitespace-nowrap text-[var(--aku-foreground)] outline-none transition-[color,box-shadow,background-color] not-aria-pressed:hover:bg-[var(--aku-accent)] focus-visible:z-1 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-pressed:bg-[var(--aku-accent)] aria-pressed:text-[var(--aku-foreground)] data-disabled:pointer-events-none data-disabled:opacity-50 motion-reduce:transition-none'

const variants: Record<ToggleVariant, string> = {
  default: 'border-transparent',
  outline:
    'border-[var(--aku-border)] bg-background/45 shadow-xs backdrop-blur-xs dark:border-input dark:bg-input/25 dark:not-aria-pressed:hover:bg-input/45',
}

const sizes: Record<ToggleSize, string> = {
  sm: 'h-8 min-w-8 px-2 text-[0.8125rem]/none',
  default: 'h-9 min-w-9 px-3 text-sm/none',
  lg: 'h-10 min-w-10 px-4 text-sm/none',
}

export function Toggle({
  variant = 'default',
  size = 'default',
  className,
  children,
  ...props
}: ToggleProps) {
  const classes = cn(base, variants[variant], sizes[size])
  const resolved =
    typeof className === 'function'
      ? (state: TogglePrimitive.State) => cn(classes, className(state))
      : cn(classes, className)

  return (
    <TogglePrimitive
      {...props}
      className={resolved}
      data-akukui="glass"
      data-slot="toggle"
      data-variant={variant}
      data-size={size}
    >
      {children}
    </TogglePrimitive>
  )
}
