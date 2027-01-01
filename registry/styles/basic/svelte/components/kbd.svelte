<script lang="ts">
  import type { SvelteHTMLElements } from 'svelte/elements'

  type Props = SvelteHTMLElements['kbd']

  let { class: className, children, ...props }: Props = $props()

  const base =
    'inline-flex items-center justify-center gap-[var(--aku-space)] min-w-[calc(5*var(--aku-space))] h-[calc(5*var(--aku-space))] px-[calc(1.5*var(--aku-space))] box-border rounded-[var(--aku-radius-sm)] bg-[var(--aku-muted)] text-[var(--aku-muted-foreground)] font-[family-name:var(--aku-sans)] font-normal text-[0.6875rem]/[1] select-none'
</script>

<kbd {...props} class={[base, className]} data-akukui="basic" data-slot="kbd">{@render children?.()}</kbd>
