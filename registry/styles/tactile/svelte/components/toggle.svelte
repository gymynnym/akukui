<script lang="ts">
  import type { HTMLButtonAttributes } from 'svelte/elements'

  type ToggleVariant = 'default' | 'outline'
  type ToggleSize = 'sm' | 'default' | 'lg'

  type Props = HTMLButtonAttributes & {
    variant?: ToggleVariant
    size?: ToggleSize
    pressed?: boolean
  }

  let {
    type = 'button',
    variant = 'default',
    size = 'default',
    pressed = $bindable(false),
    onclick,
    class: className,
    children,
    ...props
  }: Props = $props()

  const base =
    'inline-flex cursor-pointer items-center justify-center gap-1 rounded-[var(--aku-radius-md)] text-sm font-medium whitespace-nowrap text-[var(--aku-foreground)] outline-none select-none touch-manipulation [transition:background-color_150ms_ease,border-color_150ms_ease,color_150ms_ease,box-shadow_120ms_var(--aku-ease-out)] hover:bg-[var(--aku-muted)] hover:text-[var(--aku-foreground)] focus-visible:border-[var(--aku-ring)] focus-visible:ring-3 focus-visible:ring-[color-mix(in_oklab,var(--aku-ring)_50%,transparent)] disabled:pointer-events-none disabled:opacity-50 aria-pressed:bg-[var(--aku-muted)] motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*="size-"])]:size-4'

  const variants: Record<ToggleVariant, string> = {
    default: 'bg-transparent',
    outline: 'border border-[var(--aku-input)] bg-transparent shadow-xs',
  }

  const sizes: Record<ToggleSize, string> = {
    sm: 'h-8 min-w-8 px-2.5 text-sm',
    default: 'h-9 min-w-9 px-2.5 text-sm',
    lg: 'h-10 min-w-10 px-2.5 text-sm',
  }

  function handleClick(event: MouseEvent & { currentTarget: EventTarget & HTMLButtonElement }) {
    pressed = !pressed
    onclick?.(event)
  }
</script>

<button
  {...props}
  {type}
  aria-pressed={pressed}
  onclick={handleClick}
  class={[base, variants[variant], sizes[size], className]}
  data-akukui="tactile"
  data-slot="toggle"
  data-variant={variant}
  data-size={size}
>
  {@render children?.()}
</button>
