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
    'box-border w-full min-w-0 overflow-hidden rounded-[var(--aku-radius-lg)] border border-[var(--aku-border)] text-[var(--aku-foreground)] font-[family-name:var(--aku-sans)] text-sm/5 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--aku-ring)] bg-[var(--aku-popover)] shadow-[inset_0_1px_0_var(--aku-surface-highlight),0_2px_4px_-1px_var(--aku-surface-near),0_16px_32px_-10px_var(--aku-surface-far)]'
  const option =
    'flex min-h-9 cursor-pointer select-none items-center gap-3 rounded-[var(--aku-radius-sm)] px-2 py-1.5 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-selected:bg-[var(--aku-accent)]'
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

<div data-akukui="tactile" data-slot="command" class={[base, className]}>
  <div
    data-slot="command-input-wrapper"
    class="flex h-11 items-center gap-2 border-b border-[var(--aku-border)] px-3 shadow-[inset_0_1px_2px_var(--aku-well-shadow)]"
  >
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      class="size-4 shrink-0 text-[var(--aku-muted-foreground)]"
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
      class="h-full min-w-0 flex-1 border-0 bg-transparent text-inherit [font:inherit] outline-none placeholder:text-[var(--aku-muted-foreground)]"
    />
  </div>
  <div
    data-slot="command-empty"
    role="status"
    hidden={matches.length > 0}
    class="py-6 text-center text-[var(--aku-muted-foreground)] empty:hidden"
  >
    {empty}
  </div>
  <div
    bind:this={list}
    data-slot="command-list"
    role="listbox"
    aria-label={label}
    {id}
    class="max-h-72 scroll-py-1 overflow-y-auto overscroll-contain p-1 empty:hidden"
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
          <span
            data-slot="command-shortcut"
            class="ms-auto shrink-0 font-[family-name:var(--aku-mono)] text-xs text-[var(--aku-muted-foreground)]"
          >
            {item.shortcut}
          </span>
        {/if}
      </div>
    {/each}
  </div>
</div>
