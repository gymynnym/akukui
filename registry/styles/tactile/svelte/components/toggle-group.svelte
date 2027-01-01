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
  }: Props = $props()

  const group =
    'flex w-fit max-w-full items-stretch gap-[calc(var(--gap)*0.25rem)] rounded-[var(--aku-radius-md)] data-[orientation=vertical]:flex-col'
  const button =
    'inline-flex shrink-0 cursor-pointer items-center justify-center rounded-[var(--aku-radius-md)] bg-transparent px-2.5 text-sm font-medium text-[var(--aku-foreground)] hover:bg-[var(--aku-muted)] focus-visible:z-10 outline-none focus-visible:border-[var(--aku-ring)] focus-visible:ring-3 focus-visible:ring-[var(--aku-ring)]/50 disabled:pointer-events-none disabled:opacity-50 aria-pressed:bg-[color-mix(in_oklab,var(--aku-background),var(--aku-foreground)_9%)] aria-pressed:[background-image:linear-gradient(to_bottom,var(--aku-button-shade),transparent_70%)] aria-pressed:shadow-[inset_0_1px_2px_var(--aku-press-well),inset_0_-1px_0_var(--aku-button-highlight)] motion-safe:[transition:background-color_150ms_ease,color_150ms_ease,box-shadow_120ms_var(--aku-ease-out)]'
  const sizes = { default: 'h-9 min-w-9', sm: 'h-8 min-w-8', lg: 'h-10 min-w-10' }
  const joined = {
    horizontal: 'not-first:rounded-l-none not-last:rounded-r-none not-first:border-l-0',
    vertical: 'not-first:rounded-t-none not-last:rounded-b-none not-first:border-t-0',
  }

  function setup(root: HTMLElement) {
    const list = root
    list.addEventListener('keydown', (event) => {
      const buttons = Array.from(list.querySelectorAll<HTMLButtonElement>('button:enabled'))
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
  data-akukui="tactile"
  {@attach setup}
  data-slot="toggle-group"
  role="group"
  aria-label={label}
  data-orientation={orientation}
  data-variant={variant}
  data-multiple={String(multiple)}
  class={group}
  style={'--gap:' + spacing}
>
  {#each items as item (item.value)}
    <button
      type="button"
      value={item.value}
      aria-pressed={value.includes(item.value)}
      data-slot="toggle-group-item"
      disabled={item.disabled}
      class={[
        button,
        sizes[size],
        variant === 'outline' && 'border border-[var(--aku-input)]',
        spacing === 0 && joined[orientation],
      ]}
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
