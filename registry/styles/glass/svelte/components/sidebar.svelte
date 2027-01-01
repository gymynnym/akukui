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
  const wrapperClass =
    'group/sidebar-wrapper flex w-full min-h-[var(--sidebar-height,100svh)] bg-[var(--aku-background)] text-[var(--aku-foreground)] [font-family:var(--aku-sans)] text-sm/[1.4] font-normal [--aku-sidebar-border:var(--aku-border)] has-[>[data-variant=inset]]:bg-[var(--aku-muted)]'
  const sidebarClass =
    'group/sidebar sticky top-0 flex-none box-border w-[var(--sidebar-width,16rem)] h-[var(--sidebar-height,100svh)] [transition:width_var(--aku-transition)] motion-reduce:transition-none data-[side=right]:order-1 data-[variant=sidebar]:data-[side=left]:border-r data-[variant=sidebar]:data-[side=left]:border-[var(--aku-border)] data-[variant=sidebar]:data-[side=right]:border-l data-[variant=sidebar]:data-[side=right]:border-[var(--aku-border)] data-[variant=floating]:p-2 data-[collapsible=icon]:w-[3.125rem] data-[collapsible=icon]:data-[variant=floating]:w-[4.125rem] data-[collapsible=offcanvas]:w-0 data-[collapsible=offcanvas]:overflow-hidden data-[collapsible=offcanvas]:p-0 data-[collapsible=offcanvas]:border-0 max-md:[&:not([data-mode=none])]:hidden'
  const innerClass =
    'flex flex-col h-full box-border overflow-hidden bg-card/65 backdrop-blur-xs group-data-[variant=floating]/sidebar:border group-data-[variant=floating]/sidebar:border-[var(--aku-border)] group-data-[variant=floating]/sidebar:rounded-[var(--aku-radius-md)]'
  const buttonBaseClass =
    'gap-2.5 box-border border-0 rounded-[var(--aku-radius-sm)] bg-transparent text-inherit [font:inherit] no-underline whitespace-nowrap cursor-pointer [transition:background-color_var(--aku-transition)] motion-reduce:transition-none [@media(hover:hover)]:hover:bg-[color-mix(in_oklab,var(--aku-foreground)_6%,transparent)] data-[active=true]:bg-[var(--aku-accent)] data-[active=true]:font-medium focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--aku-ring)] disabled:opacity-50 disabled:pointer-events-none aria-disabled:opacity-50 aria-disabled:pointer-events-none'
  const iconButtonClass = `flex items-center justify-center size-8 p-0 ${buttonBaseClass}`
  const menuButtonClass = `flex items-center justify-start w-full h-8 px-2 overflow-hidden ${buttonBaseClass} data-[size=sm]:h-7 data-[size=sm]:text-[0.8125rem] data-[size=lg]:h-12 data-[variant=outline]:border data-[variant=outline]:border-[var(--aku-border)] [&>svg]:grid [&>svg]:place-content-center [&>svg]:flex-none [&>svg]:size-4 group-data-[collapsible=icon]/sidebar:w-8 group-data-[collapsible=icon]/sidebar:h-8 group-data-[collapsible=icon]/sidebar:p-0 group-data-[collapsible=icon]/sidebar:justify-center group-data-[collapsible=icon]/sidebar:[&>span:not([data-sidebar=icon])]:hidden`
  const mobileDialogClass =
    'fixed inset-y-0 left-0 right-auto z-51 w-[min(var(--sidebar-width-mobile,18rem),calc(100vw-3rem))] h-dvh max-h-none m-0 p-0 border-0 bg-card/75 backdrop-blur-sm text-[var(--aku-foreground)] data-[side=right]:left-auto data-[side=right]:right-0 backdrop:fixed backdrop:inset-0 backdrop:z-50 backdrop:bg-[#0006] [&_[data-slot=sidebar-inner]]:pt-11'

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
  class={[wrapperClass, className]}
  data-akukui="glass"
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
    class={sidebarClass}
  >
    <div data-slot="sidebar-inner" class={innerClass}>
      {#if header}
        <div data-slot="sidebar-header" class="relative flex flex-col gap-1.5 p-2">
          {@render header()}
        </div>
      {/if}
      <nav
        data-slot="sidebar-content"
        aria-label={label}
        class="min-h-0 flex-1 overflow-x-hidden overflow-y-auto"
      >
        {#each groups as group}
          <div data-slot="sidebar-group" class="relative flex flex-col gap-1.5 p-2">
            {#if group.label}
              <div
                data-slot="sidebar-group-label"
                class="[font-family:var(--aku-sans)] text-xs/normal font-medium text-[var(--aku-muted-foreground)] px-2 py-1 group-data-[collapsible=icon]/sidebar:hidden"
              >
                {group.label}
              </div>
            {/if}
            <ul data-slot="sidebar-menu" class="grid grid-cols-[minmax(0,1fr)] gap-0.5 list-none m-0 p-0">
              {#each group.items as item (item.value)}
                <li data-slot="sidebar-menu-item" class="relative">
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
                    href={item.disabled ? undefined : item.href}
                    type={item.href && !item.disabled ? undefined : 'button'}
                    disabled={item.disabled}
                    class={menuButtonClass}
                    onclick={() => {
                      value = item.value
                      onSelect?.(item.value)
                    }}
                  >
                    <span
                      data-sidebar="icon"
                      aria-hidden="true"
                      class="grid place-content-center flex-none size-4 [&>svg]:size-4"
                    >
                      {#if icon}{@render icon(item)}{:else}{Array.from(item.label)[0]}{/if}
                    </span>
                    <span
                      data-slot="sidebar-menu-label"
                      class="truncate group-data-[collapsible=icon]/sidebar:hidden"
                    >
                      {item.label}
                    </span>
                    {#if item.badge != null}
                      <span
                        data-slot="sidebar-menu-badge"
                        class="ms-auto text-xs tabular-nums text-[var(--aku-muted-foreground)] group-data-[collapsible=icon]/sidebar:hidden"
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
        <div data-slot="sidebar-footer" class="relative flex flex-col gap-1.5 p-2">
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
        class="absolute inset-y-0 -right-1 left-auto w-2 bg-transparent border-0 p-0 cursor-ew-resize hover:[background:linear-gradient(to_right,transparent_40%,var(--aku-border)_40%_60%,transparent_60%)] group-data-[side=right]/sidebar:right-auto group-data-[side=right]/sidebar:-left-1"
      ></button>
    {/if}
  </aside>
  {#if collapsible !== 'none'}
    <dialog
      id={id + '-mobile'}
      aria-label={label}
      data-side={side}
      data-slot="sidebar-mobile"
      class={mobileDialogClass}
    >
      <button
        type="button"
        data-slot="sidebar-close"
        aria-label={closeLabel}
        class={`${iconButtonClass} absolute top-2.5 right-2 text-xl`}
      >
        ×
      </button>
    </dialog>
  {/if}
  <div
    data-slot="sidebar-inset"
    class="flex-1 min-w-0 bg-[var(--aku-background)] group-has-[>[data-variant=inset]]/sidebar-wrapper:m-2 group-has-[>[data-variant=inset]]/sidebar-wrapper:border group-has-[>[data-variant=inset]]/sidebar-wrapper:border-[var(--aku-border)] group-has-[>[data-variant=inset]]/sidebar-wrapper:rounded-[var(--aku-radius-md)]"
  >
    <div data-slot="sidebar-toolbar" class="flex items-center gap-3 p-3">
      {#if collapsible !== 'none'}
        <button
          type="button"
          aria-label={toggleLabel}
          aria-expanded={expanded}
          aria-controls={id}
          aria-keyshortcuts="Control+B Meta+B"
          data-slot="sidebar-trigger"
          class={iconButtonClass}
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
