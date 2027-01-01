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
    'relative h-2 w-full overflow-hidden rounded-full bg-[var(--aku-muted)] [background-image:linear-gradient(to_bottom,var(--aku-button-shade),transparent_70%)] shadow-[inset_0_1px_2px_var(--aku-press-well),0_1px_0_var(--aku-surface-highlight)]'
  const indicatorBase =
    'h-full in-data-[status=indeterminate]:w-2/5 motion-safe:in-data-[status=indeterminate]:animate-[aku-tactile-progress-indeterminate_1.4s_var(--aku-ease-in-out)_infinite] rounded-full bg-[var(--aku-primary)] [background-image:linear-gradient(to_bottom,color-mix(in_oklab,var(--aku-primary-foreground)_22%,transparent),transparent_60%),linear-gradient(to_bottom,transparent_50%,rgb(0_0_0/0.1))] shadow-[inset_0_1px_0_color-mix(in_oklab,var(--aku-primary-foreground)_28%,transparent),inset_0_-1px_0_rgb(0_0_0/0.12)] transition-[width] duration-200 ease-[var(--aku-ease-out)] motion-reduce:transition-none'
</script>

<div
  {...props}
  role="progressbar"
  aria-valuemin={min}
  aria-valuemax={max}
  aria-valuenow={value ?? undefined}
  class={['block w-full', className]}
  data-akukui="tactile"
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
