<script lang="ts">
  import type { Snippet } from 'svelte'

  type MenuItem = { label: string; value: string; href?: string; badge?: string | number; disabled?: boolean }
  type Props = {
    groups?: readonly { label?: string; items: readonly MenuItem[] }[]
    side?: 'left' | 'right'
    variant?: 'sidebar' | 'floating' | 'inset'
    collapsible?: 'offcanvas' | 'icon' | 'none'
    defaultOpen?: boolean
    value?: string
    'aria-label'?: string
    toggleLabel?: string
    closeLabel?: string
    class?: string
    style?: string

    header?: Snippet
    footer?: Snippet
    icon?: Snippet<[MenuItem]>
    toolbar?: Snippet
    children?: Snippet
    inset?: Snippet
    onSelect?: (value: string) => void
  }
  let {
    groups = [],
    side = 'left',
    variant = 'sidebar',
    collapsible = 'offcanvas',
    defaultOpen = true,
    'aria-label': label = 'Sidebar',
    toggleLabel = 'Toggle sidebar',
    closeLabel = 'Close sidebar',
    class: className,
    style,
    value = $bindable(),
    header,
    footer,
    icon,
    toolbar,
    children,
    inset,
    onSelect,
  }: Props = $props()
  const id = $props.id()
  const expanded = $derived(defaultOpen || collapsible === 'none')

  function setup(root: HTMLElement) {
    const frame = root.querySelector<HTMLElement>('[data-slot="sidebar"]')!
    if (frame.dataset.mode === 'none') return
    const dialog = root.querySelector<HTMLDialogElement>('dialog[data-slot="sidebar-mobile"]')!
    const trigger = root.querySelector<HTMLButtonElement>('[data-slot="sidebar-trigger"]')!
    const panel = frame.querySelector<HTMLElement>('[data-slot="sidebar-inner"]')!
    const media = matchMedia('(width < 48rem)')
    const controller = new AbortController()
    const options = { signal: controller.signal }
    function sync() {
      const expanded = media.matches ? dialog.open : frame.dataset.state === 'expanded'
      trigger.setAttribute('aria-expanded', String(expanded))
      trigger.setAttribute('aria-controls', media.matches ? dialog.id : frame.id)
    }
    function restore() {
      frame.prepend(panel)
      sync()
    }
    function toggle() {
      if (media.matches) {
        if (dialog.open) {
          dialog.close()
          return
        }
        dialog.prepend(panel)
        dialog.showModal()
        sync()
        return
      }
      const collapse = frame.dataset.state === 'expanded'
      frame.dataset.state = collapse ? 'collapsed' : 'expanded'
      frame.dataset.collapsible = collapse ? frame.dataset.mode! : ''
      frame.inert = collapse && frame.dataset.mode === 'offcanvas'
      sync()
      root.dispatchEvent(new CustomEvent('sidebar-toggle', { detail: { open: !collapse }, bubbles: true }))
    }
    trigger.addEventListener('click', toggle, options)
    frame.querySelector('[data-slot="sidebar-rail"]')?.addEventListener('click', toggle, options)
    dialog
      .querySelector('[data-slot="sidebar-close"]')!
      .addEventListener('click', () => dialog.close(), options)
    dialog.addEventListener(
      'close',
      () => {
        if (!dialog.open) restore()
      },
      options,
    )
    dialog.addEventListener(
      'click',
      (event) => {
        if (
          event.target === dialog ||
          (event.target as Element).closest('a[href], [data-slot=sidebar-menu-button]')
        )
          dialog.close()
      },
      options,
    )
    media.addEventListener(
      'change',
      () => {
        dialog.close()
        restore()
      },
      options,
    )
    window.addEventListener(
      'keydown',
      (event) => {
        if (
          event.defaultPrevented ||
          event.repeat ||
          event.altKey ||
          !(event.metaKey || event.ctrlKey) ||
          event.key.toLowerCase() !== 'b'
        )
          return
        if (
          event.target instanceof HTMLElement &&
          (event.target.isContentEditable || event.target.closest('input, textarea, select'))
        )
          return
        if (!root.getClientRects().length) return
        event.preventDefault()
        toggle()
      },
      options,
    )
    sync()
    return () => {
      controller.abort()
      dialog.close()
      restore()
    }
  }
</script>

<div
  {@attach setup}
  class={[
    'group/sidebar-wrapper flex w-full min-w-0 min-h-[var(--sidebar-height,100svh)] bg-[var(--aku-background)] text-sm text-[var(--aku-foreground)] has-[[data-variant=inset]]:bg-[var(--aku-sidebar)]',
    className,
  ]}
  data-akukui="tactile"
  data-slot="sidebar-wrapper"
  {style}
