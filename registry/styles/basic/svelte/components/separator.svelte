<script lang="ts">
  import type { SvelteHTMLElements } from 'svelte/elements'

  type Props = SvelteHTMLElements['div'] & {
    orientation?: 'horizontal' | 'vertical'
  }

  let { orientation = 'horizontal', role = 'separator', class: className, ...props }: Props = $props()

  const base =
    'shrink-0 bg-[var(--aku-border)] opacity-90 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch data-[orientation=vertical]:min-h-4'
</script>

<div
  {...props}
  {role}
  aria-orientation={role === 'separator' ? orientation : undefined}
  class={[base, className]}
  data-akukui="basic"
  data-slot="separator"
  data-orientation={orientation}
></div>
