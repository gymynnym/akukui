'use client'

import { Progress as ProgressPrimitive } from '@base-ui/react/progress'

export type ProgressProps = Omit<ProgressPrimitive.Root.Props, 'value'> & {
  value?: number | null
}

const rootBase = 'block w-full'
const trackBase =
  'relative h-2 w-full overflow-hidden rounded-full bg-[var(--aku-muted)] [background-image:linear-gradient(to_bottom,var(--aku-button-shade),transparent_70%)] shadow-[inset_0_1px_2px_var(--aku-press-well),0_1px_0_var(--aku-surface-highlight)]'
const indicatorBase =
  'h-full data-indeterminate:w-2/5 motion-safe:data-indeterminate:animate-[aku-tactile-progress-indeterminate_1.4s_var(--aku-ease-in-out)_infinite] rounded-full bg-[var(--aku-primary)] [background-image:linear-gradient(to_bottom,color-mix(in_oklab,var(--aku-primary-foreground)_22%,transparent),transparent_60%),linear-gradient(to_bottom,transparent_50%,rgb(0_0_0/0.1))] shadow-[inset_0_1px_0_color-mix(in_oklab,var(--aku-primary-foreground)_28%,transparent),inset_0_-1px_0_rgb(0_0_0/0.12)] transition-[width] duration-200 ease-[var(--aku-ease-out)] motion-reduce:transition-none'

export function Progress({ value = 0, min = 0, max = 100, className, ...props }: ProgressProps) {
  const resolved =
    typeof className === 'function'
      ? (state: ProgressPrimitive.Root.State) => [rootBase, className(state)].filter(Boolean).join(' ')
      : [rootBase, className].filter(Boolean).join(' ')

  return (
    <ProgressPrimitive.Root
      {...props}
      value={value}
      min={min}
      max={max}
      className={resolved}
      data-akukui="tactile"
      data-slot="progress"
    >
      <ProgressPrimitive.Track data-slot="progress-track" className={trackBase}>
        <ProgressPrimitive.Indicator data-slot="progress-indicator" className={indicatorBase} />
      </ProgressPrimitive.Track>
    </ProgressPrimitive.Root>
  )
}
