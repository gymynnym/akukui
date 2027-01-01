<script lang="ts">
  import type { SvelteHTMLElements } from 'svelte/elements'

  type Props = SvelteHTMLElements['div']

  let { 'aria-hidden': ariaHidden = true, class: className, ...props }: Props = $props()
  const base =
    'block animate-pulse rounded-[var(--aku-radius-lg)] bg-[var(--aku-muted)] motion-reduce:animate-none'
</script>

<div
  {...props}
  aria-hidden={ariaHidden}
  class={[base, className]}
  data-akukui="basic"
  data-slot="skeleton"
></div>