>
  <aside
    {id}
    aria-label={label}
    data-slot="sidebar"
    data-sidebar="sidebar"
    data-side={side}
    data-variant={variant}
    data-mode={collapsible}
    data-state={expanded ? 'expanded' : 'collapsed'}
    data-collapsible={expanded ? '' : collapsible}
    inert={!expanded && collapsible === 'offcanvas'}
    class={[
      'group/sidebar sticky top-0 flex h-[var(--sidebar-height,100svh)] w-[var(--sidebar-width,16rem)] shrink-0 flex-col overflow-clip data-[side=right]:order-last data-[collapsible=icon]:w-[var(--sidebar-width-icon,3rem)] data-[collapsible=offcanvas]:w-0 motion-safe:transition-[width] motion-safe:duration-200 motion-safe:ease-[var(--aku-ease-out)] data-[variant=floating]:data-[collapsible=icon]:w-16',
      collapsible !== 'none' && 'max-md:hidden',
    ]}
  >
    <div
      class="flex h-full min-h-0 flex-col bg-[var(--aku-sidebar)] text-sm text-[var(--aku-foreground)] group-data-[variant=sidebar]/sidebar:group-data-[side=left]/sidebar:border-r group-data-[variant=sidebar]/sidebar:group-data-[side=right]/sidebar:border-l border-[var(--aku-sidebar-border)] shadow-[0_1px_3px_var(--aku-panel-far)] group-data-[variant=floating]/sidebar:m-2 group-data-[variant=floating]/sidebar:rounded-[var(--aku-radius-xl)] group-data-[variant=floating]/sidebar:border group-data-[variant=floating]/sidebar:shadow-[inset_0_1px_0_var(--aku-surface-highlight),0_2px_5px_var(--aku-panel-far)]"
      data-slot="sidebar-inner"
    >
      {#if header}
        <div
          data-slot="sidebar-header"
          class="flex min-w-0 flex-col gap-2 p-2 group-data-[collapsible=icon]/sidebar:overflow-hidden"
        >
          {@render header()}
        </div>
      {/if}
      <nav
        data-slot="sidebar-content"
        aria-label={label}
        class="flex min-h-0 flex-1 flex-col gap-2 overflow-x-hidden overflow-y-auto overscroll-contain"
      >
        {#each groups as group}
          <div data-slot="sidebar-group" class="relative flex w-full min-w-0 flex-col p-2">
            {#if group.label}
              <div
                data-slot="sidebar-group-label"
                class="flex h-8 shrink-0 items-center px-2 text-xs font-medium whitespace-nowrap text-[var(--aku-muted-foreground)] group-data-[collapsible=icon]/sidebar:sr-only"
              >
                {group.label}
              </div>
            {/if}
            <ul data-slot="sidebar-menu" class="flex w-full min-w-0 list-none flex-col gap-1">
              {#each group.items as item (item.value)}
                <li data-slot="sidebar-menu-item" class="group/menu-item relative min-w-0">
                  <svelte:element
                    this={item.href && !item.disabled ? 'a' : 'button'}
                    role={item.href && !item.disabled ? 'link' : 'button'}
                    data-slot="sidebar-menu-button"
                    data-sidebar="menu-button"
                    data-value={item.value}
                    data-active={value === item.value}
                    aria-label={item.label}
                    title={item.label}
                    aria-current={value === item.value ? 'page' : undefined}
                    class="group/menu-button flex h-8 max-md:h-10 w-full cursor-pointer items-center gap-2 overflow-hidden rounded-[var(--aku-radius-md)] border-0 bg-transparent px-2 text-start no-underline hover:bg-[var(--aku-sidebar-accent)] focus-visible:ring-2 focus-visible:ring-[var(--aku-ring)] outline-none disabled:pointer-events-none disabled:opacity-50 data-[active=true]:font-medium group-data-[collapsible=icon]/sidebar:w-8 group-data-[collapsible=icon]/sidebar:[&>span:not([data-sidebar=icon])]:sr-only [&_svg]:size-4 [&_svg]:shrink-0 [&>span:last-child]:truncate motion-safe:[transition:scale_120ms_var(--aku-ease-out),translate_120ms_var(--aku-ease-out),box-shadow_120ms_var(--aku-ease-out),background-color_150ms_ease] motion-safe:active:scale-[0.99] motion-safe:active:translate-y-px motion-safe:active:duration-[60ms] [&:is(:active,[aria-pressed=true],[aria-expanded=true],[data-active=true],[data-popup-open])]:bg-[var(--aku-sidebar-accent)] [&:is(:active,[aria-pressed=true],[aria-expanded=true],[data-active=true],[data-popup-open])]:[background-image:linear-gradient(to_bottom,var(--aku-button-shade),transparent_70%)] [&:is(:active,[aria-pressed=true],[aria-expanded=true],[data-active=true],[data-popup-open])]:shadow-[inset_0_1px_2px_var(--aku-press-well),inset_0_-1px_0_var(--aku-button-highlight),0_0_0_1px_color-mix(in_oklab,var(--aku-sidebar-border),var(--aku-foreground)_6%)] text-sm text-[var(--aku-foreground)]"
                    href={item.disabled ? undefined : item.href}
                    type={item.href && !item.disabled ? undefined : 'button'}
                    disabled={item.disabled}
                    onclick={() => {
                      value = item.value
                      onSelect?.(item.value)
                    }}
                  >
                    <span
                      data-sidebar="icon"
                      aria-hidden="true"
                      class="inline-flex size-4 shrink-0 items-center justify-center text-xs font-medium"
                    >
                      {#if icon}{@render icon(item)}{:else}{Array.from(item.label)[0]}{/if}
                    </span>
                    <span class="truncate">{item.label}</span>
                    {#if item.badge != null}
                      <span
                        data-slot="sidebar-menu-badge"
                        class="pointer-events-none ml-auto inline-flex h-5 min-w-5 items-center justify-center rounded-[var(--aku-radius-sm)] bg-[var(--aku-background)] px-1 text-xs tabular-nums text-[var(--aku-muted-foreground)] shadow-[0_0_0_1px_var(--aku-sidebar-border)] group-data-[collapsible=icon]/sidebar:hidden"
                      >
                        {item.badge}
                      </span>
                    {/if}
                  </svelte:element>
                </li>
              {/each}
            </ul>
          </div>
        {/each}
        {@render children?.()}
      </nav>
      {#if footer}
        <div
          data-slot="sidebar-footer"
          class="flex min-w-0 flex-col gap-2 p-2 group-data-[collapsible=icon]/sidebar:overflow-hidden"
        >
          {@render footer()}
        </div>
      {/if}
    </div>
    {#if collapsible !== 'none'}
      <button
        data-slot="sidebar-rail"
        type="button"
        aria-label={toggleLabel}
        tabindex="-1"
        class="absolute inset-y-0 right-0 w-1 cursor-col-resize border-0 bg-transparent hover:bg-[var(--aku-sidebar-border)] group-data-[side=right]/sidebar:left-0"
      ></button>
    {/if}
  </aside>
  {#if collapsible !== 'none'}
    <dialog
      id={id + '-mobile'}
      aria-label={label}
      data-side={side}
      data-slot="sidebar-mobile"
      class="fixed inset-y-0 m-0 h-dvh max-h-none w-[var(--sidebar-width-mobile,18rem)] max-w-[calc(100vw-3rem)] overflow-hidden border-0 bg-[var(--aku-sidebar)] p-0 text-[var(--aku-foreground)] shadow-xl data-[side=left]:left-0 data-[side=left]:right-auto data-[side=right]:right-0 data-[side=right]:left-auto motion-safe:transition-[translate,display,overlay] motion-safe:transition-discrete motion-safe:duration-200 motion-safe:ease-[var(--aku-ease-out)] backdrop:bg-black/30 motion-safe:starting:open:data-[side=left]:-translate-x-full motion-safe:starting:open:data-[side=right]:translate-x-full motion-safe:not-open:data-[side=left]:-translate-x-full motion-safe:not-open:data-[side=right]:translate-x-full [&_[data-slot=sidebar-header]]:pr-12 [&_[data-slot=sidebar-header]]:min-h-12 [&:not(:has([data-slot=sidebar-header]))_[data-slot=sidebar-inner]]:pt-12"
    >
      <button
        type="button"
        data-slot="sidebar-close"
        class="absolute top-2 right-2 inline-flex size-9 items-center justify-center text-xl cursor-pointer rounded-[var(--aku-radius-md)] border-0 bg-transparent text-[var(--aku-foreground)] hover:bg-[var(--aku-sidebar-accent)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--aku-ring)] motion-safe:transition-[background-color,scale] motion-safe:active:scale-95"
        aria-label={closeLabel}
      >
        ×
      </button>
    </dialog>
  {/if}
  <div
    data-slot="sidebar-inset"
    class="flex min-w-0 flex-1 flex-col bg-[var(--aku-background)] md:group-has-[[data-variant=inset]]/sidebar:m-2 md:group-has-[[data-variant=inset]]/sidebar:rounded-[var(--aku-radius-xl)] md:group-has-[[data-variant=inset]]/sidebar:shadow-[0_0_0_1px_var(--aku-sidebar-border)]"
  >
    <div class="flex min-h-12 min-w-0 items-center gap-2 px-2" data-slot="sidebar-toolbar">
      {#if collapsible !== 'none'}
        <button
          type="button"
          aria-label={toggleLabel}
          aria-expanded={expanded}
          aria-controls={id}
          aria-keyshortcuts="Control+B Meta+B"
          data-slot="sidebar-trigger"
          class="inline-flex size-8 max-md:size-10 shrink-0 items-center justify-center cursor-pointer rounded-[var(--aku-radius-md)] border-0 bg-transparent text-[var(--aku-foreground)] hover:bg-[var(--aku-sidebar-accent)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--aku-ring)] motion-safe:transition-[background-color,scale] motion-safe:active:scale-95"
        >
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <path d="M9 4v16" />
          </svg>
        </button>
      {/if}
      {@render toolbar?.()}
    </div>
    {@render inset?.()}
  </div>
</div>
