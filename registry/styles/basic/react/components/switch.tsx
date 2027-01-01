'use client'

import { Switch as SwitchPrimitive } from '@base-ui/react/switch'

export type SwitchProps = SwitchPrimitive.Root.Props & {
  size?: 'sm' | 'default'
}

const rootBase =
  'm-0 box-border inline-flex shrink-0 cursor-pointer touch-manipulation items-center rounded-full border-0 bg-[color-mix(in_srgb,var(--aku-foreground)_18%,var(--aku-background))] p-[2px] align-middle [transition:background-color_150ms_ease] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aku-ring)] disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:shadow-[0_0_0_1px_var(--aku-destructive)] data-checked:bg-[var(--aku-primary)] data-disabled:cursor-not-allowed data-disabled:opacity-50 motion-reduce:transition-none'

const rootSizes = {
  default: 'h-5 w-9',
  sm: 'h-4 w-7',
} as const

const thumbBase =
  'block translate-x-0 rounded-full bg-[var(--aku-background)] shadow-[0_1px_2px_rgb(0_0_0/15%)] [transition:translate_150ms_cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none'

const thumbSizes = {
  default: 'size-4 data-checked:translate-x-4 rtl:data-checked:-translate-x-4',
  sm: 'size-3 data-checked:translate-x-3 rtl:data-checked:-translate-x-3',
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
      data-akukui="basic"
      data-slot="switch"
      data-size={size}
    >
      <SwitchPrimitive.Thumb data-slot="switch-thumb" className={`${thumbBase} ${thumbSizes[size]}`} />
    </SwitchPrimitive.Root>
  )
}
