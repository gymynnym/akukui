<script lang="ts">
  type Props = {
    label: string
    items: readonly string[]
    placeholder?: string
    name?: string
    value?: string
    disabled?: boolean
    required?: boolean
    class?: string
  }
  let {
    label,
    items,
    placeholder,
    name,
    disabled,
    required,
    class: className,
    value = $bindable(''),
  }: Props = $props()
  const inputClass =
    'flex w-full min-w-0 h-[calc(10*var(--aku-space))] px-[calc(3*var(--aku-space))] py-[var(--aku-space)] box-border border border-[var(--aku-border)] rounded-[var(--aku-radius-lg)] bg-[var(--aku-background)] text-[var(--aku-foreground)] [font-family:var(--aku-sans)] text-sm/[1.4] font-normal [box-shadow:var(--aku-shadow)] [transition:border-color_var(--aku-transition),background-color_var(--aku-transition)] motion-reduce:transition-none placeholder:text-[var(--aku-muted-foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aku-ring)] focus-visible:border-[var(--aku-foreground)] aria-invalid:border-[var(--aku-destructive)] disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-[var(--aku-muted)]'
  const panelClass =
    'fixed inset-auto m-0 box-border max-w-[min(var(--available-width,100vw),calc(100vw-1rem))] max-h-[min(18rem,var(--available-height,100dvh),calc(100dvh-1rem))] overflow-auto p-1 border border-[var(--aku-border)] rounded-[var(--aku-radius-lg)] bg-[var(--aku-background)] text-[var(--aku-foreground)] shadow-[0_4px_16px_#00000014,0_1px_3px_#0000000a] [font-family:var(--aku-sans)] text-sm/normal font-normal text-start [overflow-wrap:anywhere]'
  const optionClass =
    "flex items-center box-border w-full min-h-8 px-2 py-1.5 border-0 rounded-[var(--aku-radius-sm)] bg-transparent text-inherit [font:inherit] leading-[1.25] text-start cursor-pointer select-none hidden:hidden focus:bg-[var(--aku-muted)] focus:outline-none data-highlighted:bg-[var(--aku-muted)] data-highlighted:outline-none [@media(hover:hover)]:hover:bg-[var(--aku-muted)] disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50 aria-selected:after:content-[''] aria-selected:after:w-2 aria-selected:after:h-1 aria-selected:after:ms-auto aria-selected:after:border-s-[1.5px] aria-selected:after:border-b-[1.5px] aria-selected:after:border-current aria-selected:after:-rotate-45"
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
      if (event.isComposing) return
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

<div
  data-akukui="basic"
  {@attach setup}
  data-slot="combobox"
  class={['inline-flex w-60 max-w-full', className]}
>
  <input
    data-trigger
    role="combobox"
    data-akukui="basic"
    data-slot="input"
    aria-expanded="false"
    aria-controls={id}
    aria-autocomplete="list"
    aria-label={label}
    autocomplete="off"
    {name}
    {disabled}
    {required}
    {placeholder}
    class={inputClass}
    bind:value
  />
  <div
    popover="auto"
    data-akukui="basic"
    data-slot="combobox-content"
    data-aku-popup=""
    {id}
    role="listbox"
    aria-label={label}
    class={panelClass}
  >
    {#each items as item, i (item)}
      <div id={id + '-' + i} role="option" aria-selected={value === item} class={optionClass}>
        {item}
      </div>
    {/each}
  </div>
</div>
