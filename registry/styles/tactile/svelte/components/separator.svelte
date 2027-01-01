<script lang="ts">
  import type { SvelteHTMLElements } from 'svelte/elements'

  type Props = SvelteHTMLElements['div'] & {
    orientation?: 'horizontal' | 'vertical'
  }

  let { orientation = 'horizontal', role = 'separator', class: className, ...props }: Props = $props()

  const base =
    'shrink-0 bg-[var(--aku-border)] data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch'
</script>

<div
  {...props}
  {role}
  aria-orientation={role === 'separator' ? orientation : undefined}
  class={[base, className]}
  data-akukui="tactile"
  data-slot="separator"
  data-orientation={orientation}
></div>
