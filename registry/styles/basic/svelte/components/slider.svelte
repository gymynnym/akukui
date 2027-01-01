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
  const root =
    'group/slider relative inline-flex w-full touch-none items-center align-middle select-none has-[>input:disabled]:pointer-events-none has-[>input:disabled]:opacity-50'
  const input =
    'peer absolute inset-0 m-0 size-full cursor-pointer appearance-none opacity-0 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:border-0'
  const control =
    'pointer-events-none relative mx-2 flex min-h-6 w-full items-center peer-focus-visible:[&_[data-slot=slider-thumb]]:shadow-[0_0_0_4px_color-mix(in_oklab,var(--aku-ring)_18%,transparent)] group-active/slider:[&_[data-slot=slider-thumb]]:shadow-[0_0_0_4px_color-mix(in_oklab,var(--aku-ring)_18%,transparent)]'
  const track = 'relative h-1.5 w-full overflow-hidden rounded-full bg-[var(--aku-muted)]'
  const range = 'block h-full w-[var(--aku-slider-fill)] rounded-[inherit] bg-[var(--aku-primary)]'
  const thumb =
    'absolute start-[var(--aku-slider-fill)] box-border size-4 -translate-x-1/2 rounded-full border border-[var(--aku-primary)] bg-[var(--aku-background)] [transition:box-shadow_var(--aku-transition)] rtl:translate-x-1/2 motion-reduce:transition-none'
</script>

<span
  data-akukui="basic"
  data-slot="slider"
  class={[root, className]}
  style={'--aku-slider-fill:' + percent + '%'}
>
  <input {...props} type="range" {min} {max} bind:value class={input} />
  <span aria-hidden="true" data-slot="slider-control" class={control}>
    <span data-slot="slider-track" class={track}><span data-slot="slider-range" class={range}></span></span>
    <span data-slot="slider-thumb" class={thumb}></span>
  </span>
</span>
