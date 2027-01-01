<script lang="ts">
  import type { HTMLLabelAttributes } from 'svelte/elements'

  type Props = HTMLLabelAttributes

  let { class: className, children, ...props }: Props = $props()

  const base =
    'inline-flex items-center gap-[calc(2*var(--aku-space))] text-[var(--aku-foreground)] font-[family-name:var(--aku-sans)] font-medium text-[0.875rem]/[1.4] tracking-[-0.01em] select-none has-[:disabled,[data-disabled]]:cursor-not-allowed has-[:disabled,[data-disabled]]:opacity-50'
</script>

<label {...props} class={[base, className]} data-akukui="basic" data-slot="label">
  {@render children?.()}
</label>
