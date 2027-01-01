'use client'

import { Checkbox as CheckboxPrimitive } from '@base-ui/react/checkbox'

export type CheckboxProps = CheckboxPrimitive.Root.Props

const base =
  'after:absolute after:-inset-x-3 after:-inset-y-2 peer relative inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-[color-mix(in_oklab,var(--aku-border),var(--aku-foreground)_14%)] bg-[var(--aku-input-bg)] text-[var(--aku-primary-foreground)] [background-image:linear-gradient(to_bottom,var(--aku-button-shade),transparent_70%)] shadow-[inset_0_1px_2px_var(--aku-press-well),inset_0_-1px_0_transparent,0_1px_0_var(--aku-surface-highlight)] outline-none touch-manipulation [transition:scale_280ms_var(--aku-press-spring),box-shadow_200ms_var(--aku-ease-out),background-color_150ms_ease,border-color_150ms_ease] focus-visible:border-[var(--aku-ring)] focus-visible:ring-3 focus-visible:ring-[color-mix(in_oklab,var(--aku-ring)_50%,transparent)] motion-safe:active:not-data-disabled:not-data-readonly:scale-[0.88] active:duration-[80ms] active:ease-[var(--aku-ease-out)] aria-invalid:border-[var(--aku-destructive)] aria-invalid:ring-3 aria-invalid:ring-[var(--aku-invalid-ring)] data-disabled:cursor-not-allowed data-disabled:opacity-50 data-checked:border-[color-mix(in_oklab,var(--aku-primary)_78%,black)] data-checked:bg-[var(--aku-primary)] data-checked:[background-image:radial-gradient(120%_80%_at_50%_0%,color-mix(in_oklab,var(--aku-primary-foreground)_24%,transparent),transparent_70%),linear-gradient(to_bottom,transparent_50%,rgb(0_0_0/0.08))] data-checked:shadow-[inset_0_1px_0_color-mix(in_oklab,var(--aku-primary-foreground)_30%,transparent),inset_0_-1px_1px_rgb(0_0_0/0.14),0_1px_2px_color-mix(in_oklab,var(--aku-primary)_35%,transparent)] data-indeterminate:border-[color-mix(in_oklab,var(--aku-primary)_78%,black)] data-indeterminate:bg-[var(--aku-primary)] motion-reduce:transition-none'

export function Checkbox({ className, ...props }: CheckboxProps) {
  const resolved =
    typeof className === 'function'
      ? (state: CheckboxPrimitive.Root.State) => [base, className(state)].filter(Boolean).join(' ')
      : [base, className].filter(Boolean).join(' ')

  return (
    <CheckboxPrimitive.Root {...props} className={resolved} data-akukui="tactile" data-slot="checkbox">
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current [&>svg]:size-3.5 motion-safe:[transition:scale_320ms_var(--aku-press-spring),opacity_120ms_var(--aku-ease-out)] motion-safe:data-starting-style:scale-60 data-starting-style:opacity-0 motion-safe:data-ending-style:scale-50 data-ending-style:opacity-0 motion-safe:data-ending-style:[transition:scale_140ms_var(--aku-ease-out),opacity_120ms_var(--aku-ease-out)] [&_path]:[stroke-dasharray:24] motion-safe:[&_path]:[transition:stroke-dashoffset_220ms_var(--aku-ease-in-out)_40ms] motion-safe:data-starting-style:[&_path]:[stroke-dashoffset:-24]"
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d={props.indeterminate ? 'M5 12H19' : 'M4 12l5 5L20 6'}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}
