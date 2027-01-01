'use client'

import { Switch as SwitchPrimitive } from '@base-ui/react/switch'

export type SwitchProps = SwitchPrimitive.Root.Props & {
  size?: 'sm' | 'default'
}

const rootBase =
  'after:absolute after:-inset-x-3 after:-inset-y-2 peer group/switch relative inline-flex shrink-0 cursor-pointer items-center rounded-full border border-[color-mix(in_oklab,var(--aku-border),var(--aku-foreground)_8%)] bg-[var(--aku-switch-track)] [background-image:linear-gradient(to_bottom,var(--aku-button-shade),transparent_70%)] shadow-[inset_0_1px_2px_var(--aku-press-well)] transition-[background-color,border-color,box-shadow] outline-none touch-manipulation focus-visible:border-[var(--aku-ring)] focus-visible:ring-3 focus-visible:ring-[color-mix(in_oklab,var(--aku-ring)_50%,transparent)] aria-invalid:border-[var(--aku-destructive)] aria-invalid:ring-3 aria-invalid:ring-[var(--aku-invalid-ring)] data-checked:border-[color-mix(in_oklab,var(--aku-primary)_78%,black)] data-checked:bg-[var(--aku-primary)] data-checked:[background-image:linear-gradient(to_bottom,rgb(0_0_0/0.12),transparent_70%)] data-checked:shadow-[inset_0_1px_2px_rgb(0_0_0/0.22)] data-disabled:cursor-not-allowed data-disabled:opacity-50 motion-reduce:transition-none'

const rootSizes = {
  default: 'h-[18.4px] w-8',
  sm: 'h-3.5 w-6',
} as const

const thumbBase =
  'pointer-events-none block rounded-full bg-[var(--aku-switch-thumb)] [background-image:linear-gradient(to_bottom,transparent_40%,var(--aku-button-shade))] shadow-[inset_0_1px_0_var(--aku-button-highlight),0_0_0_0.5px_var(--aku-surface-outline),0_1px_1px_var(--aku-surface-near),0_2px_4px_var(--aku-surface-far)] [transition:translate_320ms_var(--aku-press-spring),scale_120ms_var(--aku-ease-out),background-color_150ms_ease] motion-safe:group-active/switch:not-group-data-disabled/switch:scale-90 data-checked:bg-[var(--aku-primary-foreground)] motion-reduce:transition-none'

const thumbSizes = {
  default:
    'size-4 data-checked:translate-x-[calc(100%-2px)] rtl:data-checked:-translate-x-[calc(100%-2px)] data-unchecked:translate-x-0',
  sm: 'size-3 data-checked:translate-x-[calc(100%-2px)] rtl:data-checked:-translate-x-[calc(100%-2px)] data-unchecked:translate-x-0',
} as const

export function Switch({ size = 'default', className, ...props }: SwitchProps) {
  const classes = `${rootBase} ${rootSizes[size]}`
  const resolved =
    typeof className === 'function'
      ? (state: SwitchPrimitive.Root.State) => [classes, className(state)].filter(Boolean).join(' ')
      : [classes, className].filter(Boolean).join(' ')

  return (
    <SwitchPrimitive.Root
      {...props}
      className={resolved}
      data-akukui="tactile"
      data-slot="switch"
      data-size={size}
    >
      <SwitchPrimitive.Thumb data-slot="switch-thumb" className={`${thumbBase} ${thumbSizes[size]}`} />
    </SwitchPrimitive.Root>
  )
}
