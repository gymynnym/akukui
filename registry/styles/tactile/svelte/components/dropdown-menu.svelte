<script lang="ts">
  type Props = {
    label: string
    items: readonly { value: string; label: string; disabled?: boolean; destructive?: boolean }[]
    onAction?: (value: string) => void
  }
  let { label, items, onAction }: Props = $props()
  const triggerClass =
    'inline-flex h-9 cursor-pointer items-center justify-center rounded-[var(--aku-radius-md)] border border-[color-mix(in_oklab,var(--aku-border),var(--aku-foreground)_6%)] bg-[var(--aku-outline-bg)] px-2.5 text-sm font-medium text-[var(--aku-foreground)] hover:bg-[var(--aku-outline-hover)] outline-none focus-visible:border-[var(--aku-ring)] focus-visible:ring-3 focus-visible:ring-[var(--aku-ring)]/50 [background-image:linear-gradient(to_bottom,transparent_35%,var(--aku-button-shade))] shadow-[inset_0_1px_0_var(--aku-button-highlight),inset_0_-2px_0_var(--aku-button-shade),0_1px_2px_var(--aku-button-drop)]'
  const option =
    'relative flex w-full cursor-default items-center gap-2 rounded-[var(--aku-radius-sm)] px-2 py-1.5 text-start text-sm outline-none focus:bg-[var(--aku-accent)] hover:bg-[var(--aku-accent)] data-highlighted:bg-[var(--aku-accent)] disabled:pointer-events-none disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50 data-destructive:text-[var(--aku-destructive)] data-destructive:focus:bg-[var(--aku-destructive)]/10'
  const panelClass =
    'rounded-[var(--aku-radius-md)] outline-none max-w-[calc(100vw-2rem)] bg-[var(--aku-popover)] text-sm text-[var(--aku-foreground)] [background-image:linear-gradient(to_bottom,transparent_55%,var(--aku-surface-shade))] shadow-[inset_0_1px_0_var(--aku-surface-highlight),0_0_0_1px_var(--aku-surface-outline),0_2px_4px_-1px_var(--aku-surface-near),0_16px_32px_-10px_var(--aku-surface-far)] min-w-40 max-h-[min(24rem,80dvh)] overflow-y-auto p-1 fixed inset-auto m-0 border-0 origin-top transition-[scale,opacity,display,overlay] transition-discrete duration-150 ease-[var(--aku-ease-out)] not-open:opacity-0 starting:open:opacity-0 motion-safe:not-open:scale-95 motion-safe:starting:open:scale-95'
  const id = $props.id()
  function setup(root: HTMLElement) {
    const trigger = root.querySelector<HTMLElement>('[data-trigger]')!
    const panel = root.querySelector<HTMLElement>('[popover]')!

    function options() {
      return Array.from(panel.querySelectorAll<HTMLButtonElement>('button:enabled'))
    }
    let focusLast = false
    panel.addEventListener('toggle', () => {
      const open = panel.matches(':popover-open')
      trigger.ariaExpanded = String(open)
      if (!open) return
      const bounds = trigger.getBoundingClientRect()
      const above =
        bounds.bottom + panel.offsetHeight + 12 > innerHeight && bounds.top > panel.offsetHeight + 12
      const top = above ? bounds.top - panel.offsetHeight - 4 : bounds.bottom + 4
      panel.style.left = Math.max(8, Math.min(bounds.left, innerWidth - panel.offsetWidth - 8)) + 'px'
      panel.style.top = Math.max(8, Math.min(top, innerHeight - panel.offsetHeight - 8)) + 'px'
      options()
        .at(focusLast ? -1 : 0)
        ?.focus()
      focusLast = false
    })
    trigger.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault()
        focusLast = event.key === 'ArrowUp'
        panel.showPopover()
      }
    })
    panel.addEventListener('click', (event) => {
      const button = (event.target as Element).closest('button')
      if (!button || button.disabled) return
      panel.hidePopover()
      trigger.focus()
      onAction?.(button.value)
    })
    panel.addEventListener('keydown', (event) => {
      const items = options()
      const index = items.indexOf(event.target as HTMLButtonElement)
      let next
      switch (event.key) {
        case 'Escape':
          panel.hidePopover()
          trigger.focus()
          return
        case 'Tab':
          panel.hidePopover()
          trigger.focus()
          return
        case 'Home':
          next = 0
          break
        case 'End':
          next = items.length - 1
          break
        case 'ArrowDown':
          next = (index + 1) % items.length
          break
        case 'ArrowUp':
          next = (index + items.length - 1) % items.length
          break
        default:
          return
      }
      event.preventDefault()
      items[next]?.focus()
    })
  }
</script>

<div data-akukui="tactile" {@attach setup} data-slot="dropdown-menu" class="inline-flex">
  <button
    type="button"
    data-trigger
    aria-haspopup="menu"
    aria-expanded="false"
    aria-controls={id}
    popovertarget={id}
    class={triggerClass}
  >
    {label}
  </button>
  <div
    {id}
    popover="auto"
    data-slot="dropdown-menu-content"
    role="menu"
    aria-label={label}
    class={panelClass}
  >
    {#each items as item (item)}
      <button
        class={option}
        role="menuitem"
        tabindex="-1"
        type="button"
        value={item.value}
        disabled={item.disabled}
        data-destructive={item.destructive || undefined}
      >
        {item.label}
      </button>
    {/each}
  </div>
</div>
