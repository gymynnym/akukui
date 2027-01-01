<script lang="ts">
  import type { HTMLLabelAttributes } from 'svelte/elements'

  type Props = HTMLLabelAttributes

  let { class: className, children, ...props }: Props = $props()

  const base =
    'flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50'
</script>

<label {...props} class={[base, className]} data-akukui="glass" data-slot="label">
  {@render children?.()}
</label>
