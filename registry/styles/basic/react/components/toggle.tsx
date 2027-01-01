'use client'

import { Toggle as TogglePrimitive } from '@base-ui/react/toggle'

export type ToggleVariant = 'default' | 'outline'
export type ToggleSize = 'sm' | 'default' | 'lg'

export type ToggleProps = TogglePrimitive.Props & {
  variant?: ToggleVariant
  size?: ToggleSize
}

const base =
  'box-border inline-flex cursor-pointer items-center justify-center gap-2 rounded-[var(--aku-radius-md)] border bg-transparent font-[family-name:var(--aku-sans)] font-medium whitespace-nowrap text-[var(--aku-foreground)] [transition:background-color_var(--aku-transition),color_var(--aku-transition)] not-aria-pressed:hover:bg-[var(--aku-muted)] focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aku-ring)] disabled:pointer-events-none disabled:opacity-50 aria-pressed:bg-[var(--aku-primary)] aria-pressed:text-[var(--aku-primary-foreground)] data-disabled:pointer-events-none data-disabled:opacity-50 motion-reduce:transition-none'

const variants: Record<ToggleVariant, string> = {
  default: 'border-transparent',
  outline: 'border-[var(--aku-border)]',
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
  const classes = `${base} ${variants[variant]} ${sizes[size]}`
  const resolved =
    typeof className === 'function'
      ? (state: TogglePrimitive.State) => [classes, className(state)].filter(Boolean).join(' ')
      : [classes, className].filter(Boolean).join(' ')

  return (
    <TogglePrimitive
      {...props}
      className={resolved}
      data-akukui="basic"
      data-slot="toggle"
      data-variant={variant}
      data-size={size}
    >
      {children}
    </TogglePrimitive>
  )
}
