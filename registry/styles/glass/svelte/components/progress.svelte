<script lang="ts">
  import type { SvelteHTMLElements } from 'svelte/elements'

  type Props = SvelteHTMLElements['div'] & {
    value?: number | null
    min?: number
    max?: number
  }

  let { value = 0, min = 0, max = 100, class: className, ...props }: Props = $props()
  let percent = $derived(
    value == null || max <= min ? null : Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100)),
  )
  let status = $derived(percent === null ? 'indeterminate' : percent >= 100 ? 'complete' : 'progressing')

  const trackBase =
    'relative h-[calc(1.5*var(--aku-space))] w-full overflow-hidden rounded-full bg-[var(--aku-secondary)]'
  const indicatorBase =
    'h-full rounded-[inherit] bg-[var(--aku-primary)] transition-[width] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] in-data-[status=indeterminate]:w-2/5 motion-safe:in-data-[status=indeterminate]:animate-[aku-glass-progress-indeterminate_1.4s_ease-in-out_infinite] motion-reduce:transition-none motion-reduce:animate-none'
</script>

<div
  {...props}
  role="progressbar"
  aria-valuemin={min}
  aria-valuemax={max}
  aria-valuenow={value ?? undefined}
  class={['block w-full', className]}
  data-akukui="glass"
  data-slot="progress"
  data-status={status}
>
  <div data-slot="progress-track" class={trackBase}>
    <div
      data-slot="progress-indicator"
      class={indicatorBase}
      style={percent === null ? undefined : `width: ${percent}%`}
    ></div>
  </div>
</div>
