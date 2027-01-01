<script lang="ts">
  import type { HTMLButtonAttributes } from 'svelte/elements'

  type ButtonVariant = 'default' | 'outline' | 'secondary' | 'ghost' | 'destructive' | 'success' | 'link'
  type ButtonSize = 'xs' | 'sm' | 'default' | 'lg' | 'icon' | 'icon-xs' | 'icon-sm' | 'icon-lg'

  type Props = HTMLButtonAttributes & {
    variant?: ButtonVariant
    size?: ButtonSize
  }

  let {
    type = 'button',
    variant = 'default',
    size = 'default',
    class: className,
    children,
    ...props
  }: Props = $props()

  const base =
    "inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
  const variants: Record<ButtonVariant, string> = {
    default:
      'bg-primary/75 text-primary-foreground backdrop-blur-xs hover:bg-primary/85 dark:bg-primary/65 dark:hover:bg-primary/80',
    success:
      'bg-[var(--aku-success)]/75 text-[var(--aku-success-foreground)] backdrop-blur-xs hover:bg-[var(--aku-success)]/85 dark:bg-[var(--aku-success)]/65 dark:hover:bg-[var(--aku-success)]/80',
    destructive:
      'bg-destructive/75 text-white backdrop-blur-xs hover:bg-destructive/85 focus-visible:ring-destructive/20 dark:bg-destructive/55 dark:hover:bg-destructive/70 dark:focus-visible:ring-destructive/40',
    outline:
      'border bg-background/45 shadow-xs backdrop-blur-xs hover:bg-accent/60 hover:text-accent-foreground dark:border-input dark:bg-input/25 dark:hover:bg-input/45',
    secondary:
      'bg-secondary/60 text-secondary-foreground backdrop-blur-xs hover:bg-secondary/80 dark:bg-secondary/50 dark:hover:bg-secondary/70',
    ghost: 'hover:bg-accent/55 hover:text-accent-foreground hover:backdrop-blur-xs dark:hover:bg-accent/45',
    link: 'text-primary underline-offset-4 hover:underline',
  }
  const sizes: Record<ButtonSize, string> = {
    default: 'h-9 px-4 py-2 has-[>svg]:px-3',
    xs: "h-6 gap-1 rounded-md px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",
    sm: 'h-8 gap-1.5 rounded-md px-3 has-[>svg]:px-2.5',
    lg: 'h-10 rounded-md px-6 has-[>svg]:px-4',
    icon: 'size-9',
    'icon-xs': "size-6 rounded-md [&_svg:not([class*='size-'])]:size-3",
    'icon-sm': 'size-8',
    'icon-lg': 'size-10',
  }
</script>

<button
  {...props}
  {type}
  class={[base, variants[variant], sizes[size], className]}
  data-akukui="glass"
  data-slot="button"
  data-variant={variant}
  data-size={size}
>
  {@render children?.()}
</button>
