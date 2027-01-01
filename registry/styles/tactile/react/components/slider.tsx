'use client'

import { Slider as SliderPrimitive } from '@base-ui/react/slider'

export type SliderProps = SliderPrimitive.Root.Props

const rootBase =
  'data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full [--glide:0s] hover:[--glide:240ms_var(--aku-ease-out)] focus-within:[--glide:240ms_var(--aku-ease-out)] data-dragging:[--glide:120ms_var(--aku-ease-out)]'
const controlBase =
  'relative flex w-full touch-none items-center select-none data-disabled:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-40 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col'
const trackBase =
  'relative grow overflow-hidden rounded-full bg-[var(--aku-muted)] [background-image:linear-gradient(to_bottom,var(--aku-button-shade),transparent_70%)] shadow-[inset_0_1px_2px_var(--aku-press-well),0_1px_0_var(--aku-surface-highlight)] select-none data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5'
const rangeBase =
  'bg-[var(--aku-primary)] [background-image:linear-gradient(to_bottom,color-mix(in_oklab,var(--aku-primary-foreground)_22%,transparent),transparent_60%),linear-gradient(to_bottom,transparent_50%,rgb(0_0_0/0.1))] shadow-[inset_0_1px_0_color-mix(in_oklab,var(--aku-primary-foreground)_28%,transparent),inset_0_-1px_0_rgb(0_0_0/0.12)] select-none data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full motion-safe:[transition:width_var(--glide),height_var(--glide),inset-inline-start_var(--glide),bottom_var(--glide)]'
const thumbBase =
  'block size-4 shrink-0 cursor-pointer rounded-full border border-[color-mix(in_oklab,var(--aku-primary)_78%,black)] bg-white [background-image:linear-gradient(to_bottom,transparent_40%,var(--aku-button-shade))] shadow-[inset_0_1px_0_var(--aku-button-highlight),0_1px_1px_var(--aku-surface-near),0_2px_4px_var(--aku-surface-far)] select-none has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-[color-mix(in_oklab,var(--aku-ring)_50%,transparent)] focus-visible:ring-4 focus-visible:ring-[color-mix(in_oklab,var(--aku-ring)_50%,transparent)] focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50 [--press:320ms_var(--aku-press-spring)] motion-safe:[transition:inset-inline-start_var(--glide),bottom_var(--glide),scale_var(--press),box-shadow_150ms_ease,border-color_150ms_ease] motion-safe:not-data-disabled:[&:is(:active,[data-dragging])]:scale-[0.88] [&:is(:active,[data-dragging])]:[--press:80ms_var(--aku-ease-out)]'

export function Slider({ className, defaultValue, value, min = 0, max = 100, ...props }: SliderProps) {
  const values = Array.isArray(value) ? value : Array.isArray(defaultValue) ? defaultValue : [min]
  const resolved =
    typeof className === 'function'
      ? (state: SliderPrimitive.Root.State) => [rootBase, className(state)].filter(Boolean).join(' ')
      : [rootBase, className].filter(Boolean).join(' ')

  return (
    <SliderPrimitive.Root
      {...props}
      className={resolved}
      data-akukui="tactile"
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      thumbAlignment="edge"
    >
      <SliderPrimitive.Control className={controlBase}>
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
