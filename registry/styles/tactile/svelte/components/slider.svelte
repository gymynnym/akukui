<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements'
  type Props = Omit<HTMLInputAttributes, 'type' | 'value'> & { value?: number }
  let {
    min = 0,
    max = 100,
    value = $bindable((Number(min) + Number(max)) / 2),
    class: className,
    ...props
  }: Props = $props()
  let percent = $derived(
    Math.max(0, Math.min(100, ((value - Number(min)) / (Number(max) - Number(min) || 1)) * 100)),
  )
  const track =
    'pointer-events-none absolute -inset-x-2 h-1.5 overflow-hidden rounded-full bg-[var(--aku-muted)] [background-image:linear-gradient(to_bottom,var(--aku-button-shade),transparent_70%)] shadow-[inset_0_1px_2px_var(--aku-press-well),0_1px_0_var(--aku-surface-highlight)]'
  const range =
    'block h-full bg-[var(--aku-primary)] [background-image:linear-gradient(to_bottom,color-mix(in_oklab,var(--aku-primary-foreground)_22%,transparent),transparent_60%),linear-gradient(to_bottom,transparent_50%,rgb(0_0_0/0.1))] shadow-[inset_0_1px_0_color-mix(in_oklab,var(--aku-primary-foreground)_28%,transparent),inset_0_-1px_0_rgb(0_0_0/0.12)] [width:var(--aku-slider-fill)] motion-safe:transition-[width] duration-120 ease-[var(--aku-ease-out)]'
  const thumb =
    'absolute start-[var(--aku-slider-fill)] -translate-x-1/2 rtl:translate-x-1/2 block size-4 shrink-0 cursor-pointer rounded-full border border-[color-mix(in_oklab,var(--aku-primary)_78%,black)] bg-white [background-image:linear-gradient(to_bottom,transparent_40%,var(--aku-button-shade))] shadow-[inset_0_1px_0_var(--aku-button-highlight),0_1px_1px_var(--aku-surface-near),0_2px_4px_var(--aku-surface-far)] motion-safe:[transition:inset-inline-start_120ms_var(--aku-ease-out),scale_320ms_var(--aku-press-spring)]'
</script>

<span
  data-akukui="tactile"
  data-slot="slider"
  class={['relative flex h-5 w-full items-center', className]}
  style={'--aku-slider-fill:' + percent + '%'}
>
  <input
    {...props}
    type="range"
    {min}
    {max}
    bind:value
    class="peer absolute inset-0 z-10 m-0 size-full cursor-pointer appearance-none opacity-0 disabled:cursor-not-allowed [&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:appearance-none [&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:border-0"
  />
  <span
    aria-hidden="true"
    class="pointer-events-none relative mx-2 flex h-full grow items-center peer-disabled:opacity-50 peer-focus-visible:[&>[data-slot=slider-thumb]]:ring-4 peer-focus-visible:[&>[data-slot=slider-thumb]]:ring-[var(--aku-ring)]/50 motion-safe:peer-enabled:peer-active:[&>[data-slot=slider-thumb]]:scale-[0.88]"
  >
    <span data-slot="slider-track" class={track}><span data-slot="slider-range" class={range}></span></span>
    <span data-slot="slider-thumb" class={thumb}></span>
  </span>
</span>
