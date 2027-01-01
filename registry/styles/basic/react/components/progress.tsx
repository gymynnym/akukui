'use client'

import { Progress as ProgressPrimitive } from '@base-ui/react/progress'

export type ProgressProps = Omit<ProgressPrimitive.Root.Props, 'value'> & {
  value?: number | null
}

const rootBase = 'block w-full'
const trackBase =
  'relative h-[calc(1.5*var(--aku-space))] w-full overflow-hidden rounded-full bg-[var(--aku-muted)]'
const indicatorBase =
  'h-full rounded-[inherit] bg-[var(--aku-primary)] transition-[width] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] data-indeterminate:w-2/5 in-data-[status=indeterminate]:w-2/5 motion-safe:data-indeterminate:animate-[aku-progress-indeterminate_1.4s_ease-in-out_infinite] motion-safe:in-data-[status=indeterminate]:animate-[aku-progress-indeterminate_1.4s_ease-in-out_infinite] motion-reduce:transition-none motion-reduce:animate-none'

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
      data-akukui="basic"
      data-slot="progress"
    >
      <ProgressPrimitive.Track data-slot="progress-track" className={trackBase}>
        <ProgressPrimitive.Indicator data-slot="progress-indicator" className={indicatorBase} />
      </ProgressPrimitive.Track>
    </ProgressPrimitive.Root>
  )
}
