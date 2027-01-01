<script lang="ts">
  import type { SvelteHTMLElements } from 'svelte/elements'

  type Props = SvelteHTMLElements['div']

  let { 'aria-hidden': ariaHidden = true, class: className, ...props }: Props = $props()
  const base = 'animate-pulse rounded-md bg-accent motion-reduce:animate-none'
</script>

<div
  {...props}
  aria-hidden={ariaHidden}
  class={[base, className]}
  data-akukui="glass"
  data-slot="skeleton"
></div>
