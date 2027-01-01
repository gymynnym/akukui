<script lang="ts">
  type Props = {
    label: string
    items: readonly { value: string; label: string; shortcut?: string; disabled?: boolean }[]
    placeholder?: string
    empty?: string
    onAction?: (value: string) => void
    class?: string
  }
  let {
    label,
    items,
    placeholder = label,
    empty = 'No results found.',
    onAction,
    class: className,
  }: Props = $props()
  const id = $props.id()
  const base =
    'flex h-full w-full flex-col overflow-hidden rounded-md border bg-popover/60 text-popover-foreground shadow-sm backdrop-blur-xs'
  const option =
    "relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-selected:bg-accent aria-selected:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground [&[hidden]]:hidden"
  let input: HTMLInputElement
  let list: HTMLDivElement
  let query = $state('')
  let matches = $derived(
    items.filter((item) => item.label.toLowerCase().includes(query.trim().toLowerCase())),
  )
  let enabled = $derived(matches.filter((item) => !item.disabled))
  let active = $derived<Props['items'][number] | undefined>(enabled[0])

  function navigate(event: KeyboardEvent) {
    if (event.isComposing || !active) return
    if (event.key === 'Enter') {
      event.preventDefault()
      onAction?.(active.value)
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const step = event.key === 'ArrowDown' ? 1 : -1
      active = enabled[(enabled.indexOf(active) + step + enabled.length) % enabled.length]
      list.children[matches.indexOf(active)]?.scrollIntoView({ block: 'nearest' })
    }
  }
</script>

<div data-akukui="glass" data-slot="command" class={[base, className]}>
  <div data-slot="command-input-wrapper" class="flex h-9 items-center gap-2 border-b px-3">
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      class="size-4 shrink-0 opacity-50"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m16 16 5 5" />
    </svg>
    <input
      bind:this={input}
      bind:value={query}
      data-slot="command-input"
      role="combobox"
      aria-label={label}
      aria-expanded="true"
      aria-autocomplete="list"
      aria-controls={id}
      aria-activedescendant={active ? id + '-' + matches.indexOf(active) : undefined}
      autocomplete="off"
      {placeholder}
      oninput={() => (list.scrollTop = 0)}
      onkeydown={navigate}
      class="flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-hidden placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
    />
  </div>
  <div data-slot="command-empty" role="status" hidden={matches.length > 0} class="py-6 text-center text-sm">
    {empty}
  </div>
  <div
    bind:this={list}
    data-slot="command-list"
    role="listbox"
    aria-label={label}
    {id}
    class="max-h-[300px] scroll-py-1 overflow-x-hidden overflow-y-auto p-1 empty:hidden"
  >
    {#each matches as item, index (item.value)}
      <div
        data-slot="command-item"
        id={id + '-' + index}
        role="option"
        tabindex="-1"
        aria-disabled={item.disabled}
        aria-selected={active === item}
        class={option}
        onpointermove={() => {
          if (!item.disabled) active = item
        }}
        onmousedown={(event) => event.preventDefault()}
        onclick={() => {
          if (item.disabled) return
          input.focus({ preventScroll: true })
          active = item
          onAction?.(item.value)
        }}
        onkeydown={navigate}
      >
        <span class="min-w-0 wrap-anywhere">{item.label}</span>
        {#if item.shortcut}
          <span data-slot="command-shortcut" class="ml-auto text-xs tracking-widest text-muted-foreground">
            {item.shortcut}
          </span>
        {/if}
      </div>
    {/each}
  </div>
</div>
