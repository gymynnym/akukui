'use client'

import { Checkbox as CheckboxPrimitive } from '@base-ui/react/checkbox'
import { cn } from 'cn'

export type CheckboxProps = CheckboxPrimitive.Root.Props

const base =
  'relative inline-flex size-[calc(4.5*var(--aku-space))] shrink-0 cursor-pointer items-center justify-center m-0 p-0 box-border rounded-[var(--aku-radius-sm)] border border-[var(--aku-input)] bg-background/40 backdrop-blur-xs dark:bg-input/25 text-[var(--aku-primary-foreground)] shadow-xs outline-none touch-manipulation align-middle transition-[color,box-shadow,background-color,border-color] data-checked:border-[var(--aku-primary)] data-checked:bg-[var(--aku-primary)]/80 data-checked:text-[var(--aku-primary-foreground)] data-indeterminate:border-[var(--aku-primary)] data-indeterminate:bg-[var(--aku-primary)]/80 data-indeterminate:text-[var(--aku-primary-foreground)] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 disabled:cursor-not-allowed disabled:opacity-50 data-disabled:cursor-not-allowed data-disabled:opacity-50 motion-reduce:transition-none'

export function Checkbox({ className, ...props }: CheckboxProps) {
  const resolved =
    typeof className === 'function'
      ? (state: CheckboxPrimitive.Root.State) => cn(base, className(state))
      : cn(base, className)

  return (
    <CheckboxPrimitive.Root {...props} className={resolved} data-akukui="glass" data-slot="checkbox">
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="inline-flex size-3 items-center justify-center [&_svg]:size-full"
      >
        <svg viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path
            d={props.indeterminate ? 'M2.5 6H9.5' : 'M2.5 6.25L5 8.75L9.5 3.5'}
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}
