<script lang="ts">
  type Props = {
    label: string
    items: readonly { value: string; label: string; disabled?: boolean; content: string }[]
    orientation?: 'horizontal' | 'vertical'
    variant?: 'default' | 'line'
    value?: string
    class?: string
  }
  let {
    items,
    label,
    orientation = 'horizontal',
    variant = 'default',
    value = $bindable(items.find((item) => !item.disabled)?.value),
    class: className,
  }: Props = $props()

  const rootBase =
    'group/tabs block min-w-0 font-[family-name:var(--aku-sans)] text-sm/[1.5] font-normal text-[var(--aku-foreground)] data-[orientation=vertical]:flex data-[orientation=vertical]:gap-3'
  const listBase =
    'm-0 flex items-center gap-1 p-0 aria-[orientation=vertical]:flex-col aria-[orientation=vertical]:items-stretch'
  const tabBase =
    'flex cursor-pointer items-center gap-1.5 rounded-[0.4375rem] border-0 bg-transparent px-2.5 py-1.5 font-[family-name:var(--aku-sans)] text-[0.8125rem]/5 font-medium whitespace-nowrap text-[var(--aku-muted-foreground)] [&_svg]:size-[0.9375rem] [&_svg]:opacity-75 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--aku-ring)] disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50 aria-selected:text-[var(--aku-foreground)] aria-selected:[&_svg]:opacity-100 motion-safe:[transition:background-color_150ms_ease,color_150ms_ease,box-shadow_150ms_ease,backdrop-filter_150ms_ease,scale_200ms_cubic-bezier(0.22,1.35,0.4,1)] motion-safe:active:scale-[0.97] [@media(hover:hover)_and_(pointer:fine)]:enabled:not-aria-disabled:not-aria-selected:hover:bg-[light-dark(rgb(0_0_0/3%),rgb(255_255_255/6%))] [@media(hover:hover)_and_(pointer:fine)]:enabled:not-aria-disabled:not-aria-selected:hover:text-[var(--aku-foreground)]'
  const variants = {
    default:
      'aria-selected:bg-[var(--aku-accent)]/60 aria-selected:backdrop-blur-xs aria-selected:shadow-xs dark:aria-selected:bg-input/30',
    line: 'aria-selected:rounded-none aria-selected:bg-transparent aria-selected:shadow-[inset_0_-2px_var(--aku-primary)]',
  } as const
  const panelBase =
    'm-0 min-w-0 group-data-[orientation=horizontal]/tabs:mt-[var(--aku-tabs-panel-gap,0.75rem)]'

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
  data-akukui="glass"
  {@attach setup}
  data-slot="tabs"
  data-orientation={orientation}
  class={[rootBase, className]}
>
  <div class="tablist-wrapper overflow-x-auto">
    <div
      role="tablist"
      aria-label={label}
      aria-orientation={orientation}
      data-slot="tabs-list"
      data-variant={variant}
      class={listBase}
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
          class={[tabBase, variants[variant]]}
          onclick={() => (value = item.value)}
        >
          {item.label}
        </button>
      {/each}
    </div>
  </div>
  {#each items as item, i (item.value)}
    <div
      id={id + '-panel-' + i}
      role="tabpanel"
      tabindex="0"
      aria-labelledby={id + '-tab-' + i}
      data-slot="tabs-content"
      hidden={item.value !== value}
      class={panelBase}
    >
      {item.content}
    </div>
  {/each}
</div>
