'use client'

import { Checkbox as CheckboxPrimitive } from '@base-ui/react/checkbox'

export type CheckboxProps = CheckboxPrimitive.Root.Props

const base =
  'relative inline-flex size-[calc(4.5*var(--aku-space))] shrink-0 cursor-pointer items-center justify-center m-0 p-0 box-border rounded-[var(--aku-radius-sm)] border border-[var(--aku-border)] bg-[var(--aku-background)] text-[var(--aku-primary-foreground)] [box-shadow:var(--aku-shadow)] touch-manipulation align-middle [transition:background-color_var(--aku-transition),border-color_var(--aku-transition)] data-checked:border-[var(--aku-primary)] data-checked:bg-[var(--aku-primary)] data-checked:text-[var(--aku-primary-foreground)] data-indeterminate:border-[var(--aku-primary)] data-indeterminate:bg-[var(--aku-primary)] data-indeterminate:text-[var(--aku-primary-foreground)] focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[var(--aku-ring)] aria-invalid:border-[var(--aku-destructive)] disabled:cursor-not-allowed disabled:opacity-50 data-disabled:cursor-not-allowed data-disabled:opacity-50 pointer-fine:hover:not-disabled:not-data-disabled:border-[var(--aku-foreground)] motion-reduce:transition-none'

export function Checkbox({ className, ...props }: CheckboxProps) {
  const resolved =
    typeof className === 'function'
      ? (state: CheckboxPrimitive.Root.State) => [base, className(state)].filter(Boolean).join(' ')
      : [base, className].filter(Boolean).join(' ')

  return (
    <CheckboxPrimitive.Root {...props} className={resolved} data-akukui="basic" data-slot="checkbox">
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
