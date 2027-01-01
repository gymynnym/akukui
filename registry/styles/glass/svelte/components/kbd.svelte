<script lang="ts">
  import type { SvelteHTMLElements } from 'svelte/elements'

  type Props = SvelteHTMLElements['kbd']

  let { class: className, children, ...props }: Props = $props()

  const base =
    "pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-sm bg-muted/60 px-1 font-sans text-xs font-medium text-muted-foreground backdrop-blur-xs select-none [&_svg:not([class*='size-'])]:size-3 [[data-slot=tooltip-content]_&]:bg-background/20 [[data-slot=tooltip-content]_&]:text-background [[data-slot=tooltip-content]_&]:backdrop-blur-xs dark:[[data-slot=tooltip-content]_&]:bg-background/10"
</script>

<kbd {...props} class={[base, className]} data-akukui="glass" data-slot="kbd">{@render children?.()}</kbd>
