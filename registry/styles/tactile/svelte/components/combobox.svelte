<script lang="ts">
  type Props = {
    label: string
    items: readonly string[]
    placeholder?: string
    name?: string
    value?: string
    disabled?: boolean
    required?: boolean
  }
  let { label, items, placeholder, name, disabled, required, value = $bindable('') }: Props = $props()
  const control =
    'flex h-9 items-center justify-between gap-1.5 rounded-[var(--aku-radius-md)] border border-[var(--aku-input)] bg-[var(--aku-input-bg)] px-2.5 text-sm text-[var(--aku-foreground)] shadow-[inset_0_1px_2px_var(--aku-well-shadow)] disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-[var(--aku-destructive)] aria-invalid:ring-3 aria-invalid:ring-[var(--aku-invalid-ring)] outline-none focus-visible:border-[var(--aku-ring)] focus-visible:ring-3 focus-visible:ring-[var(--aku-ring)]/50 min-w-40 placeholder:text-[var(--aku-muted-foreground)]'
  const panelClass =
    'rounded-[var(--aku-radius-md)] outline-none max-w-[calc(100vw-2rem)] bg-[var(--aku-popover)] text-sm text-[var(--aku-foreground)] [background-image:linear-gradient(to_bottom,transparent_55%,var(--aku-surface-shade))] shadow-[inset_0_1px_0_var(--aku-surface-highlight),0_0_0_1px_var(--aku-surface-outline),0_2px_4px_-1px_var(--aku-surface-near),0_16px_32px_-10px_var(--aku-surface-far)] min-w-40 p-1 overflow-y-auto max-h-64 fixed inset-auto m-0 border-0 origin-top transition-[scale,opacity,display,overlay] transition-discrete duration-150 ease-[var(--aku-ease-out)] not-open:opacity-0 starting:open:opacity-0 motion-safe:not-open:scale-95 motion-safe:starting:open:scale-95'
  const option =
    'relative flex w-full cursor-default items-center gap-2 rounded-[var(--aku-radius-sm)] px-2 py-1.5 text-start text-sm outline-none focus:bg-[var(--aku-accent)] hover:bg-[var(--aku-accent)] data-highlighted:bg-[var(--aku-accent)] disabled:pointer-events-none disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50 hidden:hidden'
  const id = $props.id()
  function setup(root: HTMLElement) {
    const trigger = root.querySelector<HTMLInputElement>('[data-trigger]')!
    const panel = root.querySelector<HTMLElement>('[popover]')!
    function position() {
      panel.style.width = trigger.offsetWidth + 'px'
      const bounds = trigger.getBoundingClientRect()
      const width = panel.offsetWidth
      const height = panel.offsetHeight
      const above = bounds.bottom + height + 12 > innerHeight && bounds.top > height + 12
      const top = above ? bounds.top - height - 4 : bounds.bottom + 4
      panel.style.top = Math.max(8, Math.min(top, innerHeight - height - 8)) + 'px'
      panel.style.left =
        Math.max(8, Math.min(bounds.left + (bounds.width - width) / 2, innerWidth - width - 8)) + 'px'
      panel.style.transformOrigin = above ? 'bottom' : 'top'
    }
    panel.addEventListener('toggle', () => {
      trigger.ariaExpanded = String(panel.matches(':popover-open'))
      if (panel.matches(':popover-open')) {
        position()
        window.addEventListener('resize', position)
        document.addEventListener('scroll', position, true)
      } else cleanup()
    })
    function cleanup() {
      window.removeEventListener('resize', position)
      document.removeEventListener('scroll', position, true)
    }

    function options() {
      return Array.from(panel.querySelectorAll<HTMLElement>('[role=option]:not([hidden])'))
    }
    function highlight(option?: HTMLElement) {
      for (const item of panel.querySelectorAll('[role=option]'))
        item.toggleAttribute('data-highlighted', item === option)
      if (option) {
        trigger.setAttribute('aria-activedescendant', option.id)
        option.scrollIntoView({ block: 'nearest' })
      } else trigger.removeAttribute('aria-activedescendant')
    }
    function open(filter = '') {
      for (const item of panel.querySelectorAll<HTMLElement>('[role=option]')) {
        item.hidden = !item.textContent.toLowerCase().includes(filter.toLowerCase())
        item.ariaSelected = String(item.textContent === trigger.value)
      }
      highlight()
      if (!options().length) {
        panel.hidePopover()
        return
      }
      panel.showPopover()
      position()
    }
    function select(option: HTMLElement) {
      trigger.value = option.textContent
      trigger.dispatchEvent(new Event('input', { bubbles: true }))
      trigger.dispatchEvent(new Event('change', { bubbles: true }))
      panel.hidePopover()
      highlight()
    }
    trigger.addEventListener('click', () => open())
    trigger.addEventListener('input', () => open(trigger.value))
    trigger.addEventListener('blur', () => {
      panel.hidePopover()
      highlight()
    })
    panel.addEventListener('mousedown', (event) => event.preventDefault())
    panel.addEventListener('click', (event) => {
      const option = (event.target as Element).closest<HTMLElement>('[role=option]')
      if (option) select(option)
    })
    trigger.addEventListener('keydown', (event) => {
      const down = event.key === 'ArrowDown'
      if (down || event.key === 'ArrowUp') {
        event.preventDefault()
        if (!panel.matches(':popover-open')) open()
        const list = options()
        const index = list.findIndex((item) => item.hasAttribute('data-highlighted'))
        highlight(list[down ? (index + 1) % list.length : index <= 0 ? list.length - 1 : index - 1])
      } else if (event.key === 'Enter' && panel.matches(':popover-open')) {
        const active = panel.querySelector<HTMLElement>('[data-highlighted]')
        if (active) {
          event.preventDefault()
          select(active)
        }
      } else if (event.key === 'Escape') highlight()
    })
    return cleanup
  }
</script>

<div data-akukui="tactile" {@attach setup} data-slot="combobox" class="inline-flex max-w-full">
  <input
    data-trigger
    role="combobox"
    aria-expanded="false"
    aria-controls={id}
    aria-autocomplete="list"
    aria-label={label}
    autocomplete="off"
    {name}
    {disabled}
    {required}
    class={control}
    {placeholder}
    bind:value
  />
  <div popover="auto" data-slot="combobox-content" {id} role="listbox" aria-label={label} class={panelClass}>
    {#each items as item, i (item)}
      <div id={id + '-' + i} role="option" aria-selected={value === item} class={option}>
        {item}
      </div>
    {/each}
  </div>
</div>
