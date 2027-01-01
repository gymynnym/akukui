<script lang="ts">
  type Props = {
    label: string
    items: readonly { value: string; label: string; disabled?: boolean; destructive?: boolean }[]
    onAction?: (value: string) => void
    class?: string
  }
  let { label, items, onAction, class: className }: Props = $props()
  const triggerClass =
    'inline-flex items-center justify-center min-h-9 px-3.5 py-2 border border-[var(--aku-border)] rounded-[var(--aku-radius-md)] bg-[var(--aku-background)] text-[var(--aku-foreground)] [font-family:var(--aku-sans)] text-sm/[1.25] font-medium cursor-pointer [transition:background-color_var(--aku-transition)] motion-reduce:transition-none aria-expanded:bg-[var(--aku-muted)] data-popup-open:bg-[var(--aku-muted)] [@media(hover:hover)]:hover:bg-[var(--aku-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aku-ring)]'
  const panelClass =
    'fixed inset-auto m-0 box-border w-48 max-w-[min(var(--available-width,100vw),calc(100vw-1rem))] max-h-[min(var(--available-height,100dvh),calc(100dvh-1rem))] overflow-auto p-1 border border-[var(--aku-border)] rounded-[var(--aku-radius-lg)] bg-[var(--aku-background)] text-[var(--aku-foreground)] shadow-[0_4px_16px_#00000014,0_1px_3px_#0000000a] [font-family:var(--aku-sans)] text-sm/normal font-normal text-start [overflow-wrap:anywhere]'
  const itemClass =
    'flex items-center box-border w-full min-h-8 px-2 py-1.5 border-0 rounded-[var(--aku-radius-sm)] bg-transparent text-inherit [font:inherit] leading-[1.25] text-start cursor-pointer select-none hidden:hidden data-destructive:text-[var(--aku-destructive)] focus:bg-[var(--aku-muted)] focus:outline-none data-highlighted:bg-[var(--aku-muted)] data-highlighted:outline-none [@media(hover:hover)]:hover:bg-[var(--aku-muted)] disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50'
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

<div
  data-akukui="basic"
  {@attach setup}
  data-slot="dropdown-menu"
  class={['inline-flex max-w-full', className]}
>
  <button
    type="button"
    data-trigger
    data-akukui="basic"
    data-aku-trigger=""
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
    data-akukui="basic"
    data-slot="dropdown-menu-content"
    data-aku-popup=""
    role="menu"
    aria-label={label}
    class={panelClass}
  >
    {#each items as item (item)}
      <button
        role="menuitem"
        tabindex="-1"
        type="button"
        value={item.value}
        disabled={item.disabled}
        data-destructive={item.destructive || undefined}
        class={itemClass}
      >
        {item.label}
      </button>
    {/each}
  </div>
</div>
