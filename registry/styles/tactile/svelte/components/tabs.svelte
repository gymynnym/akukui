<script lang="ts">
  type Props = {
    label: string
    items: readonly { value: string; label: string; disabled?: boolean; content: string }[]
    orientation?: 'horizontal' | 'vertical'
    variant?: 'default' | 'line'
    value?: string
  }
  let {
    items,
    label,
    orientation = 'horizontal',
    variant = 'default',
    value = $bindable(items.find((item) => !item.disabled)?.value),
  }: Props = $props()

  const list =
    'inline-flex w-fit max-w-full items-center rounded-[var(--aku-radius-lg)] p-[3px] data-[variant=default]:bg-[var(--aku-muted)] data-[variant=default]:[background-image:linear-gradient(to_bottom,var(--aku-button-shade),transparent_70%)] data-[variant=default]:shadow-[inset_0_1px_2px_var(--aku-press-well),0_1px_0_var(--aku-surface-highlight)] data-[variant=line]:gap-1 aria-[orientation=vertical]:flex-col not-aria-[orientation=vertical]:h-9'
  const tab =
    'relative inline-flex cursor-pointer items-center justify-center rounded-[var(--aku-radius-md)] border border-transparent bg-transparent px-2 py-1 text-sm font-medium whitespace-nowrap text-[var(--aku-muted-foreground)] hover:text-[var(--aku-foreground)] disabled:pointer-events-none disabled:opacity-50 aria-selected:text-[var(--aku-foreground)] outline-none focus-visible:border-[var(--aku-ring)] focus-visible:ring-3 focus-visible:ring-[var(--aku-ring)]/50 motion-safe:[transition:scale_280ms_var(--aku-press-spring),translate_280ms_var(--aku-press-spring),box-shadow_200ms_var(--aku-ease-out),background-color_150ms_ease,border-color_150ms_ease,color_150ms_ease]'
  const variants = {
    default:
      'aria-selected:bg-[var(--aku-outline-bg)] aria-selected:focus-visible:border-[var(--aku-ring)] aria-selected:border-[color-mix(in_oklab,var(--aku-border),var(--aku-foreground)_6%)] aria-selected:[background-image:linear-gradient(to_bottom,transparent_35%,var(--aku-button-shade))] aria-selected:shadow-[inset_0_1px_0_var(--aku-button-highlight),inset_0_-2px_0_var(--aku-button-shade),0_1px_2px_var(--aku-button-drop)] motion-safe:active:scale-[var(--aku-press-scale)] motion-safe:active:translate-y-px motion-safe:active:duration-[80ms]',
    line: 'aria-selected:after:absolute aria-selected:after:inset-x-0 aria-selected:after:-bottom-1 aria-selected:after:h-0.5 aria-selected:after:bg-current',
  }

  const id = $props.id()
  function setup(root: HTMLElement) {
    const list = root.querySelector<HTMLElement>('[role=tablist]')!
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
      buttons[next].click()
    })
  }
</script>

<div
  data-akukui="tactile"
  {@attach setup}
  data-slot="tabs"
  data-orientation={orientation}
  class="flex gap-2 text-sm text-[var(--aku-foreground)] data-[orientation=horizontal]:flex-col"
>
  <div
    class={list}
    role="tablist"
    aria-label={label}
    aria-orientation={orientation}
    data-slot="tabs-list"
    data-variant={variant}
  >
    {#each items as item, i (item.value)}
      <button
        id={id + '-tab-' + i}
        type="button"
        role="tab"
        aria-selected={item.value === value}
        tabindex={item.value === value ? 0 : -1}
        aria-controls={id + '-panel-' + i}
        disabled={item.disabled}
        data-slot="tabs-trigger"
        class={[tab, variants[variant]]}
        onclick={() => (value = item.value)}
      >
        {item.label}
      </button>
    {/each}
  </div>
  {#each items as item, i (item.value)}
    <div
      id={id + '-panel-' + i}
      role="tabpanel"
      tabindex="0"
      aria-labelledby={id + '-tab-' + i}
      data-slot="tabs-content"
      hidden={item.value !== value}
    >
      {item.content}
    </div>
  {/each}
</div>
