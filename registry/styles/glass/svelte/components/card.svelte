<script lang="ts">
  import type { SvelteHTMLElements } from 'svelte/elements'

  type Props = SvelteHTMLElements['article'] & {
    size?: 'default' | 'sm'
  }

  let { size = 'default', class: className, children, ...props }: Props = $props()

  const base =
    'flex flex-col rounded-xl border bg-card/55 text-card-foreground shadow-sm backdrop-blur-xs [&>:where(h2,h3,h4)]:font-semibold [&>:where(h2,h3,h4)]:leading-none [&>p]:text-sm [&>p]:text-muted-foreground [&>:where(header,footer)]:flex [&>:where(header,footer)]:flex-wrap [&>:where(header,footer)]:items-center [&>:where(header,footer)]:gap-2 [&>:where(header,footer)]:text-xs [&>:where(header,footer)]:text-muted-foreground'
  const sizes = { default: 'gap-6 py-6 [&>*]:mx-6', sm: 'gap-4 py-4 [&>*]:mx-4' } as const
</script>

<article
  {...props}
  class={[base, sizes[size], className]}
  data-akukui="glass"
  data-slot="card"
  data-size={size}
>
  {@render children?.()}
</article>
