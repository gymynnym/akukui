<script lang="ts">
  import type { SvelteHTMLElements } from 'svelte/elements'

  type BadgeVariant = 'default' | 'secondary' | 'outline' | 'destructive' | 'ghost' | 'link'

  type Props = SvelteHTMLElements['span'] & {
    variant?: BadgeVariant
  }

  let { variant = 'default', class: className, children, ...props }: Props = $props()

  const base =
    'inline-flex items-center gap-[calc(1.5*var(--aku-space))] min-h-[calc(7*var(--aku-space))] py-[var(--aku-space)] px-[calc(2*var(--aku-space))] box-border rounded-[var(--aku-radius-md)] border font-[family-name:var(--aku-sans)] font-medium text-[0.75rem]/[1rem] [@media(hover:hover)_and_(pointer:fine)]:[&:any-link:hover]:bg-[var(--aku-muted)] [@media(hover:hover)_and_(pointer:fine)]:[&:any-link:hover]:text-[var(--aku-foreground)]'

  const variants: Record<BadgeVariant, string> = {
    default: 'border-transparent bg-[var(--aku-primary)] text-[var(--aku-primary-foreground)] no-underline',
    secondary: 'border-transparent bg-[var(--aku-muted)] text-[var(--aku-foreground)] no-underline',
    outline:
      'border-[var(--aku-border)] bg-[var(--aku-background)] text-[var(--aku-muted-foreground)] no-underline',
    destructive:
      'border-transparent bg-[var(--aku-destructive)] text-[var(--aku-destructive-foreground)] no-underline',
    ghost: 'border-transparent bg-transparent text-[var(--aku-foreground)] no-underline',
    link: 'border-transparent bg-transparent text-[var(--aku-foreground)] underline underline-offset-[0.1875rem]',
  }
</script>

<span
  {...props}
  class={[base, variants[variant], className]}
  data-akukui="basic"
  data-slot="badge"
  data-variant={variant}
>
  {@render children?.()}
</span>
