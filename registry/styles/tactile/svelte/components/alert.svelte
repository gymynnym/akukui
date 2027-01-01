<script lang="ts">
  import type { SvelteHTMLElements } from 'svelte/elements'

  type Props = SvelteHTMLElements['div'] & {
    variant?: 'default' | 'destructive'
  }

  let { role = 'alert', variant = 'default', class: className, children, ...props }: Props = $props()

  const base =
    'relative grid w-full gap-0.5 rounded-[var(--aku-radius-lg)] border border-[var(--aku-border)] bg-[var(--aku-card)] px-4 py-3 text-left text-sm has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-2.5 [&>svg]:row-span-2 [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>:where(h2,h3,h4,h5)]:m-0 [&>:where(h2,h3,h4,h5)]:text-sm [&>:where(h2,h3,h4,h5)]:font-medium [&>p]:m-0'

  const variants = {
    default: 'text-[var(--aku-foreground)] [&>p]:text-[var(--aku-muted-foreground)]',
    destructive: 'text-[var(--aku-destructive)] [&>p]:text-[var(--aku-destructive)]/90',
  } as const
</script>

<div
  {...props}
  {role}
  class={[base, variants[variant], className]}
  data-akukui="tactile"
  data-slot="alert"
  data-variant={variant}
>
  {@render children?.()}
</div>
