<script lang="ts">
  import type { SvelteHTMLElements } from 'svelte/elements'

  type Props = SvelteHTMLElements['article'] & {
    size?: 'default' | 'sm'
  }

  let { size = 'default', class: className, children, ...props }: Props = $props()

  const base =
    'flex flex-col box-border min-w-0 wrap-anywhere text-[var(--aku-foreground)] bg-[var(--aku-background)] border border-[var(--aku-border)] rounded-[var(--aku-radius-lg)] font-[family-name:var(--aku-sans)] font-normal text-[0.875rem]/[1.6] [&>:where(h2,h3,h4,p)]:m-0 [&>:where(h2,h3,h4)]:font-[family-name:var(--aku-mono)] [&>:where(h2,h3,h4)]:font-medium [&>:where(h2,h3,h4)]:text-[length:var(--aku-heading)] [&>:where(h2,h3,h4)]:leading-[1.3] [&>:where(h2,h3,h4)]:tracking-[-0.025em] [&>p]:text-[var(--aku-muted-foreground)] [&>:where(header,footer)]:flex [&>:where(header,footer)]:items-center [&>:where(header,footer)]:flex-wrap [&>:where(header,footer)]:gap-[calc(2*var(--aku-space))] [&>:where(header,footer)]:font-[family-name:var(--aku-mono)] [&>:where(header,footer)]:font-normal [&>:where(header,footer)]:text-[0.75rem]/[1.5] [&>:where(header,footer)]:text-[var(--aku-muted-foreground)] [&_a]:text-inherit [&_a]:underline-offset-[0.25em]'

  const sizes = {
    default: 'gap-[calc(4*var(--aku-space))] p-[calc(6*var(--aku-space))]',
    sm: 'gap-[calc(2*var(--aku-space))] p-[calc(4*var(--aku-space))]',
  } as const
</script>

<article
  {...props}
  class={[base, sizes[size], className]}
  data-akukui="basic"
  data-slot="card"
  data-size={size}
>
  {@render children?.()}
</article>
