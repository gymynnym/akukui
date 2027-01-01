<script lang="ts">
  import type { Snippet } from 'svelte'
  type Props = { label: string; children?: Snippet; class?: string }
  let { label, children, class: className }: Props = $props()
  const id = $props.id()
  const triggerClass =
    "inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 border bg-background/45 shadow-xs backdrop-blur-xs hover:bg-accent/60 hover:text-accent-foreground dark:border-input dark:bg-input/25 dark:hover:bg-input/45 h-9 px-4 py-2 has-[>svg]:px-3"
  const panelClass =
    'pointer-events-none fixed inset-auto m-0 box-border w-max max-w-[min(18rem,calc(100vw_-_1rem))] max-h-[min(var(--available-height,100dvh),calc(100dvh_-_1rem))] overflow-visible rounded-[var(--aku-radius-sm)] border-0 bg-[var(--aku-foreground)]/80 backdrop-blur-xs px-2.5 py-1.5 text-start font-[family-name:var(--aku-sans)] text-xs/[1.4] font-medium text-[var(--aku-background)] shadow-md wrap-anywhere after:absolute after:left-[calc(var(--aku-arrow)_-_0.25rem)] after:size-2 after:rotate-45 after:bg-[inherit] data-[side=top]:after:-bottom-1 data-[side=bottom]:after:-top-1'
  function setup(root: HTMLElement) {
    const trigger = root.querySelector<HTMLElement>('[data-trigger]')!
    const panel = root.querySelector<HTMLElement>('[popover]')!
    function position() {
      const bounds = trigger.getBoundingClientRect()
      const width = panel.offsetWidth
      const height = panel.offsetHeight
      const above = bounds.top > height + 12
      const top = above ? bounds.top - height - 4 : bounds.bottom + 4
      panel.style.top = Math.max(8, Math.min(top, innerHeight - height - 8)) + 'px'
      panel.style.left =
        Math.max(8, Math.min(bounds.left + (bounds.width - width) / 2, innerWidth - width - 8)) + 'px'
      panel.style.transformOrigin = above ? 'bottom' : 'top'
      panel.dataset.side = above ? 'top' : 'bottom'
      const center = bounds.left + bounds.width / 2 - panel.offsetLeft
      panel.style.setProperty('--aku-arrow', Math.max(8, Math.min(width - 8, center)) + 'px')
    }
    panel.addEventListener('toggle', () => {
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

    let timer: ReturnType<typeof setTimeout>
    function show() {
      clearTimeout(timer)
      panel.showPopover()
      position()
    }
    function hide() {
      clearTimeout(timer)
      timer = setTimeout(() => panel.hidePopover(), 120)
    }
    root.addEventListener('pointerenter', show)
    root.addEventListener('pointerleave', hide)
    root.addEventListener('focusin', show)
    root.addEventListener('focusout', (event) => {
      if (!root.contains(event.relatedTarget as Node | null)) hide()
    })

    return () => {
      cleanup()
      clearTimeout(timer)
    }
  }
</script>

<div data-akukui="glass" {@attach setup} data-slot="tooltip" class={['inline-flex max-w-full', className]}>
  <button
    type="button"
    data-trigger
    data-akukui="glass"
    data-aku-trigger=""
    aria-describedby={id}
    class={triggerClass}
  >
    {label}
  </button>
  <div
    popover="auto"
    {id}
    data-akukui="glass"
    data-slot="tooltip-content"
    data-aku-popup=""
    role="tooltip"
    class={panelClass}
  >
    {@render children?.()}
  </div>
</div>
