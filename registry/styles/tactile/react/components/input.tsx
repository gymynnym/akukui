'use client'

import { Input as InputPrimitive } from '@base-ui/react/input'

export type InputProps = Omit<InputPrimitive.Props, 'size'> & {
  size?: 'sm' | 'default' | 'lg'
}

const base =
  'flex w-full min-w-0 rounded-[var(--aku-radius-md)] border border-[var(--aku-input)] bg-[var(--aku-input-bg)] text-[var(--aku-foreground)] shadow-[inset_0_1px_2px_var(--aku-well-shadow)] transition-[color,border-color,box-shadow] outline-none placeholder:text-[var(--aku-muted-foreground)] file:h-7 file:inline-flex file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-[var(--aku-foreground)] focus-visible:border-[var(--aku-ring)] focus-visible:ring-3 focus-visible:ring-[color-mix(in_oklab,var(--aku-ring)_50%,transparent)] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-[var(--aku-destructive)] aria-invalid:ring-3 aria-invalid:ring-[var(--aku-invalid-ring)] motion-reduce:transition-none'

const sizes = {
  sm: 'h-8 px-2.5 text-[0.8125rem]/[1.125rem]',
  default: 'h-9 px-2.5 py-1 text-base md:text-sm',
  lg: 'h-10 px-3 text-base',
} as const

export function Input({ size = 'default', className, ...props }: InputProps) {
  const classes = `${base} ${sizes[size]}`
  const resolved =
    typeof className === 'function'
      ? (state: InputPrimitive.State) => [classes, className(state)].filter(Boolean).join(' ')
      : [classes, className].filter(Boolean).join(' ')

  return (
    <InputPrimitive
      {...props}
      className={resolved}
      data-akukui="tactile"
      data-slot="input"
      data-size={size}
    />
  )
}
