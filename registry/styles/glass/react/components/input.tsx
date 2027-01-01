'use client'

import { Input as InputPrimitive } from '@base-ui/react/input'
import { cn } from 'cn'

export type InputProps = Omit<InputPrimitive.Props, 'size'> & {
  size?: 'sm' | 'default' | 'lg'
}

const base =
  'h-9 w-full min-w-0 rounded-md border border-input bg-background/40 px-3 py-1 text-base shadow-xs backdrop-blur-xs transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm dark:bg-input/25 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40'

const sizes = {
  sm: 'h-8 px-2.5',
  default: '',
  lg: 'h-10 px-3.5',
} as const

export function Input({ className, type, size = 'default', ...props }: InputProps) {
  const classes = cn(base, sizes[size])
  const resolved =
    typeof className === 'function'
      ? (state: InputPrimitive.State) => cn(classes, className(state))
      : cn(classes, className)

  return (
    <InputPrimitive
      type={type}
      data-size={size}
      data-akukui="glass"
      data-slot="input"
      className={resolved}
      {...props}
    />
  )
}
