<script lang="ts">
  import type { HTMLLabelAttributes } from 'svelte/elements'

  type Props = HTMLLabelAttributes

  let { class: className, children, ...props }: Props = $props()

  const base =
    'inline-flex items-center gap-2 text-sm leading-none font-medium text-[var(--aku-foreground)] select-none has-[:disabled,[data-disabled]]:cursor-not-allowed has-[:disabled,[data-disabled]]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50'
</script>

<label {...props} class={[base, className]} data-akukui="tactile" data-slot="label">
  {@render children?.()}
</label>
