'use client'

import { Input as InputPrimitive } from '@base-ui/react/input'

export type InputProps = Omit<InputPrimitive.Props, 'size'> & {
  size?: 'sm' | 'default' | 'lg'
}

const base =
  'flex w-full min-w-0 py-[var(--aku-space)] box-border rounded-[var(--aku-radius-lg)] border border-[var(--aku-border)] bg-[var(--aku-background)] text-[var(--aku-foreground)] [font-family:var(--aku-sans)] font-normal leading-[1.4] [box-shadow:var(--aku-shadow)] [transition:border-color_var(--aku-transition),background-color_var(--aku-transition)] placeholder:text-[var(--aku-muted-foreground)] file:me-[calc(3*var(--aku-space))] file:p-0 file:border-0 file:bg-transparent file:text-[var(--aku-foreground)] file:[font-family:var(--aku-sans)] file:font-medium file:text-[0.8125rem]/[1.4] file:cursor-pointer focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[var(--aku-ring)] focus-visible:border-[var(--aku-foreground)] aria-invalid:border-[var(--aku-destructive)] disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-[var(--aku-muted)] motion-reduce:transition-none'

const sizes = {
  sm: 'h-[calc(8*var(--aku-space))] px-[calc(2.5*var(--aku-space))] text-[0.8125rem]',
  default: 'h-[calc(10*var(--aku-space))] px-[calc(3*var(--aku-space))] text-[0.875rem]',
  lg: 'h-[calc(12*var(--aku-space))] px-[calc(4*var(--aku-space))] [font-size:var(--aku-body)]',
} as const

export function Input({ size = 'default', className, ...props }: InputProps) {
  const classes = `${base} ${sizes[size]}`
  const resolved =
    typeof className === 'function'
      ? (state: InputPrimitive.State) => [classes, className(state)].filter(Boolean).join(' ')
      : [classes, className].filter(Boolean).join(' ')

  return (
    <InputPrimitive {...props} className={resolved} data-akukui="basic" data-slot="input" data-size={size} />
  )
}
