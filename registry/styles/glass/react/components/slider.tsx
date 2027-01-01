'use client'

import { Slider as SliderPrimitive } from '@base-ui/react/slider'
import { cn } from 'cn'

export type SliderProps = SliderPrimitive.Root.Props

const rootBase =
  'group/slider relative inline-flex w-full touch-none items-center align-middle select-none data-[orientation=vertical]:h-40 data-[orientation=vertical]:w-6 data-disabled:pointer-events-none data-disabled:opacity-50'
const controlBase =
  'relative flex min-h-6 w-full cursor-pointer items-center data-[orientation=vertical]:h-full data-[orientation=vertical]:justify-center'
const trackBase =
  'relative h-1.5 w-full overflow-hidden rounded-full bg-[var(--aku-secondary)] data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5'
const rangeBase =
  'block rounded-[inherit] bg-[var(--aku-primary)] data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full'
const thumbBase =
  'box-border size-4 rounded-full border border-[var(--aku-primary)] bg-white shadow-sm [transition:box-shadow_var(--aku-transition)] group-active/slider:shadow-[0_0_0_4px_color-mix(in_oklab,var(--aku-ring)_18%,transparent)] focus-visible:shadow-[0_0_0_4px_color-mix(in_oklab,var(--aku-ring)_18%,transparent)] has-[:focus-visible]:shadow-[0_0_0_4px_color-mix(in_oklab,var(--aku-ring)_18%,transparent)] motion-reduce:transition-none'

export function Slider({ className, defaultValue, value, min = 0, max = 100, ...props }: SliderProps) {
  const values = Array.isArray(value) ? value : Array.isArray(defaultValue) ? defaultValue : [min]
  const resolved =
    typeof className === 'function'
      ? (state: SliderPrimitive.Root.State) => cn(rootBase, className(state))
      : cn(rootBase, className)

  return (
    <SliderPrimitive.Root
      {...props}
      className={resolved}
      data-akukui="glass"
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      thumbAlignment="edge"
    >
      <SliderPrimitive.Control data-slot="slider-control" className={controlBase}>
        <SliderPrimitive.Track data-slot="slider-track" className={trackBase}>
          <SliderPrimitive.Indicator data-slot="slider-range" className={rangeBase} />
        </SliderPrimitive.Track>
        {values.map((_, index) => (
          <SliderPrimitive.Thumb key={index} data-slot="slider-thumb" className={thumbBase} />
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}
