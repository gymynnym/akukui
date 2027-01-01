<script lang="ts">
  type Props = {
    label: string
    items: readonly { value: string; label: string; disabled?: boolean; destructive?: boolean }[]
    onAction?: (value: string) => void
    class?: string
  }
  let { label, items, onAction, class: className }: Props = $props()
  const triggerClass =
    "inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 border bg-background/45 shadow-xs backdrop-blur-xs hover:bg-accent/60 hover:text-accent-foreground dark:border-input dark:bg-input/25 dark:hover:bg-input/45 h-9 px-4 py-2 has-[>svg]:px-3"
  const panelClass =
    'fixed inset-auto m-0 max-w-[calc(100vw-1rem)] z-50 max-h-[calc(100dvh-1rem)] min-w-[8rem] origin-top overflow-x-hidden overflow-y-auto rounded-md border bg-popover/60 p-1 text-popover-foreground shadow-md backdrop-blur-xs transition-[opacity,scale] duration-150 starting:popover-open:opacity-0 starting:popover-open:scale-95 motion-reduce:transition-none'
  const itemClass =
    "relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground disabled:pointer-events-none disabled:opacity-50 data-[inset]:pl-8 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive data-[variant=destructive]:focus:backdrop-blur-xs dark:data-[variant=destructive]:focus:bg-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground data-[variant=destructive]:*:[svg]:text-destructive! text-start"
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
  data-akukui="glass"
  {@attach setup}
  data-slot="dropdown-menu"
  class={['inline-flex max-w-full', className]}
>
  <button
    type="button"
    data-trigger
    data-akukui="glass"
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
    data-akukui="glass"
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
        data-variant={item.destructive ? 'destructive' : 'default'}
        class={itemClass}
      >
        {item.label}
      </button>
    {/each}
  </div>
</div>
