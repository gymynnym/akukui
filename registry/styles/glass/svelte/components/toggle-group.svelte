<script lang="ts">
  type Props = {
    label: string
    items: readonly { value: string; label: string; disabled?: boolean }[]
    orientation?: 'horizontal' | 'vertical'
    variant?: 'default' | 'outline'
    multiple?: boolean
    size?: 'default' | 'sm' | 'lg'
    spacing?: number
    value?: string[]
    class?: string
  }
  let {
    items,
    label,
    orientation = 'horizontal',
    variant = 'default',
    size = 'default',
    spacing = 2,
    multiple = false,
    value = $bindable([]),
    class: className,
  }: Props = $props()

  const group =
    'inline-flex gap-[calc(var(--aku-toggle-spacing)*var(--aku-space))] data-[orientation=vertical]:flex-col'
  const button =
    'box-border inline-flex cursor-pointer items-center justify-center gap-2 rounded-[var(--aku-radius-md)] border bg-transparent font-[family-name:var(--aku-sans)] font-medium whitespace-nowrap text-[var(--aku-foreground)] outline-none transition-[color,box-shadow,background-color] not-aria-pressed:hover:bg-[var(--aku-accent)] focus-visible:z-1 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-pressed:bg-[var(--aku-accent)] aria-pressed:text-[var(--aku-foreground)] motion-reduce:transition-none'
  const variants = {
    default: 'border-transparent',
    outline:
      'border-[var(--aku-border)] bg-background/45 shadow-xs backdrop-blur-xs dark:border-input dark:bg-input/25 dark:not-aria-pressed:hover:bg-input/45',
  } as const
  const sizes = {
    sm: 'h-8 min-w-8 px-2 text-[0.8125rem]/none',
    default: 'h-9 min-w-9 px-3 text-sm/none',
    lg: 'h-10 min-w-10 px-4 text-sm/none',
  } as const
  const joined = {
    horizontal: 'not-first:rounded-s-none not-first:border-s-0 not-last:rounded-e-none',
    vertical: 'not-first:rounded-t-none not-first:border-t-0 not-last:rounded-b-none',
  } as const

  function setup(root: HTMLElement) {
    root.addEventListener('keydown', (event) => {
      const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('button:enabled'))
      const vertical = root.dataset.orientation === 'vertical'
      const index = buttons.indexOf(event.target as HTMLButtonElement)
      if (index < 0) return
      let next
      switch (event.key) {
        case 'Home':
          next = 0
          break
        case 'End':
          next = buttons.length - 1
          break
        case vertical ? 'ArrowUp' : 'ArrowLeft':
          next = (index + buttons.length - 1) % buttons.length
          break
        case vertical ? 'ArrowDown' : 'ArrowRight':
          next = (index + 1) % buttons.length
          break
        default:
          return
      }
      event.preventDefault()
      buttons[next].focus()
    })
  }
</script>

<div
  data-akukui="glass"
  {@attach setup}
  data-slot="toggle-group"
  role="group"
  aria-label={label}
  data-orientation={orientation}
  data-variant={variant}
  data-multiple={String(multiple)}
  data-joined={spacing === 0 ? 'true' : undefined}
  class={[group, className]}
  style={'--aku-toggle-spacing:' + spacing}
>
  {#each items as item (item.value)}
    <button
      type="button"
      value={item.value}
      aria-pressed={value.includes(item.value)}
      data-slot="toggle-group-item"
      data-size={size}
      data-variant={variant}
      disabled={item.disabled}
      class={[button, variants[variant], sizes[size], spacing === 0 && joined[orientation]]}
      onclick={() =>
        (value = value.includes(item.value)
          ? value.filter((v) => v !== item.value)
          : multiple
            ? [...value, item.value]
            : [item.value])
      }
    >
      {item.label}
    </button>
  {/each}
</div>
